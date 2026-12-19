<script setup>
import { computed, nextTick, onBeforeUnmount, onBeforeUpdate, onMounted, ref, watch } from 'vue'
import CenterCore from '../CenterCore.vue'
import OrbitRing from './OrbitRing.vue'
import OrbitNode from './OrbitNode.vue'
import { useCosmos } from '../../composables/useCosmos'
import { ORBIT_CONFIG, RING_CATEGORIES } from './skillsData'

const props = defineProps({
  skills: {
    type: Array,
    required: true,
  },
  activeCategory: {
    type: String,
    default: 'all',
  },
  activeSkillId: {
    type: String,
    required: true,
  },
  userPaused: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select-skill', 'preview-skill', 'hover-paused'])

const { triggerShockwave, focusVerseByKey, setNebulaTint } = useCosmos()

const stageRef = ref(null)
const isDragging = ref(false)
const hoveredPaused = ref(false)
const hoveredId = ref('')
const focusedId = ref('')

const nodeEls = new Map()
const lastStateCache = new Map()

let orbitClock = 0
let dragStartX = 0
let dragVelocity = 0
let stageW = 1200
let stageH = 600

let rafId = null
let lastTs = 0
let isInView = false
let reducedMotion = false
let userSpinOverride = false
let visObserver = null
let resizeObserver = null

const TILT_X = (ORBIT_CONFIG.tiltXDeg * Math.PI) / 180
const TILT_Z = (ORBIT_CONFIG.tiltZDeg * Math.PI) / 180
const COS_X = Math.cos(TILT_X)
const SIN_X = Math.sin(TILT_X)
const COS_Z = Math.cos(TILT_Z)
const SIN_Z = Math.sin(TILT_Z)

function project3D(theta, rx, rz) {
  const lx = rx * Math.cos(theta)
  const lz = rz * Math.sin(theta)
  const py = lz * COS_X
  const pz = lz * SIN_X
  const x = 50 + lx * COS_Z - py * SIN_Z
  const y = 50 + lx * SIN_Z + py * COS_Z
  return { x, y, lz, pz }
}

function buildArcPath(rx, rz, startAngle, endAngle, steps = 56) {
  const pts = []
  for (let i = 0; i <= steps; i++) {
    const t = startAngle + ((endAngle - startAngle) * i) / steps
    const { x, y } = project3D(t, rx, rz)
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`)
  }
  return pts.join(' ')
}

const ringMetadata = computed(() => {
  const labelAngles = {
    data: -0.22 * Math.PI,
    infra: -0.78 * Math.PI,
    apps: -0.14 * Math.PI,
  }
  return RING_CATEGORIES.map((r) => {
    const lblPt = project3D(labelAngles[r.id] ?? -0.25 * Math.PI, r.rx, r.rz)
    return {
      ...r,
      backPath: buildArcPath(r.rx, r.rz, Math.PI, Math.PI * 2),
      frontPath: buildArcPath(r.rx, r.rz, 0, Math.PI),
      labelX: lblPt.x,
      labelY: lblPt.y,
    }
  })
})

const skillSlots = computed(() => {
  const ringMap = new Map(RING_CATEGORIES.map((r) => [r.id, r]))
  const byRing = new Map()
  for (const s of props.skills) {
    if (!byRing.has(s.ring)) byRing.set(s.ring, [])
    byRing.get(s.ring).push(s)
  }

  return props.skills.map((skill) => {
    const ring = ringMap.get(skill.ring) || RING_CATEGORIES[0]
    const siblings = byRing.get(skill.ring) || [skill]
    const idx = siblings.indexOf(skill)
    const count = siblings.length
    const baseTheta = (idx / count) * Math.PI * 2 + ring.phaseOffset
    return { skill, ring, baseTheta }
  })
})

const activeBrandColor = computed(
  () => props.skills.find((s) => s.id === props.activeSkillId)?.brandColor || '#6366f1',
)

function isSkillDimmed(skill) {
  return props.activeCategory !== 'all' && skill.category !== props.activeCategory
}

onBeforeUpdate(() => {
  nodeEls.clear()
})

function setNodeRef(id, comp) {
  const el = comp?.$el || comp
  if (el) nodeEls.set(id, el)
  else nodeEls.delete(id)
}

function measureStage() {
  const el = stageRef.value
  if (!el) return
  stageW = el.clientWidth || 1200
  stageH = el.clientHeight || 600
  applyOrbitTransforms()
}

function setToggleClass(el, cache, key, className, value) {
  if (cache[key] !== value) {
    el.classList.toggle(className, value)
    cache[key] = value
  }
}

function applyOrbitTransforms() {
  const slots = skillSlots.value
  if (!slots.length || stageW <= 0 || stageH <= 0) return

  const isNarrow = stageW <= 480
  const bubbleHalf = stageW <= 480 ? 18 : stageW <= 768 ? 23 : stageW <= 1024 ? 26 : 30
  const safeGapX = isNarrow ? 94 : ORBIT_CONFIG.labelSafeGapX
  const safeGapY = ORBIT_CONFIG.labelSafeGapY
  const maxLabels = isNarrow ? 3 : 8

  const frameData = []
  for (let i = 0; i < slots.length; i++) {
    const { skill, ring, baseTheta } = slots[i]
    const el = nodeEls.get(skill.id)
    if (!el) continue

    const theta = baseTheta + orbitClock * ring.speed
    const { x, y, lz, pz } = project3D(theta, ring.rx, ring.rz)
    const depthNorm = (pz / ring.rz + 1) / 2 // 0 (back) .. 1 (front)
    const depthRatio = lz / ring.rz // -1 (back apex) .. +1 (front apex)

    const isSelected = props.activeSkillId === skill.id
    const isHovered = hoveredId.value === skill.id
    const isFocused = focusedId.value === skill.id
    const isDimmed = isSkillDimmed(skill)
    const isFront = lz >= 0
    const isFar = !isSelected && !isHovered && !isFocused && depthRatio < ORBIT_CONFIG.farDepthThreshold

    const baseScale =
      ORBIT_CONFIG.nodeScaleMin +
      depthNorm * (ORBIT_CONFIG.nodeScaleMax - ORBIT_CONFIG.nodeScaleMin)
    const finalScale =
      isSelected || isHovered
        ? Math.max(baseScale, ORBIT_CONFIG.activeScaleBoost)
        : baseScale

    const opacity = isDimmed
      ? isSelected || isHovered
        ? 0.72
        : ORBIT_CONFIG.dimmedNodeOpacity
      : isSelected || isHovered
        ? 1
        : ORBIT_CONFIG.depthOpacityMin +
          depthNorm * (ORBIT_CONFIG.depthOpacityMax - ORBIT_CONFIG.depthOpacityMin)

    const px = (x / 100) * stageW
    const py = (y / 100) * stageH
    const labelAbove = py > stageH - 58

    el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${finalScale.toFixed(3)}) translate(-50%, -50%)`
    el.style.opacity = opacity.toFixed(2)

    const nextZ = isSelected || isHovered || isFocused ? 32 : isFront ? 20 : 6
    let cache = lastStateCache.get(skill.id)
    if (!cache) {
      cache = {}
      lastStateCache.set(skill.id, cache)
    }
    if (cache.z !== nextZ) {
      el.style.zIndex = String(nextZ)
      cache.z = nextZ
    }

    setToggleClass(el, cache, 'far', 'orb-node--far', isFar)
    setToggleClass(el, cache, 'above', 'orb-node--label-above', labelAbove)

    frameData.push({
      skill,
      el,
      cache,
      px,
      py,
      lz,
      depthRatio,
      isDimmed,
      labelAbove,
      priority: isSelected ? 3 : isHovered || isFocused ? 2 : isFront && !isDimmed ? 1 : 0,
    })
  }

  // Selective anti-collision pass for foreground labels
  const sunHalf = stageW <= 480 ? 54 : stageW <= 768 ? 66 : 90
  const placedBoxes = [
    // Reserve Sun sphere box so labels never cover the solar core
    { x: stageW / 2, y: stageH / 2, hw: sunHalf, hh: sunHalf },
  ]

  frameData.sort((a, b) => b.priority - a.priority || b.lz - a.lz)

  let shownCount = 0
  for (const item of frameData) {
    let showLabel = false
    const ly = item.py + (item.labelAbove ? -(bubbleHalf + 14) : bubbleHalf + 14)

    if (item.priority >= 2) {
      showLabel = true
      placedBoxes.push({ x: item.px, y: ly, hw: safeGapX / 2, hh: safeGapY / 2 })
      shownCount++
    } else if (
      item.priority === 1 &&
      shownCount < maxLabels &&
      item.depthRatio > ORBIT_CONFIG.frontLabelMinDepth &&
      item.px > 48 &&
      item.px < stageW - 48
    ) {
      const collides = placedBoxes.some(
        (box) =>
          Math.abs(item.px - box.x) < box.hw + safeGapX / 2 &&
          Math.abs(ly - box.y) < box.hh + safeGapY / 2,
      )
      if (!collides) {
        showLabel = true
        placedBoxes.push({ x: item.px, y: ly, hw: safeGapX / 2, hh: safeGapY / 2 })
        shownCount++
      }
    }

    setToggleClass(item.el, item.cache, 'lbl', 'orb-node--label-on', showLabel)
  }
}

function handleNodeHover(id, entering) {
  hoveredId.value = entering ? id : ''
  hoveredPaused.value = entering
  emit('hover-paused', entering)
  if (entering) {
    emit('preview-skill', id)
  } else {
    applyOrbitTransforms()
  }
}

function handleNodeFocus(id) {
  focusedId.value = id
  hoveredPaused.value = true
  emit('hover-paused', true)
  emit('preview-skill', id)
}

function handleNodeBlur(id) {
  if (focusedId.value === id) focusedId.value = ''
  hoveredPaused.value = false
  emit('hover-paused', false)
  applyOrbitTransforms()
}

function handleNodeSelect(id, e) {
  emit('select-skill', id, e)
}

function shockNode(id, color) {
  const el = nodeEls.get(id)
  const rect = el?.getBoundingClientRect?.()
  if (rect) {
    triggerShockwave(rect.left + rect.width / 2, rect.top + rect.height / 2, color || '')
  }
}

function spinBoost(e) {
  userSpinOverride = true
  dragVelocity = ORBIT_CONFIG.spinBoostVelocity
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, activeBrandColor.value)
  syncRaf()
}

function onStagePointerDown(e) {
  if (e.target?.closest?.('.orb-bubble, .core-planet__body')) return
  isDragging.value = true
  dragStartX = e.clientX
  dragVelocity = 0
  e.currentTarget?.setPointerCapture?.(e.pointerId)
}

function onStagePointerMove(e) {
  if (!isDragging.value) return
  const dx = e.clientX - dragStartX
  dragStartX = e.clientX
  const delta = dx * ORBIT_CONFIG.dragSensitivity
  orbitClock += delta
  dragVelocity = delta * 30
  applyOrbitTransforms()
}

function onStagePointerUp() {
  isDragging.value = false
}

function motionDisabled() {
  return reducedMotion && !userSpinOverride
}

function tick(ts) {
  if (!isInView || document.hidden || motionDisabled()) {
    rafId = null
    lastTs = 0
    return
  }

  if (lastTs) {
    const dt = Math.min((ts - lastTs) / 1000, 0.05)
    const halted = hoveredPaused.value || props.userPaused
    if (!isDragging.value) {
      if (Math.abs(dragVelocity) > 0.01) {
        orbitClock += dragVelocity * dt
        dragVelocity *= Math.pow(ORBIT_CONFIG.dragInertiaDamping, dt)
        applyOrbitTransforms()
      } else if (!halted) {
        orbitClock += dt
        applyOrbitTransforms()
      }
    }
  }
  lastTs = ts
  rafId = requestAnimationFrame(tick)
}

function syncRaf() {
  if (motionDisabled() || !isInView || document.hidden) {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    lastTs = 0
    return
  }
  if (!rafId) {
    lastTs = 0
    rafId = requestAnimationFrame(tick)
  }
}

watch(
  () => props.userPaused,
  (paused) => {
    if (!paused) {
      userSpinOverride = true
      syncRaf()
    }
  },
)

watch(
  () => [props.activeCategory, props.activeSkillId],
  () => {
    nextTick(applyOrbitTransforms)
  },
)

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  measureStage()

  if ('ResizeObserver' in window && stageRef.value) {
    resizeObserver = new ResizeObserver(measureStage)
    resizeObserver.observe(stageRef.value)
  } else {
    window.addEventListener('resize', measureStage, { passive: true })
  }

  if ('IntersectionObserver' in window && stageRef.value) {
    visObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting)
        syncRaf()
      },
      { rootMargin: '220px 0px' },
    )
    visObserver.observe(stageRef.value)
  } else {
    isInView = true
    syncRaf()
  }

  document.addEventListener('visibilitychange', syncRaf)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  visObserver?.disconnect()
  resizeObserver?.disconnect()
  window.removeEventListener('resize', measureStage)
  document.removeEventListener('visibilitychange', syncRaf)
})

defineExpose({ spinBoost, shockNode })
</script>

<template>
  <div
    ref="stageRef"
    class="orbit-stage"
    :class="{ 'orbit-stage--dragging': isDragging }"
    :style="{ '--brand': activeBrandColor }"
    @pointerdown="onStagePointerDown"
    @pointermove="onStagePointerMove"
    @pointerup="onStagePointerUp"
    @pointercancel="onStagePointerUp"
  >
    <div class="orbit-stage__aura" aria-hidden="true"></div>

    <!-- Back half of orbital rings -->
    <OrbitRing :rings="ringMetadata" :active-category="activeCategory" layer="back" />

    <!-- Luminous Sun Center -->
    <div class="core-planet">
      <div class="core-planet__glow" aria-hidden="true"></div>
      <div
        class="core-planet__body"
        role="button"
        tabindex="0"
        aria-label="Inspect Sun solar illumination and Quranic orbit verse"
        @mouseenter="hoveredPaused = true; emit('hover-paused', true); setNebulaTint('#fbbf24')"
        @mouseleave="hoveredPaused = false; emit('hover-paused', false); setNebulaTint('')"
        @click="focusVerseByKey('sun'); triggerShockwave($event.clientX, $event.clientY, '#fbbf24')"
        @keydown.enter.prevent="focusVerseByKey('sun')"
      >
        <CenterCore :size="164" />
      </div>
    </div>

    <!-- Front half of orbital rings + category ring badges -->
    <OrbitRing :rings="ringMetadata" :active-category="activeCategory" layer="front" />

    <!-- GPU-translated Orbiting Tech Nodes -->
    <div class="orbit-nodes" role="list" aria-label="Orbiting technical skills">
      <OrbitNode
        v-for="{ skill } in skillSlots"
        :key="skill.id"
        :ref="(el) => setNodeRef(skill.id, el)"
        :skill="skill"
        :is-active="activeSkillId === skill.id"
        :is-dimmed="isSkillDimmed(skill)"
        @select="handleNodeSelect"
        @hover-enter="(id) => handleNodeHover(id, true)"
        @hover-leave="(id) => handleNodeHover(id, false)"
        @focus-node="handleNodeFocus"
        @blur-node="handleNodeBlur"
      />
    </div>
  </div>
</template>

<style scoped>
.orbit-stage {
  position: relative;
  width: 100%;
  max-width: 1360px;
  height: clamp(450px, 53vw, 650px);
  margin-inline: auto;
  contain: layout style;
  user-select: none;
  cursor: grab;
  touch-action: pan-y;
}

.orbit-stage--dragging {
  cursor: grabbing;
}

.orbit-stage__aura {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  width: min(860px, 92%);
  height: 360px;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(-7deg);
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    rgba(37, 99, 235, 0.16) 0%,
    color-mix(in srgb, var(--brand) 10%, transparent) 44%,
    transparent 74%
  );
  transition: background 0.35s ease;
}

.core-planet {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 10;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.core-planet__glow {
  position: absolute;
  inset: -38px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(253, 224, 71, 0.36) 0%,
    rgba(245, 158, 11, 0.18) 46%,
    transparent 74%
  );
  pointer-events: none;
}

.core-planet__body {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  pointer-events: auto;
  cursor: pointer;
  will-change: transform;
  animation: solar-float 4.8s ease-in-out infinite;
}

.orbit-nodes {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

@keyframes solar-float {
  0%,
  100% {
    transform: translateY(-4px);
  }
  50% {
    transform: translateY(4px);
  }
}

@media (max-width: 1024px) {
  .core-planet__body :deep(.sun-core) {
    width: 140px !important;
    height: 140px !important;
  }
}

@media (max-width: 768px) {
  .core-planet__body :deep(.sun-core) {
    width: 118px !important;
    height: 118px !important;
  }
}

@media (max-width: 480px) {
  .core-planet__body :deep(.sun-core) {
    width: 94px !important;
    height: 94px !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .core-planet__body {
    animation: none;
  }
}
</style>
