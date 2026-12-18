<script setup>
import { computed, ref } from 'vue'
import { Award, Calendar, GraduationCap, MapPin, Orbit, Sparkles } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const { triggerShockwave } = useCosmos()

const experiences = computed(() => profile.experiences || [])
const activeIdx = ref(0)
const activeExp = computed(() => experiences.value[activeIdx.value] || experiences.value[0])

function selectMission(idx, e) {
  activeIdx.value = idx
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, '#818cf8')
}
</script>

<template>
  <section id="experience" class="section experience">
    <div class="container">
      <SectionHeading
        eyebrow="Flight Log"
        title="Space-time trajectory."
        description="Navigate mission checkpoints along the orbital flight log and academic coordinates."
      />

      <!-- Horizontal Wormhole Trajectory Selector -->
      <div class="wormhole" v-reveal="60">
        <div class="wormhole__rail" aria-hidden="true">
          <span
            class="wormhole__pulse"
            :style="{
              width:
                experiences.length > 1
                  ? `${(activeIdx / (experiences.length - 1)) * 100}%`
                  : '100%',
            }"
          ></span>
        </div>

        <div class="wormhole__stations" role="tablist" aria-label="Mission checkpoints">
          <button
            v-for="(exp, idx) in experiences"
            :key="exp.role + exp.period"
            type="button"
            role="tab"
            class="station-btn"
            :class="{ 'station-btn--active': activeIdx === idx }"
            :aria-selected="activeIdx === idx"
            @click="selectMission(idx, $event)"
          >
            <span class="station-btn__node">
              <span class="station-btn__ring" aria-hidden="true"></span>
              <span class="station-btn__num">0{{ idx + 1 }}</span>
            </span>
            <span class="station-btn__meta">
              <small>{{ exp.period }}</small>
              <strong>{{ exp.role }}</strong>
              <span>{{ exp.company }}</span>
            </span>
          </button>
        </div>
      </div>

      <!-- Active Mission Hologram Readout + Orbital Education/Certs -->
      <div class="flight-grid" v-reveal="100">
        <div v-if="activeExp" class="mission-log">
          <div class="mission-log__header">
            <div>
              <span class="mission-log__code">
                <Orbit :size="14" aria-hidden="true" />
                LOG // 0{{ activeIdx + 1 }}
              </span>
              <h3>{{ activeExp.role }}</h3>
              <p class="mission-log__org">
                <span>{{ activeExp.company }}</span>
                <span v-if="activeExp.location" class="mission-log__loc">
                  <MapPin :size="13" aria-hidden="true" />
                  {{ activeExp.location }}
                </span>
              </p>
            </div>
            <span class="mission-log__period">
              <Calendar :size="14" aria-hidden="true" />
              {{ activeExp.period }}
            </span>
          </div>

          <p class="mission-log__desc">{{ activeExp.description }}</p>

          <ul class="mission-log__list">
            <li v-for="achievement in activeExp.achievements" :key="achievement">
              <Sparkles :size="14" aria-hidden="true" />
              <span>{{ achievement }}</span>
            </li>
          </ul>

          <ul class="mission-log__tech" aria-label="Technologies used">
            <li v-for="tech in activeExp.tech" :key="tech" class="orbit-chip">{{ tech }}</li>
          </ul>
        </div>

        <!-- Borderless Orbital Accreditation Dock -->
        <aside class="accreditation">
          <div class="accred-block">
            <h3 class="accred-title">
              <GraduationCap :size="17" aria-hidden="true" />
              <span>Origin Coordinates</span>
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
              <span>Stellar Badges</span>
            </h3>
            <ul class="medal-list">
              <li v-for="(cert, cIdx) in profile.certifications" :key="cert.name" class="medal-item">
                <span class="medal-item__star" aria-hidden="true">0{{ cIdx + 1 }}</span>
                <div>
                  <strong>{{ cert.name }}</strong>
                  <span>{{ cert.issuer }} · {{ cert.year }}</span>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------- Wormhole Trajectory Selector ---------- */
.wormhole {
  position: relative;
  margin-bottom: clamp(2rem, 4.5vw, 3.25rem);
  padding-top: 0.4rem;
}

.wormhole__rail {
  position: absolute;
  top: 26px;
  left: 8%;
  right: 8%;
  height: 2px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--border-strong) 55%, transparent);
  pointer-events: none;
}

.wormhole__pulse {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--gradient);
  box-shadow: 0 0 12px var(--accent);
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.wormhole__stations {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.station-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem;
  border: 0;
  background: transparent;
  text-align: center;
  cursor: pointer;
}

.station-btn__node {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid var(--border-strong);
  background: var(--bg);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--muted);
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    box-shadow 0.25s ease;
}

.station-btn__ring {
  position: absolute;
  inset: -7px;
  border-radius: 50%;
  border: 1px dashed var(--accent);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.station-btn:hover .station-btn__node,
.station-btn--active .station-btn__node {
  transform: scale(1.16);
  border-color: var(--accent);
  color: var(--text);
  background: var(--accent-soft);
  box-shadow: 0 0 24px -4px var(--accent);
}

.station-btn--active .station-btn__ring {
  opacity: 0.85;
  animation: spin-orbit 14s linear infinite;
}

.station-btn__meta {
  display: flex;
  flex-direction: column;
  gap: 0.14rem;
}

.station-btn__meta small {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--accent-strong);
}

.station-btn__meta strong {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--text);
}

.station-btn__meta span {
  font-size: 0.8rem;
  color: var(--muted);
}

/* ---------- Flight Log & Accreditation ---------- */
.flight-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.88fr);
  align-items: start;
  gap: clamp(2rem, 4.5vw, 3.5rem);
}

.mission-log {
  padding: clamp(1.3rem, 3vw, 2rem);
  border-left: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--accent) 6%, transparent) 0%,
    transparent 85%
  );
}

.mission-log__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.mission-log__code {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent-strong);
}

.mission-log h3 {
  margin: 0 0 0.25rem;
  font-size: clamp(1.3rem, 2.4vw, 1.6rem);
  font-weight: 800;
}

.mission-log__org {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.9rem;
  margin: 0;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-soft);
}

.mission-log__loc {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 500;
  color: var(--muted);
}

.mission-log__period {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid color-mix(in srgb, var(--accent) 34%, var(--border));
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--accent-strong);
}

.mission-log__desc {
  margin: 0 0 1rem;
  font-size: 0.98rem;
  color: var(--text-soft);
}

.mission-log__list {
  display: grid;
  gap: 0.55rem;
  margin-bottom: 1.35rem;
}

.mission-log__list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.91rem;
  color: var(--text);
}

.mission-log__list svg {
  flex-shrink: 0;
  margin-top: 0.25rem;
  color: var(--accent);
}

.mission-log__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.orbit-chip {
  padding: 0.26rem 0.7rem;
  border: 1px solid color-mix(in srgb, var(--accent) 32%, var(--border));
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 75%, transparent);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-soft);
}

/* ---------- Accreditation Dock ---------- */
.accreditation {
  display: grid;
  gap: 2rem;
}

.accred-title {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.1rem;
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
  gap: 1.1rem;
}

.edu-orbit__orb {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 25%,
    rgba(255, 255, 255, 0.4),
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
  font-size: 1rem;
}

.edu-orbit__info p {
  margin: 0 0 0.2rem;
  font-size: 0.85rem;
  color: var(--text-soft);
}

.edu-orbit__desc {
  display: block;
  font-size: 0.8rem;
  color: var(--muted);
}

.medal-list {
  display: grid;
  gap: 0.95rem;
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
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--border));
  background: var(--accent-soft);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--accent-strong);
}

.medal-item strong {
  display: block;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text);
}

.medal-item span {
  display: block;
  margin-top: 0.1rem;
  font-size: 0.76rem;
  color: var(--muted);
}

@keyframes spin-orbit {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 900px) {
  .flight-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .wormhole__rail {
    display: none;
  }

  .wormhole__stations {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .station-btn {
    flex-direction: row;
    text-align: left;
    gap: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .station-btn--active .station-btn__ring {
    animation: none;
  }
}
</style>
