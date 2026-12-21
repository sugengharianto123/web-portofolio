<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCw } from '@lucide/vue'
import TechLogo from '../TechLogo.vue'
import { RING_CATEGORIES, SKILLS } from './skillsData'

const props = defineProps({
  skill: {
    type: Object,
    required: true,
  },
  isPaused: {
    type: Boolean,
    default: false,
  },
  userPaused: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['prev', 'next', 'toggle-pause', 'spin-boost', 'select-skill'])

const ringMeta = computed(
  () => RING_CATEGORIES.find((r) => r.id === props.skill.ring) || RING_CATEGORIES[0],
)

const groupedIndex = computed(() =>
  RING_CATEGORIES.map((ring) => ({
    id: ring.id,
    title: ring.title,
    accent: ring.accent,
    items: SKILLS.filter((s) => s.ring === ring.id),
  })),
)
</script>

<template>
  <div class="detail-panel" :style="{ '--brand': skill.brandColor }">
    <div class="detail-top">
      <!-- Primary Selected Tech Info -->
      <div class="detail-hero">
        <span class="detail-orb" aria-hidden="true">
          <TechLogo :name="skill.icon" :size="30" />
        </span>

        <div class="detail-body">
          <div class="detail-title-row">
            <h3>{{ skill.name }}</h3>
            <span class="detail-cat" :style="{ '--cat-c': ringMeta.accent }">
              {{ skill.category }}
            </span>
            <span class="detail-ring-tag">{{ ringMeta.shortLabel }}</span>
          </div>

          <p class="detail-desc">{{ skill.description }}</p>
        </div>
      </div>

      <!-- Actions: Prev / Next + Pause / Spin -->
      <div class="detail-controls">
        <div class="ctrl-group" role="group" aria-label="Step through skills">
          <button
            type="button"
            class="ctrl-btn ctrl-btn--icon"
            aria-label="Previous skill"
            title="Previous (Arrow Left)"
            @click="emit('prev', $event)"
          >
            <ChevronLeft :size="16" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="ctrl-btn ctrl-btn--icon"
            aria-label="Next skill"
            title="Next (Arrow Right)"
            @click="emit('next', $event)"
          >
            <ChevronRight :size="16" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          class="ctrl-btn"
          :aria-pressed="userPaused"
          @click="emit('toggle-pause')"
        >
          <Play v-if="userPaused || isPaused" :size="14" aria-hidden="true" />
          <Pause v-else :size="14" aria-hidden="true" />
          <span>{{ userPaused ? 'Resume' : isPaused ? 'Paused' : 'Pause' }}</span>
        </button>

        <button type="button" class="ctrl-btn ctrl-btn--spin" @click="emit('spin-boost', $event)">
          <RotateCw :size="14" aria-hidden="true" />
          <span>Spin</span>
        </button>
      </div>
    </div>

    <!-- Factual Usage Row -->
    <div v-if="skill.usedIn?.length" class="detail-usage">
      <span class="used-in__label">Used in</span>
      <ul class="used-in__list">
        <li v-for="project in skill.usedIn" :key="project" class="used-in__item">
          {{ project }}
        </li>
      </ul>
    </div>

    <!-- Structured 3-Column Index Per Orbit Ring (No Orphan Chips) -->
    <div class="ring-index" role="navigation" aria-label="Skills index grouped by orbit">
      <div
        v-for="group in groupedIndex"
        :key="group.id"
        class="ring-index__col"
        :style="{ '--col-accent': group.accent }"
      >
        <div class="ring-index__head">
          <span class="ring-index__dot" aria-hidden="true"></span>
          <span>{{ group.title }}</span>
          <span class="ring-index__num">{{ group.items.length }}</span>
        </div>

        <ul class="ring-index__grid">
          <li v-for="item in group.items" :key="item.id">
            <button
              type="button"
              class="index-item"
              :class="{ 'index-item--active': skill.id === item.id }"
              :style="{ '--item-c': item.brandColor }"
              @click="emit('select-skill', item.id)"
            >
              <TechLogo :name="item.icon" :size="15" />
              <span>{{ item.name }}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-panel {
  position: relative;
  z-index: 12;
  max-width: 1120px;
  margin: 8px auto 0;
  padding: 20px 24px;
  border-radius: 24px;
  border: 1px solid color-mix(in srgb, var(--brand) 36%, var(--border));
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(14px);
  box-shadow:
    var(--shadow-md),
    0 20px 44px -26px color-mix(in srgb, var(--brand) 48%, transparent);
  transition: border-color 0.3s ease;
}

html[data-theme='dark'] .detail-panel {
  background: color-mix(in srgb, var(--surface) 82%, transparent);
}

.detail-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px 24px;
}

.detail-hero {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex: 1;
  min-width: min(100%, 320px);
}

.detail-orb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 16px;
  background: radial-gradient(
    circle at 30% 24%,
    rgba(255, 255, 255, 0.88),
    color-mix(in srgb, var(--brand) 16%, var(--surface-2)) 78%
  );
  border: 1.5px solid color-mix(in srgb, var(--brand) 48%, var(--border));
  box-shadow: 0 10px 22px -12px color-mix(in srgb, var(--brand) 75%, transparent);
}

html[data-theme='dark'] .detail-orb {
  background: radial-gradient(
    circle at 30% 24%,
    rgba(255, 255, 255, 0.16),
    color-mix(in srgb, var(--brand) 20%, #0f172a) 80%
  );
}

.detail-body {
  min-width: 0;
}

.detail-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
}

.detail-title-row h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
}

.detail-cat {
  padding: 2px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--cat-c) 14%, var(--surface-2));
  border: 1px solid color-mix(in srgb, var(--cat-c) 36%, var(--border));
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text);
}

.detail-ring-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
}

.detail-desc {
  margin: 8px 0 0;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--text-soft);
}

/* ---------- Controls ---------- */
.detail-controls {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ctrl-group {
  display: inline-flex;
  gap: 4px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-soft);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.ctrl-btn--icon {
  width: 36px;
  padding: 0;
}

.ctrl-btn:hover {
  transform: translateY(-1px);
  border-color: var(--brand);
  color: var(--text);
}

.ctrl-btn--spin:hover {
  border-color: var(--accent);
  color: var(--accent-strong);
}

/* ---------- Factual Usage Row ---------- */
.detail-usage {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.used-in__label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

.used-in__list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.used-in__item {
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-soft);
}

/* ---------- 3-Column Categorized Skills Index (No Orphan Chips) ---------- */
.ring-index {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.ring-index__col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--surface-2) 68%, transparent);
  border: 1px solid color-mix(in srgb, var(--col-accent) 20%, var(--border));
}

.ring-index__head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text);
}

.ring-index__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--col-accent);
  flex-shrink: 0;
}

.ring-index__num {
  margin-left: auto;
  font-size: 0.7rem;
  color: var(--muted);
}

.ring-index__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 6px;
}

.index-item {
  width: 100%;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: color-mix(in srgb, var(--surface) 74%, transparent);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-soft);
  text-align: left;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.index-item span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.index-item:hover {
  border-color: color-mix(in srgb, var(--item-c) 55%, var(--border));
  color: var(--text);
}

.index-item--active {
  border-color: var(--item-c);
  background: color-mix(in srgb, var(--item-c) 14%, var(--surface));
  color: var(--text);
}

@media (max-width: 960px) {
  .ring-index {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .detail-panel {
    padding: 16px;
  }

  .detail-controls {
    width: 100%;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .ring-index__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
