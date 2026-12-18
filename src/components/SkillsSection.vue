<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import CenterCore from './CenterCore.vue'
import TechLogo from './TechLogo.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const { setNebulaTint, triggerShockwave, focusVerseByKey } = useCosmos()

const activeCategory = ref('all')
const isPaused = ref(false)
const orbitClock = ref(0)

// Drag-to-spin angular momentum
const isDragging = ref(false)
let dragStartX = 0
let dragVelocity = 0

let rafId = null
let lastTs = 0
let reducedMotion = false

const TILT_X = (66 * Math.PI) / 180
const TILT_Z = (-13 * Math.PI) / 180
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

function buildArcPath(rx, rz, startAngle, endAngle, steps = 48) {
  const points = []
  for (let i = 0; i <= steps; i++) {
    const t = startAngle + ((endAngle - startAngle) * i) / steps
    const { x, y } = project3D(t, rx, rz)
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`)
  }
  return points.join(' ')
}

const categories = computed(() => {
  const groups = profile.skillGroups || []
  const total = groups.reduce((sum, g) => sum + g.items.length, 0)
  return [
    { id: 'all', label: 'All Stack', count: total },
    ...groups.map((g) => ({
      id: g.title,
      label: g.title,
      count: g.items.length,
    })),
  ]
})

const allTechItems = computed(() => {
  const metaMap = profile.skillMeta || {}
  return (profile.skillGroups || []).flatMap((group) =>
    group.items.map((name) => {
      const meta = metaMap[name] || {}
      return {
        name,
        category: group.title,
        logo: meta.logo || name.toLowerCase().replace(/[^a-z0-9]/g, ''),
        color: meta.color || 'var(--accent)',
        context: meta.context || `${group.title} stack`,
      }
    }),
  )
})

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return allTechItems.value
  return allTechItems.value.filter((item) => item.category === activeCategory.value)
})

const useDualRings = computed(() => filteredItems.value.length > 9)

const ringSpecs = computed(() => {
  if (useDualRings.value) {
    return [
      { id: 'inner', rx: 30, rz: 29 },
      { id: 'outer', rx: 44, rz: 42 },
    ]
  }
  return [{ id: 'main', rx: 39, rz: 37 }]
})

const ringPaths = computed(() =>
  ringSpecs.value.map((r) => ({
    id: r.id,
    back: buildArcPath(r.rx, r.rz, Math.PI, Math.PI * 2),
    front: buildArcPath(r.rx, r.rz, 0, Math.PI),
  })),
)

const orbitingNodes = computed(() => {
  const items = filteredItems.value
  const total = items.length
  const t = orbitClock.value

  if (!useDualRings.value) {
    return items.map((item, i) => {
      const base = (i / total) * Math.PI * 2
      const theta = base + t * 0.22
      const { x, y, lz, pz } = project3D(theta, 39, 37)
      const depth = (pz / 37 + 1) / 2 // 0 (far back) .. 1 (front)
      return {
        ...item,
        x,
        y,
        isFront: lz >= 0,
        scale: 0.76 + depth * 0.36,
        opacity: 0.65 + depth * 0.35,
      }
    })
  }

  const innerCount = 7
  const outerCount = total - innerCount

  return items.map((item, i) => {
    const isInner = i < innerCount
    const idx = isInner ? i : i - innerCount
    const count = isInner ? innerCount : outerCount
    const rx = isInner ? 30 : 44
    const rz = isInner ? 29 : 42
    const speed = isInner ? 0.26 : 0.16
    const offset = isInner ? 0 : Math.PI / count
    const theta = (idx / count) * Math.PI * 2 + offset + t * speed
    const { x, y, lz, pz } = project3D(theta, rx, rz)
    const depth = (pz / rz + 1) / 2
    return {
      ...item,
      x,
      y,
      isFront: lz >= 0,
      scale: 0.72 + depth * 0.4,
      opacity: 0.62 + depth * 0.38,
    }
  })
})

const selectedName = ref(allTechItems.value[0]?.name || '')

watch(filteredItems, (items) => {
  if (!items.some((item) => item.name === selectedName.value)) {
    selectedName.value = items[0]?.name || ''
  }
})

const activeTech = computed(
  () =>
    filteredItems.value.find((item) => item.name === selectedName.value) ||
    filteredItems.value[0] ||
    null,
)

function selectTech(name, e) {
  selectedName.value = name
  const item = allTechItems.value.find((t) => t.name === name)
  if (item) setNebulaTint(item.color)
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, item?.color || '')
}

function onStagePointerDown(e) {
  if (e.target?.closest?.('.orb-sphere, .core-planet__body')) return
  isDragging.value = true
  dragStartX = e.clientX
  dragVelocity = 0
  e.currentTarget?.setPointerCapture?.(e.pointerId)
}

function onStagePointerMove(e) {
  if (!isDragging.value) return
  const dx = e.clientX - dragStartX
  dragStartX = e.clientX
  const delta = dx * 0.015
  orbitClock.value += delta
  dragVelocity = delta * 30
}

function onStagePointerUp() {
  isDragging.value = false
}

function tick(ts) {
  if (lastTs && !reducedMotion) {
    const dt = Math.min((ts - lastTs) / 1000, 0.05)
    if (!isDragging.value) {
      if (Math.abs(dragVelocity) > 0.01) {
        orbitClock.value += dragVelocity * dt
        dragVelocity *= Math.pow(0.08, dt)
      } else if (!isPaused.value) {
        orbitClock.value += dt
      }
    }
  }
  lastTs = ts
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reducedMotion) {
    rafId = requestAnimationFrame(tick)
  }
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section id="skills" class="section skills" @mouseleave="setNebulaTint('')">
    <div class="container skills__container">
      <div class="skills__header">
        <SectionHeading
          eyebrow="Skills"
          title="Tech in orbit."
          description="Drag anywhere to spin the rings · Touch any orb to pause & inspect."
        />

        <nav class="stack-nav" role="tablist" aria-label="Filter tech stack by category">
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            role="tab"
            class="stack-nav__btn"
            :class="{ 'stack-nav__btn--active': activeCategory === cat.id }"
            :aria-selected="activeCategory === cat.id"
            @click="activeCategory = cat.id"
          >
            <span>{{ cat.label }}</span>
            <sup>{{ String(cat.count).padStart(2, '0') }}</sup>
          </button>
        </nav>
      </div>

      <div
        class="saturn-stage"
        :class="{ 'saturn-stage--dragging': isDragging }"
        :style="{ '--brand': activeTech?.color || '#38bdf8' }"
        v-reveal="80"
        @pointerdown="onStagePointerDown"
        @pointermove="onStagePointerMove"
        @pointerup="onStagePointerUp"
        @pointercancel="onStagePointerUp"
      >
        <div class="saturn-aura" aria-hidden="true"></div>

        <!-- Back half of Saturn rings (behind center sphere) -->
        <svg
          class="saturn-rings saturn-rings--back"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            v-for="ring in ringPaths"
            :key="ring.id + '-back'"
            :d="ring.back"
            class="saturn-track saturn-track--back"
            vector-effect="non-scaling-stroke"
          />
        </svg>

        <!-- Center Planet Sphere -->
        <div class="core-planet">
          <div class="core-planet__glow" aria-hidden="true"></div>
          <div
            class="core-planet__body"
            @mouseenter="isPaused = true"
            @mouseleave="isPaused = false"
            @click="focusVerseByKey('sun'); triggerShockwave($event.clientX, $event.clientY, '#fbbf24')"
          >
            <CenterCore :size="168" />
          </div>
        </div>

        <!-- Front half of Saturn rings (in front of center sphere) -->
        <svg
          class="saturn-rings saturn-rings--front"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            v-for="ring in ringPaths"
            :key="ring.id + '-front'"
            :d="ring.front"
            class="saturn-track saturn-track--front"
            vector-effect="non-scaling-stroke"
          />
        </svg>

        <!-- Orbiting Logo Spheres -->
        <div class="orbit-layer" role="list">
          <button
            v-for="node in orbitingNodes"
            :key="node.name"
            type="button"
            role="listitem"
            class="orb-item"
            :class="{
              'orb-item--active': activeTech?.name === node.name,
              'orb-item--front': node.isFront,
            }"
            :style="{
              '--brand': node.color,
              left: node.x.toFixed(2) + '%',
              top: node.y.toFixed(2) + '%',
              zIndex: activeTech?.name === node.name ? 30 : node.isFront ? 20 : 5,
              opacity: activeTech?.name === node.name ? 1 : node.opacity.toFixed(2),
              transform: `translate(-50%, -50%) scale(${(activeTech?.name === node.name ? Math.max(node.scale, 1.18) : node.scale).toFixed(3)})`,
            }"
            :aria-pressed="activeTech?.name === node.name"
            :aria-label="`${node.name}: ${node.context}`"
            @focus="isPaused = true; selectTech(node.name)"
            @blur="isPaused = false"
            @click="selectTech(node.name, $event)"
          >
            <span
              class="orb-sphere"
              @mouseenter="isPaused = true; selectTech(node.name)"
              @mouseleave="isPaused = false"
            >
              <span class="orb-sphere__shine" aria-hidden="true"></span>
              <TechLogo :name="node.logo" :size="26" />
            </span>
            <span class="orb-label">{{ node.name }}</span>
          </button>
        </div>
      </div>

      <!-- Borderless Floating HUD Readout -->
      <div v-if="activeTech" class="orbit-hud" :style="{ '--brand': activeTech.color }">
        <span class="orbit-hud__logo">
          <TechLogo :name="activeTech.logo" :size="20" />
        </span>
        <strong class="orbit-hud__name">{{ activeTech.name }}</strong>
        <span class="orbit-hud__sep" aria-hidden="true">/</span>
        <span class="orbit-hud__cat">{{ activeTech.category }}</span>
        <span class="orbit-hud__sep" aria-hidden="true">—</span>
        <span class="orbit-hud__ctx">{{ activeTech.context }}</span>
        <span class="orbit-hud__state">
          <span class="orbit-hud__dot" :class="{ 'orbit-hud__dot--paused': isPaused }"></span>
          {{ isPaused ? 'Paused' : 'Orbiting' }}
        </span>
      </div>

      <!-- Borderless Soft Skills Stream -->
      <div class="soft-stream" v-reveal="120">
        <span class="soft-stream__eyebrow">Soft Skills</span>
        <ul class="soft-stream__list">
          <li v-for="(skill, idx) in profile.softSkills" :key="skill" class="soft-stream__item">
            <span v-if="idx > 0" class="soft-stream__sep" aria-hidden="true">✦</span>
            <span>{{ skill }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  position: relative;
  overflow: hidden;
}

.skills__container {
  position: relative;
  z-index: 1;
}

.skills__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem 2rem;
  margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
}

.skills__header :deep(.section-heading) {
  margin-bottom: 0;
}

/* ---------- Borderless Editorial Tabs ---------- */
.stack-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 1.35rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 0.25rem;
}

.stack-nav__btn {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 0.28rem;
  padding: 0.5rem 0.1rem;
  border: 0;
  background: transparent;
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--muted);
  transition: color 0.2s ease;
}

.stack-nav__btn sup {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  opacity: 0.7;
}

.stack-nav__btn:hover,
.stack-nav__btn--active {
  color: var(--text);
}

.stack-nav__btn--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.3rem;
  height: 2.5px;
  border-radius: 99px;
  background: var(--gradient);
}

/* ---------- Saturn Orbit Stage ---------- */
.saturn-stage {
  position: relative;
  width: 100%;
  max-width: 980px;
  height: 490px;
  margin-inline: auto;
  user-select: none;
  cursor: grab;
  touch-action: pan-y;
}

.saturn-stage--dragging {
  cursor: grabbing;
}

.saturn-aura {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  width: 420px;
  height: 260px;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(-13deg);
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    rgba(37, 99, 235, 0.22) 0%,
    color-mix(in srgb, var(--brand) 12%, transparent) 42%,
    transparent 74%
  );
  filter: blur(24px);
  transition: background 0.35s ease;
}

.saturn-rings {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.saturn-rings--back {
  z-index: 3;
}

.saturn-rings--front {
  z-index: 16;
}

.saturn-track {
  fill: none;
  stroke-linecap: round;
}

.saturn-track--back {
  stroke: var(--border-strong);
  stroke-width: 1.4;
  stroke-dasharray: 5 6;
  opacity: 0.45;
}

.saturn-track--front {
  stroke: color-mix(in srgb, var(--accent) 55%, var(--border-strong));
  stroke-width: 1.8;
  opacity: 0.72;
}

/* ---------- Center Planet Sphere ---------- */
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
  inset: -24px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(251, 191, 36, 0.42) 0%,
    rgba(234, 88, 12, 0.18) 50%,
    transparent 74%
  );
  filter: blur(16px);
  animation: core-glow-pulse 3.8s ease-in-out infinite;
}

.core-planet__body {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  pointer-events: auto;
  animation: core-bob 3.8s ease-in-out infinite;
}

/* ---------- Orbiting Glass Logo Spheres ---------- */
.orbit-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.orb-item {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.28rem;
  padding: 0;
  border: 0;
  background: transparent;
  pointer-events: none;
  will-change: left, top, transform;
  transition:
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.orb-sphere {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  pointer-events: auto;
  cursor: pointer;
  background:
    radial-gradient(
      circle at 30% 25%,
      rgba(255, 255, 255, 0.52),
      color-mix(in srgb, var(--brand) 12%, var(--surface)) 58%,
      color-mix(in srgb, var(--brand) 22%, var(--surface-2)) 100%
    );
  border: 1.5px solid color-mix(in srgb, var(--brand) 38%, var(--border));
  box-shadow:
    0 10px 24px -12px color-mix(in srgb, var(--brand) 65%, transparent),
    inset 0 -4px 10px color-mix(in srgb, var(--brand) 16%, transparent),
    inset 0 2px 6px rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(6px);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

html[data-theme='dark'] .orb-sphere {
  background:
    radial-gradient(
      circle at 30% 25%,
      rgba(255, 255, 255, 0.16),
      color-mix(in srgb, var(--brand) 14%, var(--surface)) 60%,
      color-mix(in srgb, var(--brand) 24%, #060a14) 100%
    );
  box-shadow:
    0 12px 28px -10px color-mix(in srgb, var(--brand) 75%, transparent),
    inset 0 -4px 10px rgba(0, 0, 0, 0.45),
    inset 0 1px 4px rgba(255, 255, 255, 0.2);
}

.orb-sphere__shine {
  position: absolute;
  top: 6px;
  left: 11px;
  width: 18px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
  transform: rotate(-28deg);
  pointer-events: none;
}

html[data-theme='dark'] .orb-sphere__shine {
  background: rgba(255, 255, 255, 0.24);
}

.orb-sphere:hover,
.orb-item--active .orb-sphere {
  border-color: var(--brand);
  box-shadow:
    0 0 0 4px color-mix(in srgb, var(--brand) 18%, transparent),
    0 14px 32px -10px var(--brand);
}

.orb-label {
  padding: 0.06rem 0.4rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--bg) 78%, transparent);
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
  color: var(--text-soft);
  backdrop-filter: blur(4px);
}

.orb-item--active .orb-label {
  color: var(--text);
}

/* ---------- Floating Borderless HUD ---------- */
.orbit-hud {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.45rem 0.65rem;
  max-width: 820px;
  margin: 0.35rem auto 0;
  padding: 0.5rem 0.25rem;
  text-align: center;
  font-size: 0.88rem;
}

.orbit-hud__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--brand) 12%, var(--surface));
  border: 1px solid color-mix(in srgb, var(--brand) 38%, var(--border));
}

.orbit-hud__name {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 800;
  color: var(--text);
}

.orbit-hud__sep {
  color: var(--border-strong);
}

.orbit-hud__cat {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--accent-strong);
}

.orbit-hud__ctx {
  color: var(--text-soft);
}

.orbit-hud__state {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
}

.orbit-hud__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
}

.orbit-hud__dot--paused {
  background: #f59e0b;
}

/* ---------- Soft Skills Stream ---------- */
.soft-stream {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.65rem 1.25rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
  text-align: center;
}

.soft-stream__eyebrow {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.soft-stream__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.45rem 0.75rem;
}

.soft-stream__item {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-soft);
}

.soft-stream__sep {
  font-size: 0.65rem;
  color: var(--accent);
  opacity: 0.7;
}

@keyframes core-bob {
  0%,
  100% {
    transform: translateY(-10px) rotate(-0.8deg);
  }
  50% {
    transform: translateY(10px) rotate(0.8deg);
  }
}

@keyframes core-glow-pulse {
  0%,
  100% {
    transform: translateY(-8px) scale(0.95);
    opacity: 0.72;
  }
  50% {
    transform: translateY(8px) scale(1.08);
    opacity: 1;
  }
}

@media (max-width: 760px) {
  .saturn-stage {
    height: 380px;
  }

  .core-planet__body :deep(.sun-core) {
    width: 118px !important;
    height: 118px !important;
  }

  .orb-sphere {
    width: 42px;
    height: 42px;
  }

  .orb-sphere :deep(svg) {
    width: 20px;
    height: 20px;
  }

  .orb-label {
    font-size: 0.6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .core-planet__body,
  .core-planet__glow {
    animation: none;
  }
}
</style>
