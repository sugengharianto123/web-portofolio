<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Award, GraduationCap, MapPin, Sparkles } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { useCosmos } from '../composables/useCosmos'
import { assetUrl } from '../utils/asset'
import { profile } from '../data/profile'

const { triggerShockwave, setNebulaTint } = useCosmos()

const experiences = computed(() => profile.experiences || [])

const stageRef = ref(null)
const pathRef = ref(null)
const rowRefs = ref([])

// Ethereal S-curve spacewalk trajectory through open space
const ORBIT_PATH =
  'M 500 12 C 425 105, 425 205, 500 290 C 575 375, 575 470, 500 555 C 425 640, 425 735, 500 820 C 565 890, 540 945, 500 988'

const astroPos = ref({ x: 50, y: 4, tilt: 0, facing: 1 })
const beamDash = ref({ len: 1200, offset: 1200 })
const activeStopIdx = ref(0)
let scrollRaf = null

function updateAstronautOnTrail() {
  scrollRaf = null
  const stage = stageRef.value
  const path = pathRef.value
  if (!stage || !path) return

  const rect = stage.getBoundingClientRect()
  if (rect.height <= 0) return

  const anchorY = window.innerHeight * 0.52
  const rawProgress = (anchorY - rect.top) / rect.height
  const progress = Math.max(0.025, Math.min(0.975, rawProgress))

  const totalLen = path.getTotalLength()
  if (totalLen > 0) {
    const dist = progress * totalLen
    const pt = path.getPointAtLength(dist)
    const ptAhead = path.getPointAtLength(Math.min(totalLen, dist + 14))
    const dx = ptAhead.x - pt.x
    const tilt = Math.max(-13, Math.min(13, dx * 1.1))
    const facing = dx < -0.35 ? -1 : 1

    astroPos.value = {
      x: Number(((pt.x / 1000) * 100).toFixed(2)),
      y: Number(((pt.y / 1000) * 100).toFixed(2)),
      tilt: Number(tilt.toFixed(1)),
      facing,
    }
    beamDash.value = {
      len: Number(totalLen.toFixed(1)),
      offset: Number(Math.max(0, totalLen - dist).toFixed(1)),
    }
  }

  // Highlight closest stop card to the viewport anchor
  let closestIdx = 0
  let closestDist = Infinity
  rowRefs.value.forEach((el, idx) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    const mid = r.top + r.height * 0.45
    const d = Math.abs(mid - anchorY)
    if (d < closestDist) {
      closestDist = d
      closestIdx = idx
    }
  })
  activeStopIdx.value = closestIdx
}

function scheduleUpdate() {
  if (scrollRaf) return
  scrollRaf = requestAnimationFrame(updateAstronautOnTrail)
}

function focusStop(idx, e) {
  const el = rowRefs.value[idx]
  const exp = experiences.value[idx]
  if (exp?.accent) setNebulaTint(exp.accent)
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, exp?.accent || '#6366f1')
  if (el) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }
}

onMounted(() => {
  updateAstronautOnTrail()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
})

onBeforeUnmount(() => {
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
})
</script>

<template>
  <section id="experience" class="section experience" @mouseleave="setNebulaTint('')">
    <div class="container">
      <SectionHeading
        eyebrow="Experience"
        title="Experience &amp; Milestones."
        description="Scroll through my internships, organizational roles, education, and certifications."
      />

      <!-- Zero-Gravity Orbital Flight Trajectory + Scroll-Driven Astronaut -->
      <div ref="stageRef" class="trail-stage">
        <div class="trail-head" v-reveal>
          <span class="orbit-origin">
            <Sparkles :size="13" aria-hidden="true" />
            <span>CAREER TIMELINE · 2023 – PRESENT</span>
          </span>
        </div>

        <!-- Pure Outer-Space Starlight Orbit & Ion Trail (Zero Road / Zero Street Lines) -->
        <svg
          class="trail-svg"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ion-beam" x1="500" y1="0" x2="500" y2="1000" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.92" />
              <stop offset="50%" stop-color="#6366f1" stop-opacity="0.92" />
              <stop offset="100%" stop-color="#a855f7" stop-opacity="0.92" />
            </linearGradient>
          </defs>

          <!-- Dotted Star-Chart Guide Orbit -->
          <path
            ref="pathRef"
            :d="ORBIT_PATH"
            class="orbit-guide"
            stroke-width="1.5"
            stroke-dasharray="2 11"
            stroke-linecap="round"
          />

          <!-- Soft Plasma Haze Along Visited Trajectory -->
          <path
            :d="ORBIT_PATH"
            stroke="url(#ion-beam)"
            stroke-width="14"
            stroke-linecap="round"
            :stroke-dasharray="beamDash.len"
            :stroke-dashoffset="beamDash.offset"
            class="orbit-mist"
          />

          <!-- Active Luminous Ion Beam Trailing the Astronaut -->
          <path
            :d="ORBIT_PATH"
            stroke="url(#ion-beam)"
            stroke-width="2.6"
            stroke-linecap="round"
            :stroke-dasharray="beamDash.len"
            :stroke-dashoffset="beamDash.offset"
            class="orbit-beam"
          />
        </svg>

        <!-- Mobile Thin Constellation Thread -->
        <div class="trail-mobile-rail" aria-hidden="true"></div>

        <!-- Zero-Gravity Realistic EVA Astronaut -->
        <div
          class="astro-traveler"
          :style="{
            left: `${astroPos.x}%`,
            top: `${astroPos.y}%`,
            '--astro-tilt': `${astroPos.tilt}deg`,
            '--astro-face': astroPos.facing,
          }"
          aria-hidden="true"
        >
          <span class="astro-traveler__thrust"></span>
          <div class="astro-traveler__bob">
            <img
              :src="assetUrl('/astronaut-avatar.png')"
              alt=""
              class="astro-traveler__img"
              draggable="false"
            />
          </div>
        </div>

        <!-- Alternating Experience Cards + Opposite Signposts -->
        <div class="trail-rows">
          <div
            v-for="(exp, idx) in experiences"
            :key="exp.role + exp.period"
            :ref="(el) => { if (el) rowRefs[idx] = el }"
            class="trail-row"
            :class="[
              idx % 2 === 0 ? 'trail-row--left' : 'trail-row--right',
              { 'trail-row--active': activeStopIdx === idx },
            ]"
            :style="{ '--stop-color': exp.accent || '#6366f1' }"
          >
            <!-- Mission Card -->
            <article class="stop-card" @click="focusStop(idx, $event)">
              <div class="stop-card__top">
                <span class="stop-card__period">{{ exp.period }}</span>
                <span class="stop-card__mobile-org">
                  <span v-if="exp.logo" class="stop-card__mobile-badge">
                    <img
                      :src="assetUrl(exp.logo)"
                      :alt="`Logo ${exp.company}`"
                      class="stop-card__mobile-logo"
                      draggable="false"
                    />
                  </span>
                  <span>{{ exp.shortName }} · {{ exp.location }}</span>
                </span>
              </div>

              <h3>{{ exp.role }}</h3>
              <p class="stop-card__company">{{ exp.company }}</p>
              <p class="stop-card__desc">{{ exp.description }}</p>

              <ul class="stop-card__list">
                <li v-for="ach in exp.achievements" :key="ach">{{ ach }}</li>
              </ul>

              <div class="stop-card__footer">
                <span v-if="exp.highlightStat" class="stop-card__stat">
                  ↳ {{ exp.highlightStat }}
                </span>
                <ul class="stop-card__tech" aria-label="Technologies used">
                  <li v-for="tech in exp.tech" :key="tech" class="stop-chip">{{ tech }}</li>
                </ul>
              </div>
            </article>

            <!-- Opposite Side Floating Orbital Docking Station (Zero Poles) -->
            <div class="station-col">
              <span class="station__tether" aria-hidden="true"></span>
              <button
                type="button"
                class="station"
                :aria-label="`Jump to ${exp.company}`"
                @click="focusStop(idx, $event)"
              >
                <span class="station__orb-wrap">
                  <span class="station__orbit-ring" aria-hidden="true"></span>
                  <span class="station__orb" :class="{ 'station__orb--logo': exp.logo }">
                    <img
                      v-if="exp.logo"
                      :src="assetUrl(exp.logo)"
                      :alt="`Logo ${exp.company}`"
                      class="station__logo"
                      draggable="false"
                    />
                    <template v-else>{{ exp.badge }}</template>
                  </span>
                </span>
                <span class="station__meta">
                  <strong>{{ exp.shortName || exp.company }}</strong>
                  <small>
                    <MapPin :size="11" aria-hidden="true" />
                    {{ exp.location }}
                  </small>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Education & Certifications Below the Trail -->
      <div class="accreditation" v-reveal="100">
        <div class="accred-block">
          <h3 class="accred-title">
            <GraduationCap :size="17" aria-hidden="true" />
            <span>Education</span>
          </h3>
          <div v-for="edu in profile.education" :key="edu.degree" class="edu-orbit">
            <div class="edu-orbit__orb" aria-hidden="true">
              <span>GPA</span>
              <strong>{{ (edu.gpa || '').replace(/[^0-9.]/g, '').slice(0, 4) || 'S1' }}</strong>
            </div>
            <div class="edu-orbit__info">
              <small>{{ edu.period }}</small>
              <h4>{{ edu.degree }}</h4>
              <p>{{ edu.school }} · {{ edu.location }}</p>
              <span v-if="edu.description" class="edu-orbit__desc">{{ edu.description }}</span>
            </div>
          </div>
        </div>

        <div class="accred-block">
          <h3 class="accred-title">
            <Award :size="17" aria-hidden="true" />
            <span>Certifications</span>
          </h3>
          <ul class="medal-list">
            <li v-for="(cert, cIdx) in profile.certifications" :key="cert.name" class="medal-item">
              <span class="medal-item__star" aria-hidden="true">{{ String(cIdx + 1).padStart(2, '0') }}</span>
              <div class="medal-item__body">
                <strong>{{ cert.name }}</strong>
                <span class="medal-item__meta">{{ cert.issuer }} · {{ cert.year }}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------- Orbit Trajectory Stage ---------- */
.trail-stage {
  position: relative;
  padding: 2.5rem 0 2.5rem;
  margin-bottom: clamp(3rem, 6vw, 4.5rem);
}

.trail-head {
  position: relative;
  z-index: 6;
  display: flex;
  justify-content: center;
  margin-bottom: 2.5rem;
}

.orbit-origin {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.36rem 0.92rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--border));
  background: color-mix(in srgb, var(--surface) 72%, transparent);
  backdrop-filter: blur(10px);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent-strong);
  box-shadow: 0 0 24px -8px color-mix(in srgb, var(--accent) 55%, transparent);
}

.trail-svg {
  position: absolute;
  top: 4rem;
  left: 0;
  width: 100%;
  height: calc(100% - 4rem);
  z-index: 1;
  pointer-events: none;
}

.orbit-guide {
  stroke: color-mix(in srgb, var(--accent) 32%, var(--border-strong));
  opacity: 0.55;
}

html[data-theme='dark'] .orbit-guide {
  stroke: rgba(148, 163, 184, 0.35);
}

.orbit-mist {
  opacity: 0.2;
  filter: blur(8px);
}

.orbit-beam {
  filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.55));
}

.trail-mobile-rail {
  display: none;
}

/* ---------- Zero-Gravity Scroll-Driven Astronaut ---------- */
.astro-traveler {
  position: absolute;
  z-index: 8;
  width: 90px;
  height: 90px;
  pointer-events: none;
  transform: translate(-50%, -50%) rotate(var(--astro-tilt, 0deg));
  transition:
    left 0.12s ease-out,
    top 0.12s ease-out,
    transform 0.2s ease-out;
  will-change: left, top, transform;
}

.astro-traveler__thrust {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.52), rgba(99, 102, 241, 0.18) 50%, transparent 72%);
  transform: translate(-50%, -50%);
  filter: blur(10px);
  animation: thrust-pulse 1.8s ease-in-out infinite;
}

.astro-traveler__bob {
  width: 100%;
  height: 100%;
  animation: astro-float 3.2s ease-in-out infinite;
}

.astro-traveler__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scaleX(var(--astro-face, 1));
  transition: transform 0.35s ease;
  filter: drop-shadow(0 14px 24px rgba(15, 23, 42, 0.45));
  user-select: none;
}

html[data-theme='dark'] .astro-traveler__img {
  filter: drop-shadow(0 12px 24px rgba(56, 189, 248, 0.32));
}

/* ---------- Alternating Mission Rows ---------- */
.trail-rows {
  position: relative;
  z-index: 5;
  display: grid;
  gap: clamp(2.4rem, 5vw, 3.8rem);
}

.trail-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 160px minmax(0, 1fr);
  align-items: center;
  gap: 1rem;
}

.trail-row--left .stop-card {
  grid-column: 1;
  grid-row: 1;
}

.trail-row--left .station-col {
  grid-column: 3;
  grid-row: 1;
  justify-content: flex-start;
  padding-left: clamp(0.4rem, 2vw, 1.5rem);
}

.trail-row--right .stop-card {
  grid-column: 3;
  grid-row: 1;
}

.trail-row--right .station-col {
  grid-column: 1;
  grid-row: 1;
  flex-direction: row-reverse;
  justify-content: flex-start;
  padding-right: clamp(0.4rem, 2vw, 1.5rem);
}

/* ---------- Stop Card ---------- */
.stop-card {
  padding: 1.45rem 1.55rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: var(--shadow-md);
  cursor: pointer;
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.28s ease,
    box-shadow 0.28s ease;
}

.stop-card:hover,
.trail-row--active .stop-card {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--stop-color) 62%, var(--border));
  box-shadow:
    0 22px 50px -22px color-mix(in srgb, var(--stop-color) 55%, transparent),
    0 0 0 3px color-mix(in srgb, var(--stop-color) 12%, transparent);
}

.stop-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  margin-bottom: 0.4rem;
}

.stop-card__period {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--stop-color);
}

.stop-card__mobile-org {
  display: none;
  align-items: center;
  gap: 0.42rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--muted);
}

.stop-card__mobile-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 3px;
  border-radius: 7px;
  background: #ffffff;
  border: 1px solid color-mix(in srgb, var(--stop-color) 45%, #cbd5e1);
  box-shadow: 0 3px 8px -3px color-mix(in srgb, var(--stop-color) 55%, transparent);
  flex-shrink: 0;
}

.stop-card__mobile-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.stop-card h3 {
  margin: 0 0 0.2rem;
  font-size: 1.18rem;
  font-weight: 800;
}

.stop-card__company {
  margin: 0 0 0.6rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent-strong);
}

.stop-card__desc {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: var(--text-soft);
}

.stop-card__list {
  display: grid;
  gap: 0.35rem;
  margin-bottom: 0.95rem;
}

.stop-card__list li {
  position: relative;
  padding-left: 0.9rem;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--muted);
}

.stop-card__list li::before {
  content: '';
  position: absolute;
  top: 0.56em;
  left: 0.1rem;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--stop-color);
}

.stop-card__footer {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.stop-card__stat {
  display: block;
  padding: 0.55rem 0.8rem;
  border-radius: 10px;
  background: color-mix(in srgb, var(--stop-color) 9%, var(--surface-2));
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text);
}

.stop-card__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.stop-chip {
  padding: 0.2rem 0.58rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-2);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-soft);
}

/* ---------- Floating Orbital Docking Stations (No Poles) ---------- */
.station-col {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.station__tether {
  width: clamp(22px, 3.5vw, 48px);
  height: 1px;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--stop-color) 65%, transparent),
    transparent
  );
  opacity: 0.75;
}

.trail-row--left .station__tether {
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--stop-color) 65%, transparent)
  );
}

.station {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.55rem 0.95rem 0.55rem 0.58rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--stop-color) 32%, var(--border));
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.trail-row--right .station {
  flex-direction: row-reverse;
  padding: 0.55rem 0.58rem 0.55rem 0.95rem;
  text-align: right;
}

.station:hover,
.trail-row--active .station {
  transform: translateY(-3px);
  border-color: var(--stop-color);
  box-shadow: 0 12px 28px -12px color-mix(in srgb, var(--stop-color) 70%, transparent);
}

.station__orb-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}

.station__orbit-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--stop-color) 55%, var(--border));
  opacity: 0.65;
  transition: transform 0.45s ease;
}

.station:hover .station__orbit-ring,
.trail-row--active .station__orbit-ring {
  transform: rotate(60deg) scale(1.06);
  opacity: 1;
}

.station__orb {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 7px;
  border-radius: 50%;
  background: var(--stop-color);
  border: 1.5px solid color-mix(in srgb, #ffffff 60%, var(--stop-color));
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  color: #fff;
  overflow: hidden;
}

.station__orb--logo {
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border-color: color-mix(in srgb, var(--stop-color) 48%, #ffffff);
  box-shadow: 0 6px 16px -6px color-mix(in srgb, var(--stop-color) 65%, transparent);
}

.station__logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.station__meta {
  display: flex;
  flex-direction: column;
  gap: 0.14rem;
}

.station__meta strong {
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--text);
  white-space: nowrap;
}

.station__meta small {
  display: inline-flex;
  align-items: center;
  gap: 0.24rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--muted);
  white-space: nowrap;
}

.trail-row--right .station__meta small {
  justify-content: flex-end;
}

/* ---------- Education & Certifications ---------- */
.accreditation {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 3.5rem);
  padding-top: 2.25rem;
  border-top: 1px solid var(--border);
}

.accred-title {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.2rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.edu-orbit {
  display: flex;
  align-items: center;
  gap: 1.15rem;
}

.edu-orbit__orb {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 25%,
    rgba(255, 255, 255, 0.35),
    var(--accent-soft) 70%
  );
  border: 1.5px solid color-mix(in srgb, var(--accent) 44%, var(--border));
  box-shadow: 0 12px 26px -14px var(--accent);
}

.edu-orbit__orb span {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--muted);
}

.edu-orbit__orb strong {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 800;
  color: var(--text);
}

.edu-orbit__info small {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--accent-strong);
}

.edu-orbit__info h4 {
  margin: 0.15rem 0 0.2rem;
  font-size: 1.04rem;
}

.edu-orbit__info p {
  margin: 0 0 0.25rem;
  font-size: 0.88rem;
  color: var(--text-soft);
}

.edu-orbit__desc {
  display: block;
  font-size: 0.82rem;
  color: var(--muted);
}

.medal-list {
  display: grid;
  gap: 0.9rem;
}

.medal-item {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
}

.medal-item__star {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  margin-top: 2px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--accent) 44%, var(--border));
  background: var(--accent-soft);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1;
  color: var(--accent-strong);
}

.medal-item__body {
  min-width: 0;
}

.medal-item strong {
  display: block;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text);
}

.medal-item__meta {
  display: block;
  margin-top: 0.14rem;
  font-size: 0.76rem;
  color: var(--muted);
}

@keyframes astro-float {
  0%,
  100% {
    transform: translateY(-4px);
  }
  50% {
    transform: translateY(4px);
  }
}

@keyframes thrust-pulse {
  0%,
  100% {
    opacity: 0.55;
    transform: translate(-50%, -50%) scale(0.92);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.12);
  }
}

@media (max-width: 860px) {
  .trail-svg {
    display: none;
  }

  .trail-head {
    justify-content: flex-start;
    padding-left: 0.5rem;
  }

  .trail-mobile-rail {
    display: block;
    position: absolute;
    top: 3.5rem;
    bottom: 2rem;
    left: 24px;
    width: 0;
    border-left: 1.5px dashed rgba(99, 102, 241, 0.45);
  }

  .astro-traveler {
    left: 24px !important;
    width: 50px;
    height: 50px;
    transform: translate(-50%, -50%);
  }

  .trail-rows {
    gap: 1.45rem;
  }

  .trail-row {
    grid-template-columns: 1fr;
    padding-left: 3.9rem;
  }

  .trail-row--left .stop-card,
  .trail-row--right .stop-card {
    grid-column: 1;
  }

  .stop-card {
    padding: 1.1rem 1.15rem;
    overflow-wrap: break-word;
  }

  .station-col {
    display: none;
  }

  .stop-card__mobile-org {
    display: inline-flex;
  }

  .accreditation {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .stop-card h3 {
    font-size: 1.06rem;
  }

  .edu-orbit {
    align-items: flex-start;
    gap: 0.9rem;
  }

  .edu-orbit__orb {
    width: 64px;
    height: 64px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .astro-traveler__bob,
  .astro-traveler__thrust {
    animation: none;
  }
}
</style>
