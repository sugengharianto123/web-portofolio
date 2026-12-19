<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useCosmos } from '../composables/useCosmos'

const { warpUntil, accentTint, shockwaves, triggerShockwave } = useCosmos()

const canvasRef = ref(null)

let ctx = null
let rafId = null
let themeObserver = null

let width = 0
let height = 0
let dpr = 1
let isDark = false
let reducedMotion = false
let lastScrollY = 0
let warpFactor = 0

const stars = []
const meteors = []
const comets = []
const dust = []

const pointer = { x: -9999, y: -9999, active: false, lastDust: 0 }

const DARK_PALETTE = ['#ffffff', '#e0f2fe', '#7dd3fc', '#c4b5fd', '#fde68a']
const LIGHT_PALETTE = ['#4f46e5', '#6366f1', '#0891b2', '#7c3aed', '#0284c7']

function readTheme() {
  isDark = document.documentElement.getAttribute('data-theme') === 'dark'
}

function pickColor(palette) {
  return palette[Math.floor(Math.random() * palette.length)]
}

function seedStars() {
  stars.length = 0
  const count = Math.max(95, Math.min(210, Math.floor((width * height) / 9200)))
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE

  for (let i = 0; i < count; i++) {
    const depth = Math.random()
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      ox: 0,
      oy: 0,
      depth,
      r: 0.65 + depth * 1.9,
      baseAlpha: (isDark ? 0.3 : 0.16) + depth * (isDark ? 0.68 : 0.34),
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.7 + Math.random() * 2.1,
      vx: -(0.04 + depth * 0.11),
      vy: 0.01 + depth * 0.035,
      color: pickColor(palette),
      hasCross: depth > 0.88,
    })
  }
}

function spawnMeteor(initial = false) {
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE
  const angle = ((140 + Math.random() * 16) * Math.PI) / 180
  const speed = 520 + Math.random() * 420
  const startX = initial ? width * (0.3 + Math.random() * 0.65) : width * (0.2 + Math.random() * 0.9)
  const startY = initial ? height * (0.05 + Math.random() * 0.45) : -24 + Math.random() * height * 0.4

  meteors.push({
    x: startX,
    y: startY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: 120 + Math.random() * 140,
    life: 0,
    maxLife: 0.72 + Math.random() * 0.55,
    width: 1.6 + Math.random() * 1.4,
    color: pickColor(palette),
    sparks: [],
  })
}

function spawnComet(initial = false) {
  const fromLeft = Math.random() < 0.45
  const angle = fromLeft
    ? ((14 + Math.random() * 14) * Math.PI) / 180
    : ((152 + Math.random() * 14) * Math.PI) / 180
  const speed = 95 + Math.random() * 55
  const startX = initial
    ? width * (fromLeft ? 0.14 : 0.84)
    : fromLeft
      ? -60
      : width + 60
  const startY = initial ? height * (0.16 + Math.random() * 0.25) : height * (0.08 + Math.random() * 0.5)

  comets.push({
    x: startX,
    y: startY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: 175 + Math.random() * 85,
    life: 0,
    maxLife: 7.5 + Math.random() * 3.5,
    radius: 3.6 + Math.random() * 1.4,
    dust: [],
  })
}

let nextMeteorIn = 0.4
let nextCometIn = 5.5

function drawFrame(dt, nowMs) {
  if (!ctx || !width || !height) return
  const nowSec = nowMs / 1000
  ctx.clearRect(0, 0, width, height)

  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE

  // Scroll parallax + subtle manual boost (no corner warp lines)
  const scrollY = window.scrollY || 0
  const scrollDy = scrollY - lastScrollY
  lastScrollY = scrollY

  const manualWarp = nowMs < warpUntil.value ? 1 : 0
  warpFactor += (manualWarp - warpFactor) * Math.min(1, dt * 6)

  // 1. Update & prune shockwaves
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i]
    const age = Math.max(0, (nowMs - sw.born) / 1000)
    if (age > 0.95) {
      shockwaves.splice(i, 1)
      continue
    }
    const radius = Math.max(1, age * 360)
    const alpha = Math.max(0, (1 - age / 0.95) * (isDark ? 0.55 : 0.36))
    ctx.save()
    ctx.strokeStyle = sw.color || (isDark ? '#7dd3fc' : '#6366f1')
    ctx.globalAlpha = alpha
    ctx.lineWidth = Math.max(0.5, 2.2 * (1 - age / 0.95))
    ctx.beginPath()
    ctx.arc(sw.x, sw.y, radius, 0, Math.PI * 2)
    ctx.stroke()

    if (age < 0.55 && radius * 0.58 > 1) {
      ctx.globalAlpha = alpha * 0.45
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(sw.x, sw.y, radius * 0.58, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.restore()
  }

  // 2. Stars with parallax, shockwave push, warp streaks & constellation filaments
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i]

    if (!reducedMotion) {
      const speedMult = 1 + warpFactor * 2.5
      s.x += s.vx * dt * 18 * speedMult
      s.y += s.vy * dt * 18 * speedMult - scrollDy * (0.04 + s.depth * 0.16)

      if (s.x < -8) s.x = width + 8
      else if (s.x > width + 8) s.x = -8
      if (s.y < -8) s.y = height + 8
      else if (s.y > height + 8) s.y = -8

      // Elastic return from shockwave displacement
      s.ox *= Math.pow(0.08, dt)
      s.oy *= Math.pow(0.08, dt)

      for (let w = 0; w < shockwaves.length; w++) {
        const sw = shockwaves[w]
        const age = Math.max(0, (nowMs - sw.born) / 1000)
        const swRadius = age * 360
        const dx = s.x - sw.x
        const dy = s.y - sw.y
        const dist = Math.hypot(dx, dy) || 1
        if (Math.abs(dist - swRadius) < 42 && age < 0.7) {
          const push = (1 - Math.abs(dist - swRadius) / 42) * 14 * (1 - age)
          s.ox = Math.max(-75, Math.min(75, s.ox + (dx / dist) * push * dt * 18))
          s.oy = Math.max(-75, Math.min(75, s.oy + (dy / dist) * push * dt * 18))
        }
      }
    }

    const twinkle = 0.55 + 0.45 * Math.sin(nowSec * s.twinkleSpeed + s.phase)
    const alpha = Math.min(1, s.baseAlpha * twinkle)
    let drawX = s.x + s.ox
    let drawY = s.y + s.oy

    if (pointer.active && !reducedMotion) {
      const dx = pointer.x - drawX
      const dy = pointer.y - drawY
      const dist = Math.hypot(dx, dy)
      if (dist < 140) {
        const strength = 1 - dist / 140
        drawX += dx * strength * 0.08
        drawY += dy * strength * 0.08
        ctx.beginPath()
        ctx.moveTo(drawX, drawY)
        ctx.lineTo(pointer.x, pointer.y)
        ctx.strokeStyle = isDark
          ? `rgba(125, 211, 252, ${(strength * 0.24).toFixed(3)})`
          : `rgba(99, 102, 241, ${(strength * 0.16).toFixed(3)})`
        ctx.lineWidth = 0.85
        ctx.stroke()
      }
    }

    ctx.save()
    ctx.globalAlpha = alpha

    ctx.fillStyle = s.color
    ctx.beginPath()
    ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2)
    ctx.fill()

    if (s.hasCross && twinkle > 0.65) {
      const arm = s.r * 3.4
      ctx.strokeStyle = s.color
      ctx.lineWidth = 0.75
      ctx.globalAlpha = alpha * 0.65
      ctx.beginPath()
      ctx.moveTo(drawX - arm, drawY)
      ctx.lineTo(drawX + arm, drawY)
      ctx.moveTo(drawX, drawY - arm)
      ctx.lineTo(drawX, drawY + arm)
      // Diagonal 6/8-point sparkle on bright stars
      const diag = arm * 0.55
      ctx.moveTo(drawX - diag, drawY - diag)
      ctx.lineTo(drawX + diag, drawY + diag)
      ctx.moveTo(drawX + diag, drawY - diag)
      ctx.lineTo(drawX - diag, drawY + diag)
      ctx.stroke()
    }
    ctx.restore()
  }

  if (reducedMotion) return

  // 3. Stardust trail & shockwave particles
  for (let i = dust.length - 1; i >= 0; i--) {
    const p = dust[i]
    p.life += dt
    if (p.life >= p.maxLife) {
      dust.splice(i, 1)
      continue
    }
    p.x += p.vx * dt
    p.y += p.vy * dt
    const k = Math.max(0, 1 - p.life / p.maxLife)
    const pr = Math.max(0.2, p.r * k)
    ctx.save()
    ctx.globalAlpha = k * (isDark ? 0.82 : 0.5)
    ctx.fillStyle = p.color
    ctx.beginPath()
    ctx.arc(p.x, p.y, pr, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // 4. Shooting Stars / Meteors
  nextMeteorIn -= dt
  if (nextMeteorIn <= 0 && meteors.length < 5) {
    spawnMeteor(false)
    nextMeteorIn = 1.0 + Math.random() * 1.8
  }

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i]
    m.life += dt
    if (m.life >= m.maxLife) {
      meteors.splice(i, 1)
      continue
    }

    m.x += m.vx * dt
    m.y += m.vy * dt

    if (Math.random() < 0.48 && m.sparks.length < 9) {
      m.sparks.push({
        x: m.x + (Math.random() - 0.5) * 5,
        y: m.y + (Math.random() - 0.5) * 5,
        r: 0.75 + Math.random() * 1.15,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.28,
      })
    }

    const progress = m.life / m.maxLife
    const envelope = progress < 0.16 ? progress / 0.16 : 1 - (progress - 0.16) / 0.84
    const alpha = Math.max(0, Math.min(1, envelope)) * (isDark ? 0.96 : 0.7)

    const speedMag = Math.hypot(m.vx, m.vy)
    const tailX = m.x - (m.vx / speedMag) * m.len
    const tailY = m.y - (m.vy / speedMag) * m.len

    ctx.save()
    const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
    grad.addColorStop(0, isDark ? '#ffffff' : m.color)
    grad.addColorStop(0.28, m.color)
    grad.addColorStop(1, 'transparent')

    ctx.globalAlpha = alpha
    ctx.strokeStyle = grad
    ctx.lineWidth = m.width
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(m.x, m.y)
    ctx.lineTo(tailX, tailY)
    ctx.stroke()

    ctx.fillStyle = isDark ? '#ffffff' : m.color
    ctx.shadowColor = m.color
    ctx.shadowBlur = isDark ? 14 : 7
    ctx.beginPath()
    ctx.arc(m.x, m.y, m.width * 1.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    for (let j = m.sparks.length - 1; j >= 0; j--) {
      const sp = m.sparks[j]
      sp.life += dt
      if (sp.life >= sp.maxLife) {
        m.sparks.splice(j, 1)
        continue
      }
      ctx.save()
      ctx.globalAlpha = (1 - sp.life / sp.maxLife) * alpha * 0.85
      ctx.fillStyle = pickColor(palette)
      ctx.beginPath()
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  // 5. Majestic Icy Comets (dual ion + dust tail)
  nextCometIn -= dt
  if (nextCometIn <= 0 && comets.length < 2) {
    spawnComet(false)
    nextCometIn = 7.5 + Math.random() * 6
  }

  for (let i = comets.length - 1; i >= 0; i--) {
    const c = comets[i]
    c.life += dt
    if (c.life >= c.maxLife) {
      comets.splice(i, 1)
      continue
    }

    c.x += c.vx * dt
    c.y += c.vy * dt

    if (Math.random() < 0.55 && c.dust.length < 24) {
      c.dust.push({
        x: c.x + (Math.random() - 0.5) * 6,
        y: c.y + (Math.random() - 0.5) * 6,
        r: 0.9 + Math.random() * 1.4,
        life: 0,
        maxLife: 0.8 + Math.random() * 0.6,
      })
    }

    const p = c.life / c.maxLife
    const env = p < 0.14 ? p / 0.14 : p > 0.8 ? (1 - p) / 0.2 : 1
    const alpha = Math.max(0, Math.min(1, env)) * (isDark ? 0.92 : 0.72)

    const mag = Math.hypot(c.vx, c.vy) || 1
    const ux = -c.vx / mag
    const uy = -c.vy / mag
    const ionTailX = c.x + ux * c.len
    const ionTailY = c.y + uy * c.len

    // Slightly fanned dust tail rotated ~11 deg
    const dustAngle = Math.atan2(uy, ux) + 0.19
    const dustTailX = c.x + Math.cos(dustAngle) * (c.len * 0.78)
    const dustTailY = c.y + Math.sin(dustAngle) * (c.len * 0.78)

    ctx.save()
    ctx.globalAlpha = alpha

    // Dust tail (wide warm gold-white glow)
    const dustGrad = ctx.createLinearGradient(c.x, c.y, dustTailX, dustTailY)
    dustGrad.addColorStop(0, isDark ? 'rgba(253, 230, 138, 0.65)' : 'rgba(99, 102, 241, 0.45)')
    dustGrad.addColorStop(1, 'transparent')
    ctx.strokeStyle = dustGrad
    ctx.lineWidth = c.radius * 2.1
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(c.x, c.y)
    ctx.lineTo(dustTailX, dustTailY)
    ctx.stroke()

    // Ion tail (sharp cyan-ice beam)
    const ionGrad = ctx.createLinearGradient(c.x, c.y, ionTailX, ionTailY)
    ionGrad.addColorStop(0, isDark ? '#e0f2fe' : '#0891b2')
    ionGrad.addColorStop(0.35, isDark ? 'rgba(56, 189, 248, 0.6)' : 'rgba(6, 182, 212, 0.35)')
    ionGrad.addColorStop(1, 'transparent')
    ctx.strokeStyle = ionGrad
    ctx.lineWidth = c.radius * 1.15
    ctx.beginPath()
    ctx.moveTo(c.x, c.y)
    ctx.lineTo(ionTailX, ionTailY)
    ctx.stroke()

    // Glowing Comet Coma & Core
    const coma = ctx.createRadialGradient(c.x, c.y, 0.5, c.x, c.y, c.radius * 4.5)
    coma.addColorStop(0, isDark ? '#ffffff' : '#0ea5e9')
    coma.addColorStop(0.35, isDark ? 'rgba(125, 211, 252, 0.7)' : 'rgba(56, 189, 248, 0.45)')
    coma.addColorStop(1, 'transparent')
    ctx.fillStyle = coma
    ctx.beginPath()
    ctx.arc(c.x, c.y, c.radius * 4.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(c.x, c.y, c.radius * 0.85, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    for (let j = c.dust.length - 1; j >= 0; j--) {
      const d = c.dust[j]
      d.life += dt
      if (d.life >= d.maxLife) {
        c.dust.splice(j, 1)
        continue
      }
      ctx.save()
      ctx.globalAlpha = (1 - d.life / d.maxLife) * alpha * 0.75
      ctx.fillStyle = isDark ? '#bae6fd' : '#0284c7'
      ctx.beginPath()
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }
}

let lastTs = 0

function loop() {
  if (document.hidden) {
    rafId = null
    lastTs = 0
    return
  }
  const nowMs = performance.now()
  const dt = lastTs ? Math.min((nowMs - lastTs) / 1000, 0.05) : 0.016
  lastTs = nowMs
  try {
    drawFrame(dt, nowMs)
  } finally {
    if (!document.hidden && !reducedMotion) {
      rafId = requestAnimationFrame(loop)
    } else {
      rafId = null
    }
  }
}

function handleVisibility() {
  if (reducedMotion) return
  if (document.hidden) {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    lastTs = 0
  } else if (!rafId) {
    lastTs = 0
    rafId = requestAnimationFrame(loop)
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  width = window.innerWidth
  height = window.innerHeight
  dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2)
  canvas.width = width * dpr
  canvas.height = height * dpr
  ctx = canvas.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  seedStars()
  if (reducedMotion) drawFrame(0, 0)
}

function onPointerMove(e) {
  pointer.x = e.clientX
  pointer.y = e.clientY
  pointer.active = true
  const now = performance.now()
  if (!reducedMotion && now - pointer.lastDust > 44 && dust.length < 28) {
    pointer.lastDust = now
    const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE
    dust.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 30,
      vy: (Math.random() - 0.5) * 30,
      r: 1.2 + Math.random() * 1.4,
      life: 0,
      maxLife: 0.65,
      color: pickColor(palette),
    })
  }
}

function onPointerDown(e) {
  if (reducedMotion) return
  if (e.target?.closest?.('input, textarea, select, button, a')) return
  triggerShockwave(e.clientX, e.clientY, accentTint.value)
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE
  for (let i = 0; i < 14 && dust.length < 90; i++) {
    const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.3
    const speed = 60 + Math.random() * 120
    dust.push({
      x: e.clientX,
      y: e.clientY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 1.4 + Math.random() * 1.8,
      life: 0,
      maxLife: 0.75,
      color: accentTint.value || pickColor(palette),
    })
  }
}

function onPointerLeave() {
  pointer.active = false
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  lastScrollY = window.scrollY || 0
  readTheme()
  resize()

  if (!reducedMotion) {
    spawnMeteor(true)
    spawnMeteor(true)
    spawnComet(true)
    rafId = requestAnimationFrame(loop)
  } else {
    drawFrame(0, 0)
  }

  themeObserver = new MutationObserver(() => {
    readTheme()
    seedStars()
    if (reducedMotion) drawFrame(0, 0)
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('mouseleave', onPointerLeave)
  document.addEventListener('visibilitychange', handleVisibility)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  themeObserver?.disconnect()
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('mouseleave', onPointerLeave)
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>

<template>
  <div class="universe" aria-hidden="true">
    <div
      class="universe__nebula universe__nebula--one"
      :style="accentTint ? { '--tint': accentTint } : {}"
    ></div>
    <div class="universe__nebula universe__nebula--two"></div>
    <canvas ref="canvasRef" class="universe__canvas"></canvas>
  </div>
</template>

<style scoped>
.universe {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.universe__canvas {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.universe__nebula {
  position: absolute;
  border-radius: 50%;
  transition: background 0.6s ease;
}

.universe__nebula--one {
  --tint: #6366f1;
  top: -18%;
  right: -10%;
  width: 720px;
  height: 720px;
  background: radial-gradient(
    circle,
    rgba(99, 102, 241, 0.14) 0%,
    rgba(139, 92, 246, 0.06) 44%,
    transparent 70%
  );
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--tint) 15%, transparent) 0%,
    rgba(139, 92, 246, 0.06) 44%,
    transparent 70%
  );
}

.universe__nebula--two {
  bottom: -22%;
  left: -12%;
  width: 640px;
  height: 640px;
  background: radial-gradient(
    circle,
    rgba(6, 182, 212, 0.11) 0%,
    rgba(79, 70, 229, 0.05) 44%,
    transparent 70%
  );
}

html[data-theme='dark'] .universe__nebula--one {
  background: radial-gradient(
    circle,
    rgba(99, 102, 241, 0.2) 0%,
    rgba(139, 92, 246, 0.09) 44%,
    transparent 70%
  );
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--tint) 20%, transparent) 0%,
    rgba(139, 92, 246, 0.09) 44%,
    transparent 70%
  );
}

html[data-theme='dark'] .universe__nebula--two {
  background: radial-gradient(
    circle,
    rgba(6, 182, 212, 0.14) 0%,
    rgba(79, 70, 229, 0.07) 44%,
    transparent 70%
  );
}
</style>
