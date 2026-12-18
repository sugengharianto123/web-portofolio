<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import {
  BarChart3,
  Briefcase,
  CircleCheck,
  Code2,
  Compass,
  GraduationCap,
  Palette,
  Rocket,
  Server,
  Sparkles,
  Workflow,
} from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const { triggerShockwave, setNebulaTint } = useCosmos()

const serviceIcons = {
  code: Code2,
  palette: Palette,
  server: Server,
  sparkles: Sparkles,
  workflow: Workflow,
  chart: BarChart3,
}

const metaIcons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  compass: Compass,
  rocket: Rocket,
  sparkles: Sparkles,
}

// Spring-physics draggable planets
const planetPhysics = reactive([
  { x: 0, y: 0, vx: 0, vy: 0, dragging: false, startX: 0, startY: 0, baseX: 0, baseY: 0 },
  { x: 0, y: 0, vx: 0, vy: 0, dragging: false, startX: 0, startY: 0, baseX: 0, baseY: 0 },
])

let springRaf = null
let lastSpringTs = 0
const activeFocus = ref(-1)

function startPlanetDrag(idx, e) {
  const p = planetPhysics[idx]
  if (!p) return
  p.dragging = true
  p.startX = e.clientX
  p.startY = e.clientY
  p.baseX = p.x
  p.baseY = p.y
  p.vx = 0
  p.vy = 0
  e.currentTarget?.setPointerCapture?.(e.pointerId)
}

function movePlanetDrag(idx, e) {
  const p = planetPhysics[idx]
  if (!p || !p.dragging) return
  const dx = e.clientX - p.startX
  const dy = e.clientY - p.startY
  p.x = Math.max(-95, Math.min(95, p.baseX + dx))
  p.y = Math.max(-85, Math.min(85, p.baseY + dy))
}

function endPlanetDrag(idx, e) {
  const p = planetPhysics[idx]
  if (!p || !p.dragging) return
  p.dragging = false
  if (e?.clientX) {
    triggerShockwave(e.clientX, e.clientY, idx === 0 ? '#818cf8' : '#22d3ee')
  }
}

function stepSprings(ts) {
  const dt = lastSpringTs ? Math.min((ts - lastSpringTs) / 1000, 0.04) : 0.016
  lastSpringTs = ts

  for (let i = 0; i < planetPhysics.length; i++) {
    const p = planetPhysics[i]
    if (p.dragging) continue
    const stiffness = 175
    const damping = 12
    const ax = -stiffness * p.x - damping * p.vx
    const ay = -stiffness * p.y - damping * p.vy
    p.vx += ax * dt
    p.vy += ay * dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    if (Math.abs(p.x) < 0.05 && Math.abs(p.vx) < 0.1) {
      p.x = 0
      p.vx = 0
    }
    if (Math.abs(p.y) < 0.05 && Math.abs(p.vy) < 0.1) {
      p.y = 0
      p.vy = 0
    }
  }
  springRaf = requestAnimationFrame(stepSprings)
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    springRaf = requestAnimationFrame(stepSprings)
  }
})

onBeforeUnmount(() => {
  if (springRaf) cancelAnimationFrame(springRaf)
})
</script>

<template>
  <section id="about" class="section about">
    <div class="container about__container">
      <div class="about__grid">
        <div class="about__text">
          <SectionHeading
            eyebrow="About Me"
            :title="'Engineer by training.\nExplorer by nature.'"
          />

          <ul
            v-if="profile.aboutJourney?.length"
            class="about__journey"
            aria-label="Current career journey"
            v-reveal="40"
          >
            <li
              v-for="step in profile.aboutJourney"
              :key="step.label"
              class="journey-pill"
              :class="`journey-pill--${step.state || 'next'}`"
            >
              <span v-if="step.state === 'active'" class="journey-pill__dot" aria-hidden="true"></span>
              <component
                :is="metaIcons[step.icon] || Compass"
                v-else
                :size="15"
                aria-hidden="true"
              />
              <span>{{ step.label }}</span>
            </li>
          </ul>

          <div v-reveal="80">
            <p>{{ profile.bio }}</p>
            <p v-if="profile.bioSecondary">{{ profile.bioSecondary }}</p>
            <ul class="about__highlights">
              <li v-for="item in profile.highlights" :key="item">
                <CircleCheck :size="19" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Binary Planet System (No Boxes) -->
        <div class="planet-system" v-reveal="120">
          <svg
            class="planet-system__orbit"
            viewBox="0 0 420 260"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="210"
              cy="130"
              rx="192"
              ry="74"
              transform="rotate(-12 210 130)"
              class="planet-system__track"
            />
            <ellipse
              cx="210"
              cy="130"
              rx="192"
              ry="74"
              transform="rotate(-12 210 130)"
              class="planet-system__pulse"
            />
          </svg>

          <div
            v-for="(stat, idx) in profile.stats"
            :key="stat.label"
            class="planet-node"
            :class="[
              `planet-node--${idx === 0 ? 'primary' : 'secondary'}`,
              { 'planet-node--dragging': planetPhysics[idx]?.dragging },
            ]"
          >
            <div
              class="planet-orb"
              :style="{
                transform: `translate3d(${(planetPhysics[idx]?.x || 0).toFixed(1)}px, ${(planetPhysics[idx]?.y || 0).toFixed(1)}px, 0) ${planetPhysics[idx]?.dragging ? 'scale(1.08)' : ''}`,
              }"
              title="Grab and pull planet!"
              @pointerdown="startPlanetDrag(idx, $event)"
              @pointermove="movePlanetDrag(idx, $event)"
              @pointerup="endPlanetDrag(idx, $event)"
              @pointercancel="endPlanetDrag(idx, $event)"
            >
              <span class="planet-orb__ring" aria-hidden="true"></span>
              <span class="planet-orb__shine" aria-hidden="true"></span>
              <span v-if="stat.badge" class="planet-orb__satellite">
                <span class="planet-orb__sat-dot" aria-hidden="true"></span>
                {{ stat.badge }}
              </span>
              <span class="planet-orb__icon" aria-hidden="true">
                <component :is="metaIcons[stat.icon] || Sparkles" :size="18" />
              </span>
              <strong class="planet-orb__value">{{ stat.value }}</strong>
            </div>

            <div class="planet-meta">
              <span class="planet-meta__label">{{ stat.label }}</span>
              <span v-if="stat.detail" class="planet-meta__detail">{{ stat.detail }}</span>
            </div>
          </div>

          <span class="planet-system__hint" aria-hidden="true">
            Grab &amp; pull planets to test gravity
          </span>
        </div>
      </div>

      <!-- Open Space Constellation Belt for Core Focus (No Boxes) -->
      <div class="pillars" v-reveal="100">
        <div class="pillars__head">
          <h3 class="pillars__title">Core Focus</h3>
          <span class="pillars__line" aria-hidden="true"></span>
        </div>

        <div class="constellation-belt">
          <svg
            class="belt-arc"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 40 92 Q 500 -24 960 72"
              class="belt-arc__line"
              vector-effect="non-scaling-stroke"
            />
          </svg>

          <article
            v-for="(service, index) in profile.services"
            :key="service.title"
            class="focus-node"
            :class="[`focus-node--${index + 1}`, { 'focus-node--active': activeFocus === index }]"
            v-reveal="index * 90"
            @mouseenter="activeFocus = index; setNebulaTint(index === 1 ? '#22d3ee' : index === 2 ? '#a78bfa' : '#6366f1')"
            @mouseleave="activeFocus = -1; setNebulaTint('')"
          >
            <div class="focus-node__head">
              <span class="focus-node__orb">
                <span class="focus-node__orbit-ring" aria-hidden="true"></span>
                <component
                  :is="serviceIcons[service.icon] || Code2"
                  :size="22"
                  aria-hidden="true"
                />
              </span>
              <span class="focus-node__code">0{{ index + 1 }} // ORBIT</span>
            </div>
            <h4>{{ service.title }}</h4>
            <p>{{ service.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
}

.about__container {
  position: relative;
  z-index: 1;
}

.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(2.25rem, 5vw, 4rem);
}

.about__text :deep(.section-heading) {
  margin-bottom: 1.15rem;
}

.about__text :deep(.section-heading h2) {
  white-space: pre-line;
}

.about__journey {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 1.35rem;
}

.journey-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.78rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  backdrop-filter: blur(8px);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-soft);
}

.journey-pill--done {
  border-color: color-mix(in srgb, var(--accent) 32%, var(--border));
  background: var(--accent-soft);
  color: var(--accent-strong);
}

.journey-pill--active {
  border-color: rgba(16, 185, 129, 0.34);
  background: rgba(16, 185, 129, 0.1);
  color: #047857;
}

html[data-theme='dark'] .journey-pill--active {
  color: #6ee7b7;
}

.journey-pill--next {
  background: var(--surface-2);
  color: var(--muted);
}

.journey-pill__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
}

.about__text p {
  font-size: 1.02rem;
}

.about__highlights {
  display: grid;
  gap: 0.65rem;
  margin-top: 1.45rem;
}

.about__highlights li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text);
}

.about__highlights svg {
  flex-shrink: 0;
  margin-top: 0.2rem;
  color: var(--accent);
}

/* ---------- Binary Planet System (No Boxes) ---------- */
.planet-system {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1.5rem, 4vw, 3.2rem);
  min-height: 290px;
  padding: 1.25rem 0.5rem;
}

.planet-system__orbit {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.planet-system__track {
  stroke: var(--border-strong);
  stroke-width: 1.2;
  stroke-dasharray: 5 7;
  opacity: 0.55;
}

.planet-system__pulse {
  stroke: var(--accent);
  stroke-width: 2;
  stroke-dasharray: 48 820;
  stroke-linecap: round;
  opacity: 0.75;
  animation: orbit-pulse 7s linear infinite;
}

.planet-node {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: planet-float 5.5s ease-in-out infinite;
}

.planet-node--primary {
  margin-top: -16px;
}

.planet-node--secondary {
  animation-delay: -2.75s;
}

.planet-orb {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 148px;
  height: 148px;
  border-radius: 50%;
  cursor: grab;
  touch-action: none;
  user-select: none;
  background:
    radial-gradient(
      circle at 30% 24%,
      rgba(255, 255, 255, 0.55),
      rgba(99, 102, 241, 0.16) 52%,
      rgba(79, 70, 229, 0.3) 100%
    );
  border: 1.5px solid color-mix(in srgb, var(--accent) 42%, var(--border));
  box-shadow:
    0 22px 48px -18px rgba(79, 70, 229, 0.55),
    inset 0 -10px 22px rgba(79, 70, 229, 0.2),
    inset 0 2px 10px rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(8px);
  transition: box-shadow 0.3s ease;
}

.planet-node--dragging .planet-orb {
  cursor: grabbing;
  box-shadow:
    0 28px 60px -14px rgba(99, 102, 241, 0.78),
    0 0 0 6px rgba(99, 102, 241, 0.16);
}

.planet-system__hint {
  position: absolute;
  bottom: -0.6rem;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: var(--muted);
  opacity: 0.75;
}

.planet-node--secondary .planet-orb {
  width: 158px;
  height: 158px;
  background:
    radial-gradient(
      circle at 30% 24%,
      rgba(255, 255, 255, 0.55),
      rgba(6, 182, 212, 0.16) 52%,
      rgba(16, 185, 129, 0.26) 100%
    );
  border-color: rgba(6, 182, 212, 0.45);
  box-shadow:
    0 22px 48px -18px rgba(6, 182, 212, 0.55),
    inset 0 -10px 22px rgba(6, 182, 212, 0.18),
    inset 0 2px 10px rgba(255, 255, 255, 0.5);
}

html[data-theme='dark'] .planet-orb {
  background:
    radial-gradient(
      circle at 30% 24%,
      rgba(255, 255, 255, 0.18),
      rgba(99, 102, 241, 0.22) 55%,
      rgba(15, 23, 42, 0.78) 100%
    );
}

html[data-theme='dark'] .planet-node--secondary .planet-orb {
  background:
    radial-gradient(
      circle at 30% 24%,
      rgba(255, 255, 255, 0.18),
      rgba(6, 182, 212, 0.22) 55%,
      rgba(15, 23, 42, 0.78) 100%
    );
}

.planet-node:hover .planet-orb {
  transform: scale(1.05);
}

.planet-orb__ring {
  position: absolute;
  inset: -14px -22px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--accent) 42%, transparent);
  transform: rotate(-18deg) scaleY(0.36);
  pointer-events: none;
}

.planet-node--secondary .planet-orb__ring {
  border-color: rgba(6, 182, 212, 0.45);
  transform: rotate(14deg) scaleY(0.36);
}

.planet-orb__shine {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 26% 22%,
    rgba(255, 255, 255, 0.22) 0%,
    transparent 52%
  );
  pointer-events: none;
}

html[data-theme='dark'] .planet-orb__shine {
  background: radial-gradient(
    circle at 26% 22%,
    rgba(255, 255, 255, 0.14) 0%,
    transparent 52%
  );
}

.planet-orb__satellite {
  position: absolute;
  top: -6px;
  right: 4px;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.22rem 0.55rem;
  border: 1px solid rgba(16, 185, 129, 0.38);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  font-size: 0.7rem;
  font-weight: 700;
  color: #047857;
}

html[data-theme='dark'] .planet-orb__satellite {
  color: #6ee7b7;
}

.planet-orb__sat-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.planet-orb__icon {
  margin-bottom: 0.2rem;
  color: var(--accent-strong);
}

.planet-node--secondary .planet-orb__icon {
  color: #0891b2;
}

html[data-theme='dark'] .planet-node--secondary .planet-orb__icon {
  color: #22d3ee;
}

.planet-orb__value {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text);
}

.planet-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  max-width: 190px;
  margin-top: 0.9rem;
}

.planet-meta__label {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text);
}

.planet-meta__detail {
  font-size: 0.78rem;
  color: var(--muted);
}

/* ---------- Core Focus Constellation Belt (No Boxes) ---------- */
.pillars {
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.pillars__head {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.pillars__title {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--accent-strong);
}

.pillars__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, var(--border-strong), transparent);
}

.constellation-belt {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: clamp(1.75rem, 4vw, 3rem);
  padding-top: 1.5rem;
}

.belt-arc {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 110px;
  pointer-events: none;
}

.belt-arc__line {
  stroke: var(--border-strong);
  stroke-width: 1.4;
  stroke-dasharray: 5 7;
  opacity: 0.65;
}

.focus-node {
  position: relative;
  z-index: 1;
  padding: 0.25rem 0;
}

.focus-node--1 {
  margin-top: 2.4rem;
}

.focus-node--2 {
  margin-top: 0;
}

.focus-node--3 {
  margin-top: 1.4rem;
}

.focus-node__head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.focus-node__orb {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  color: var(--accent-strong);
  background: radial-gradient(
    circle at 30% 25%,
    rgba(255, 255, 255, 0.35),
    var(--accent-soft) 70%
  );
  border: 1px solid color-mix(in srgb, var(--accent) 36%, var(--border));
  box-shadow: 0 12px 28px -14px color-mix(in srgb, var(--accent) 65%, transparent);
  transition: transform 0.25s ease;
}

.focus-node:hover .focus-node__orb {
  transform: translateY(-3px) scale(1.06);
}

.focus-node__orbit-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--accent) 38%, transparent);
  opacity: 0.6;
  transition: transform 0.4s ease;
}

.focus-node:hover .focus-node__orbit-ring {
  transform: rotate(45deg);
}

.focus-node__code {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.focus-node h4 {
  margin: 0 0 0.4rem;
  font-size: 1.15rem;
}

.focus-node p {
  margin: 0;
  font-size: 0.93rem;
  color: var(--muted);
}

@keyframes orbit-pulse {
  from {
    stroke-dashoffset: 868;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes planet-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}

@media (max-width: 960px) {
  .about__grid {
    grid-template-columns: 1fr;
  }

  .constellation-belt {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-top: 0;
  }

  .belt-arc {
    display: none;
  }

  .focus-node--1,
  .focus-node--2,
  .focus-node--3 {
    margin-top: 0;
  }
}

@media (max-width: 640px) {
  .planet-system {
    flex-wrap: wrap;
    gap: 2rem;
  }

  .planet-node--primary {
    margin-top: 0;
  }

  .constellation-belt {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .planet-node,
  .planet-system__pulse {
    animation: none;
  }
}
</style>
