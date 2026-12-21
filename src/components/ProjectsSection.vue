<script setup>
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Lock, Sparkles } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import BrandIcon from './BrandIcon.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const { triggerShockwave, triggerWarp, setNebulaTint } = useCosmos()

const ACCENT_HEX = {
  indigo: '#6366f1',
  emerald: '#10b981',
  amber: '#f59e0b',
  sky: '#0ea5e9',
  violet: '#8b5cf6',
}

const GROUP_FILTERS = [
  { id: 'featured', label: 'Featured' },
  { id: 'Internship', label: 'Internship' },
  { id: 'AI & Data', label: 'AI & Data' },
  { id: 'Web & UI', label: 'Web & UI' },
  { id: 'all', label: 'All' },
]

const spotlightRef = ref(null)
const activeFilter = ref('featured')

const allProjects = computed(() =>
  (profile.projects || []).map((p, i) => ({
    ...p,
    index: i,
    hex: ACCENT_HEX[p.accent] || '#6366f1',
    groups: Array.isArray(p.groups) ? p.groups : [],
    slug: p.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
  })),
)

function filterList(filterId) {
  if (filterId === 'all') return allProjects.value
  if (filterId === 'featured') return allProjects.value.filter((p) => p.featured)
  return allProjects.value.filter((p) => p.groups.includes(filterId))
}

const filterTabs = computed(() =>
  GROUP_FILTERS.map((f) => ({
    ...f,
    count: filterList(f.id).length,
  })),
)

const projects = computed(() => filterList(activeFilter.value))
const showArcSelector = computed(() => projects.value.length > 0 && projects.value.length <= 5)

const activeIndex = ref(0)
const activeProject = computed(() => projects.value[activeIndex.value] || projects.value[0])

function setCategoryFilter(filterId) {
  activeFilter.value = filterId
  activeIndex.value = 0
}

function openFromGrid(proj, e) {
  const idxInActive = projects.value.findIndex((p) => p.title === proj.title)
  if (idxInActive !== -1) {
    activeIndex.value = idxInActive
  } else {
    activeFilter.value = 'all'
    activeIndex.value = proj.index
  }
  setNebulaTint(proj.hex)
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, proj.hex)
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  spotlightRef.value?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
}

function arcDropPx(idx, total) {
  if (total <= 2) return 0
  const u = (idx / (total - 1)) * 2 - 1
  return Math.round(u * u * 26)
}

const githubUrl = computed(
  () => profile.socials.find((social) => social.icon === 'github')?.url,
)

function selectPlanet(idx, e) {
  const total = projects.value.length
  if (!total) return
  activeIndex.value = ((idx % total) + total) % total
  const proj = projects.value[activeIndex.value]
  if (proj) setNebulaTint(proj.hex)
  if (e?.clientX) {
    triggerShockwave(e.clientX, e.clientY, proj?.hex)
  }
}

function stepPlanet(delta, e) {
  selectPlanet(activeIndex.value + delta, e)
}

function onSectionKey(e) {
  if (e.key === 'ArrowRight') stepPlanet(1)
  else if (e.key === 'ArrowLeft') stepPlanet(-1)
}
</script>

<template>
  <section
    id="projects"
    class="section projects"
    tabindex="-1"
    @keydown="onSectionKey"
    @mouseleave="setNebulaTint('')"
  >
    <div class="container">
      <div class="projects__header">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Projects."
          description="Browse featured internship and thesis work above, or scan the full project index below."
        />

        <div class="projects__controls">
          <div class="filter-tabs" role="tablist" aria-label="Filter projects by category">
            <button
              v-for="tab in filterTabs"
              :key="tab.id"
              type="button"
              role="tab"
              class="filter-tab"
              :class="{ 'filter-tab--active': activeFilter === tab.id }"
              :aria-selected="activeFilter === tab.id"
              @click="setCategoryFilter(tab.id)"
            >
              <span>{{ tab.label }}</span>
              <span class="filter-tab__count">{{ tab.count }}</span>
            </button>
          </div>

          <div class="planet-pager" aria-label="Switch project">
            <button
              type="button"
              class="planet-pager__btn"
              aria-label="Previous project"
              @click="stepPlanet(-1, $event)"
            >
              <ArrowLeft :size="16" aria-hidden="true" />
            </button>
            <span class="planet-pager__readout">
              {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}
            </span>
            <button
              type="button"
              class="planet-pager__btn"
              aria-label="Next project"
              @click="stepPlanet(1, $event)"
            >
              <ArrowRight :size="16" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <!-- Spacious Orbital Selector Arc (only shown for focused sets <= 5 items) -->
      <div v-if="showArcSelector" class="galaxy-selector" v-reveal="60">
        <svg
          class="galaxy-selector__arc"
          viewBox="0 0 1000 90"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 40 65 Q 500 -10 960 65"
            class="galaxy-selector__path"
            vector-effect="non-scaling-stroke"
          />
        </svg>

        <div class="galaxy-nodes" role="tablist" aria-label="Filtered project list">
          <button
            v-for="(proj, idx) in projects"
            :key="proj.title"
            type="button"
            role="tab"
            class="galaxy-node"
            :class="{ 'galaxy-node--active': activeIndex === idx }"
            :style="{
              '--p-color': proj.hex,
              '--arc-drop': `${arcDropPx(idx, projects.length)}px`,
            }"
            :aria-selected="activeIndex === idx"
            @click="selectPlanet(idx, $event)"
          >
            <span class="galaxy-node__sphere">
              <span v-if="idx % 2 === 1" class="galaxy-node__ring" aria-hidden="true"></span>
              <span class="galaxy-node__reticle" aria-hidden="true"></span>
            </span>
            <span class="galaxy-node__meta">
              <small>{{ String(idx + 1).padStart(2, '0') }} · {{ proj.year }}</small>
              <strong>{{ proj.title }}</strong>
            </span>
          </button>
        </div>
      </div>

      <!-- Holographic Planetarium Spotlight -->
      <div
        v-if="activeProject"
        ref="spotlightRef"
        class="planetarium"
        :style="{ '--p-color': activeProject.hex }"
        v-reveal="100"
      >
        <div class="planetarium__stage" aria-hidden="true">
          <div class="holo-aura"></div>
          <div class="holo-reticle">
            <span></span>
            <span></span>
          </div>

          <div class="holo-orbit holo-orbit--one"></div>
          <div class="holo-orbit holo-orbit--two"></div>

          <div class="holo-planet">
            <span class="holo-planet__bands"></span>
            <span class="holo-planet__terminator"></span>
            <span class="holo-planet__ring"></span>
            <span class="holo-planet__code">{{ activeProject.slug }}</span>
          </div>

          <!-- Orbiting Tech Stack Moons -->
          <div class="moon-ring">
            <span
              v-for="(tag, mIdx) in activeProject.tags"
              :key="tag"
              class="tech-moon"
              :style="{
                '--angle': `${(mIdx / activeProject.tags.length) * 360}deg`,
              }"
            >
              <span class="tech-moon__dot"></span>
              {{ tag }}
            </span>
          </div>
        </div>

        <div class="planetarium__info">
          <div class="planetarium__eyebrow">
            <Compass :size="14" aria-hidden="true" />
            <span>{{ String(activeIndex + 1).padStart(2, '0') }} · {{ activeProject.category }} · {{ activeProject.year }}</span>
            <span v-if="activeProject.featured" class="eyebrow-badge">Featured</span>
          </div>

          <h3>{{ activeProject.title }}</h3>
          <p class="planetarium__desc">{{ activeProject.description }}</p>

          <ul v-if="activeProject.highlights?.length" class="planetarium__highlights">
            <li v-for="item in activeProject.highlights" :key="item">
              <Sparkles :size="14" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>

          <div class="planetarium__actions">
            <a
              v-if="activeProject.demo"
              :href="activeProject.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary"
              @click="triggerWarp(550)"
            >
              Live Demo
              <ArrowUpRight :size="17" aria-hidden="true" />
            </a>
            <a
              v-if="activeProject.repo"
              :href="activeProject.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--ghost"
            >
              <BrandIcon name="github" :size="17" />
              View Code
            </a>
            <span
              v-if="!activeProject.demo && !activeProject.repo && activeProject.scope"
              class="planetarium__scope"
              :class="{ 'planetarium__scope--nda': activeProject.access === 'nda' }"
            >
              <Lock v-if="activeProject.access === 'nda'" :size="13" aria-hidden="true" />
              <span>{{ activeProject.scope }}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Scannable Full Project Index Grid -->
      <div class="project-index" v-reveal="80">
        <div class="project-index__head">
          <h4>All Projects ({{ allProjects.length }})</h4>
          <span>Select any project to inspect details above</span>
        </div>

        <div class="project-index__grid" role="list" aria-label="Full project index">
          <button
            v-for="proj in allProjects"
            :key="proj.title"
            type="button"
            role="listitem"
            class="index-card"
            :class="{ 'index-card--active': activeProject?.title === proj.title }"
            :style="{ '--p-color': proj.hex }"
            @click="openFromGrid(proj, $event)"
          >
            <div class="index-card__top">
              <span class="index-card__id">
                <span class="index-card__dot" aria-hidden="true"></span>
                {{ String(proj.index + 1).padStart(2, '0') }} · {{ proj.year }}
              </span>
              <span class="index-card__badges">
                <span v-if="proj.featured" class="mini-badge mini-badge--featured">Featured</span>
                <span v-if="proj.access === 'nda'" class="mini-badge">
                  <Lock :size="10" aria-hidden="true" />
                  NDA
                </span>
              </span>
            </div>

            <strong>{{ proj.title }}</strong>
            <small class="index-card__cat">{{ proj.category }}</small>

            <div class="index-card__tags">
              <span v-for="tag in proj.tags.slice(0, 3)" :key="tag">{{ tag }}</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Borderless GitHub Horizon Bar -->
      <div class="projects__footer" v-reveal>
        <span>More projects, experiments &amp; repositories</span>
        <a
          v-if="githubUrl"
          :href="githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="projects__gh-link"
        >
          <BrandIcon name="github" :size="16" />
          <span>Explore GitHub</span>
          <ArrowUpRight :size="15" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  outline: none;
}

.projects__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: clamp(1.75rem, 4vw, 2.75rem);
}

.projects__header :deep(.section-heading) {
  margin-bottom: 0;
}

.projects__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.4rem;
}

.filter-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.65rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 0.15rem;
}

.filter-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.35rem;
  border: 0;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--muted);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.filter-tab:hover,
.filter-tab--active {
  color: var(--text);
}

.filter-tab--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.2rem;
  height: 2px;
  border-radius: 99px;
  background: var(--gradient);
}

.filter-tab__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--surface-2);
  font-size: 0.66rem;
  color: var(--text-soft);
}

.filter-tab--active .filter-tab__count {
  background: var(--accent-soft);
  color: var(--accent-strong);
}

.planet-pager {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
}

.planet-pager__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 75%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: var(--text);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.planet-pager__btn:hover {
  transform: scale(1.08);
  border-color: var(--accent);
}

.planet-pager__readout {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--muted);
}

/* ---------- Orbital Planet Selector Arc ---------- */
.galaxy-selector {
  position: relative;
  margin-bottom: clamp(2rem, 4vw, 3rem);
  padding-top: 0.5rem;
}

.galaxy-selector__arc {
  position: absolute;
  top: 6px;
  left: 0;
  width: 100%;
  height: 76px;
  pointer-events: none;
}

.galaxy-selector__path {
  stroke: var(--border-strong);
  stroke-width: 1.3;
  stroke-dasharray: 5 7;
  opacity: 0.65;
}

.galaxy-nodes {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(106px, 1fr));
  gap: 0.65rem;
}

.galaxy-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  margin-top: var(--arc-drop, 0px);
  padding: 0.25rem;
  border: 0;
  background: transparent;
  text-align: center;
  cursor: pointer;
}

.galaxy-node__sphere {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 26% 24%,
      color-mix(in srgb, var(--p-color) 40%, #ffffff) 0%,
      var(--p-color) 46%,
      #060913 96%
    );
  box-shadow:
    inset -8px -10px 18px rgba(0, 0, 0, 0.72),
    inset 3px 3px 8px rgba(255, 255, 255, 0.25),
    0 10px 24px -10px var(--p-color);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

.galaxy-node:hover .galaxy-node__sphere,
.galaxy-node--active .galaxy-node__sphere {
  transform: scale(1.22);
  box-shadow:
    0 0 0 5px color-mix(in srgb, var(--p-color) 20%, transparent),
    0 14px 32px -8px var(--p-color);
}

.galaxy-node__ring {
  position: absolute;
  inset: -6px -12px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--p-color) 65%, white);
  transform: rotate(-18deg) scaleY(0.32);
  pointer-events: none;
}

.galaxy-node__reticle {
  position: absolute;
  inset: -11px;
  border-radius: 50%;
  border: 1.5px dashed var(--p-color);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.galaxy-node--active .galaxy-node__reticle {
  opacity: 0.9;
  animation: reticle-spin 12s linear infinite;
}

.galaxy-node__meta {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.galaxy-node__meta small {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--muted);
}

.galaxy-node__meta strong {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text-soft);
  transition: color 0.2s ease;
}

.galaxy-node--active .galaxy-node__meta strong {
  color: var(--text);
}

/* ---------- Holographic Planetarium Viewport ---------- */
.planetarium {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
  padding: clamp(1rem, 3vw, 2rem) 0;
}

.planetarium__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 360px;
}

.holo-aura {
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--p-color) 28%, transparent) 0%,
    transparent 70%
  );
  filter: blur(24px);
  transition: background 0.4s ease;
}

.holo-reticle {
  position: absolute;
  width: 310px;
  height: 310px;
  pointer-events: none;
}

.holo-reticle span {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--p-color) 36%, transparent);
}

.holo-reticle span:last-child {
  inset: 24px;
  border-style: solid;
  border-color: color-mix(in srgb, var(--p-color) 22%, transparent);
  animation: reticle-spin 30s linear infinite reverse;
}

.holo-orbit {
  position: absolute;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--p-color) 32%, transparent);
  pointer-events: none;
}

.holo-orbit--one {
  width: 265px;
  height: 92px;
  transform: rotate(-16deg);
}

.holo-orbit--two {
  width: 300px;
  height: 112px;
  border-style: dashed;
  opacity: 0.6;
  transform: rotate(14deg);
}

.holo-planet {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 162px;
  height: 162px;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 26% 24%,
      color-mix(in srgb, var(--p-color) 35%, #ffffff) 0%,
      var(--p-color) 48%,
      #040711 94%
    );
  box-shadow:
    0 24px 60px -14px color-mix(in srgb, var(--p-color) 75%, transparent),
    inset -26px -22px 42px rgba(2, 6, 23, 0.85),
    inset 4px 4px 14px rgba(255, 255, 255, 0.24);
  transition:
    background 0.4s ease,
    box-shadow 0.4s ease;
  animation: planet-bob 4.5s ease-in-out infinite;
}

.holo-planet__bands {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  opacity: 0.35;
  background: repeating-linear-gradient(
    -14deg,
    transparent 0px,
    transparent 11px,
    rgba(255, 255, 255, 0.16) 14px,
    rgba(2, 6, 23, 0.22) 21px
  );
  mask-image: radial-gradient(circle, #000 66%, transparent 72%);
  -webkit-mask-image: radial-gradient(circle, #000 66%, transparent 72%);
}

.holo-planet__terminator {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(
    circle at 78% 72%,
    rgba(2, 6, 23, 0.72) 15%,
    transparent 62%
  );
  pointer-events: none;
}

.holo-planet__ring {
  position: absolute;
  inset: -16px -44px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--p-color) 65%, white);
  opacity: 0.72;
  transform: rotate(-16deg) scaleY(0.28);
}

.holo-planet__code {
  position: relative;
  z-index: 1;
  padding: 0.24rem 0.62rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: #fff;
}

.moon-ring {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  animation: reticle-spin 36s linear infinite;
}

.tech-moon {
  position: absolute;
  top: 50%;
  left: 50%;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.24rem 0.62rem;
  border: 1px solid color-mix(in srgb, var(--p-color) 42%, var(--border));
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(8px);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text);
  transform: translate(-50%, -50%) rotate(var(--angle)) translate(146px) rotate(calc(-1 * var(--angle)));
  animation: counter-spin 36s linear infinite;
}

.tech-moon__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--p-color);
}

/* ---------- Telemetry Info ---------- */
.planetarium__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.65rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--p-color);
}

.eyebrow-badge {
  padding: 0.16rem 0.52rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-size: 0.65rem;
  letter-spacing: 0.06em;
}

.planetarium__info h3 {
  margin-bottom: 0.6rem;
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  font-weight: 800;
}

.planetarium__desc {
  font-size: 1.02rem;
  color: var(--text-soft);
}

.planetarium__highlights {
  display: grid;
  gap: 0.55rem;
  margin: 1.25rem 0 1.65rem;
}

.planetarium__highlights li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.92rem;
  color: var(--text);
}

.planetarium__highlights svg {
  flex-shrink: 0;
  margin-top: 0.25rem;
  color: var(--p-color);
}

.planetarium__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
}

.planetarium__scope {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.44rem 0.92rem;
  border: 1px solid var(--border);
  border-color: color-mix(in srgb, var(--p-color) 42%, var(--border));
  border-radius: 999px;
  background: var(--surface-2);
  background: color-mix(in srgb, var(--p-color) 10%, var(--surface));
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text);
}

.planetarium__scope--nda svg {
  flex-shrink: 0;
  color: var(--p-color);
}

/* ---------- Scannable Project Index Grid ---------- */
.project-index {
  margin-top: clamp(2.25rem, 4vw, 3.25rem);
  padding-top: 1.65rem;
  border-top: 1px solid var(--border);
}

.project-index__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-bottom: 1.15rem;
}

.project-index__head h4 {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.project-index__head span {
  font-size: 0.82rem;
  color: var(--muted);
}

.project-index__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.index-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.32rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.22s ease,
    transform 0.22s ease,
    box-shadow 0.22s ease;
}

.index-card:hover {
  transform: translateY(-2px);
  border-color: var(--p-color);
  box-shadow: var(--shadow-sm);
}

.index-card--active {
  border-color: var(--p-color);
  box-shadow:
    0 0 0 1px var(--p-color),
    0 12px 24px -16px var(--p-color);
}

.index-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 0.5rem;
}

.index-card__id {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--muted);
}

.index-card__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--p-color);
}

.index-card__badges {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.mini-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  padding: 0.14rem 0.48rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-2);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-soft);
}

.mini-badge--featured {
  border-color: color-mix(in srgb, var(--p-color) 40%, var(--border));
  background: color-mix(in srgb, var(--p-color) 12%, var(--surface));
  color: var(--text);
}

.index-card strong {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text);
}

.index-card__cat {
  font-size: 0.8rem;
  color: var(--muted);
}

.index-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.35rem;
}

.index-card__tags span {
  padding: 0.16rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-2);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 500;
  color: var(--text-soft);
}

/* ---------- Footer Bar ---------- */
.projects__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 2rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--border);
  font-size: 0.9rem;
  color: var(--muted);
}

.projects__gh-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 700;
  color: var(--accent-strong);
  transition: transform 0.2s ease;
}

.projects__gh-link:hover {
  transform: translateX(3px);
}

@keyframes reticle-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes counter-spin {
  from {
    transform: translate(-50%, -50%) rotate(var(--angle)) translate(146px) rotate(calc(-1 * var(--angle))) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(var(--angle)) translate(146px) rotate(calc(-1 * var(--angle))) rotate(-360deg);
  }
}

@keyframes planet-bob {
  0%,
  100% {
    transform: translateY(-6px);
  }
  50% {
    transform: translateY(6px);
  }
}

@media (max-width: 920px) {
  .planetarium {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .galaxy-nodes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem 0.75rem;
  }

  .galaxy-selector__arc {
    display: none;
  }

  .galaxy-node {
    margin-top: 0;
  }
}

@media (max-width: 640px) {
  .projects__controls {
    width: 100%;
    justify-content: space-between;
  }

  .filter-tabs {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    gap: 0.35rem 0.75rem;
    padding-bottom: 0.3rem;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .filter-tabs::-webkit-scrollbar {
    display: none;
  }

  .filter-tab--active::after {
    bottom: -0.32rem;
  }

  .project-index__grid {
    grid-template-columns: 1fr;
  }

  .galaxy-nodes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .planetarium__stage {
    height: 290px;
    overflow: hidden;
  }

  .holo-aura {
    width: 220px;
    height: 220px;
  }

  .holo-reticle {
    width: 236px;
    height: 236px;
  }

  .holo-orbit--one {
    width: 204px;
    height: 74px;
  }

  .holo-orbit--two {
    width: 232px;
    height: 88px;
  }

  .holo-planet {
    width: 112px;
    height: 112px;
  }

  .holo-planet__ring {
    inset: -12px -30px;
  }

  .tech-moon {
    font-size: 0.62rem;
    padding: 0.2rem 0.48rem;
    transform: translate(-50%, -50%) rotate(var(--angle)) translate(102px) rotate(calc(-1 * var(--angle)));
  }

  .planetarium__scope {
    border-radius: 16px;
    line-height: 1.45;
  }

  @keyframes counter-spin {
    from {
      transform: translate(-50%, -50%) rotate(var(--angle)) translate(102px) rotate(calc(-1 * var(--angle))) rotate(0deg);
    }
    to {
      transform: translate(-50%, -50%) rotate(var(--angle)) translate(102px) rotate(calc(-1 * var(--angle))) rotate(-360deg);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .galaxy-node--active .galaxy-node__reticle,
  .holo-reticle span:last-child,
  .holo-planet,
  .moon-ring,
  .tech-moon {
    animation: none;
  }
}
</style>
