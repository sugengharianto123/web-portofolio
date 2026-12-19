<script setup>
import { computed, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import CategoryTabs from './skills/CategoryTabs.vue'
import OrbitStage from './skills/OrbitStage.vue'
import SkillDetailPanel from './skills/SkillDetailPanel.vue'
import SoftSkillsMarquee from './skills/SoftSkillsMarquee.vue'
import { useCosmos } from '../composables/useCosmos'
import { RING_CATEGORIES, SKILLS, SOFT_SKILLS } from './skills/skillsData'

const { setNebulaTint, triggerShockwave } = useCosmos()

const orbitStageRef = ref(null)
const activeCategory = ref('all')
const activeSkillId = ref(SKILLS.find((s) => s.id === 'laravel')?.id || SKILLS[0].id)
const hoverPaused = ref(false)
const osReducedMotion =
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
const userPaused = ref(osReducedMotion)

const categories = computed(() => {
  const counts = new Map()
  for (const s of SKILLS) {
    counts.set(s.category, (counts.get(s.category) || 0) + 1)
  }
  return [
    { id: 'all', label: 'All Stack', count: SKILLS.length, accent: null },
    ...RING_CATEGORIES.map((r) => ({
      id: r.title,
      label: r.title,
      count: counts.get(r.title) || 0,
      accent: r.accent,
    })),
  ]
})

const categorySkills = computed(() => {
  if (activeCategory.value === 'all') return SKILLS
  return SKILLS.filter((s) => s.category === activeCategory.value)
})

const activeSkill = computed(
  () => SKILLS.find((s) => s.id === activeSkillId.value) || SKILLS[0],
)

watch(activeCategory, (cat) => {
  if (cat === 'all') return
  const current = SKILLS.find((s) => s.id === activeSkillId.value)
  if (!current || current.category !== cat) {
    const first = categorySkills.value[0]
    if (first) activeSkillId.value = first.id
  }
})

function selectSkill(id, e, shock = true) {
  const target = SKILLS.find((s) => s.id === id)
  if (!target) return
  activeSkillId.value = target.id
  setNebulaTint(target.brandColor)

  if (!shock) return
  if (e?.clientX) {
    triggerShockwave(e.clientX, e.clientY, target.brandColor)
  } else {
    orbitStageRef.value?.shockNode(target.id, target.brandColor)
  }
}

function stepSkill(delta, e) {
  const list = categorySkills.value
  if (!list.length) return
  const idx = list.findIndex((s) => s.id === activeSkillId.value)
  const next = list[(((idx === -1 ? 0 : idx) + delta) % list.length + list.length) % list.length]
  if (next) selectSkill(next.id, e)
}

function selectCategory(catId) {
  activeCategory.value = catId
  const ring = RING_CATEGORIES.find((r) => r.title === catId)
  setNebulaTint(ring?.accent || '')
}

function togglePause() {
  userPaused.value = !userPaused.value
}

function handleSpinBoost(e) {
  userPaused.value = false
  orbitStageRef.value?.spinBoost(e)
}

function onSectionKeydown(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    stepSkill(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    stepSkill(-1)
  } else if (e.key === 'Escape') {
    hoverPaused.value = false
    if (activeCategory.value !== 'all') {
      activeCategory.value = 'all'
    } else {
      userPaused.value = !userPaused.value
    }
  }
}
</script>

<template>
  <section
    id="skills"
    class="section skills"
    tabindex="-1"
    @keydown="onSectionKeydown"
    @mouseleave="setNebulaTint('')"
  >
    <div class="container skills__container">
      <!-- Baseline-aligned Header + Category Tabs -->
      <div class="skills__header">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills."
          description="Explore my tech stack across apps, infrastructure, and data — select any technology to view project usage."
        />

        <CategoryTabs
          :categories="categories"
          :active-category="activeCategory"
          @select="selectCategory"
        />
      </div>

      <!-- Wide 3-Ring Orbit Stage -->
      <OrbitStage
        ref="orbitStageRef"
        :skills="SKILLS"
        :active-category="activeCategory"
        :active-skill-id="activeSkillId"
        :user-paused="userPaused"
        @select-skill="selectSkill"
        @preview-skill="(id) => selectSkill(id, null, false)"
        @hover-paused="(val) => (hoverPaused = val)"
      />

      <!-- Docked Detail Inspector + Grouped Category Index -->
      <SkillDetailPanel
        :skill="activeSkill"
        :is-paused="hoverPaused"
        :user-paused="userPaused"
        @prev="stepSkill(-1, $event)"
        @next="stepSkill(1, $event)"
        @toggle-pause="togglePause"
        @spin-boost="handleSpinBoost"
        @select-skill="(id) => selectSkill(id)"
      />

      <!-- Accessible Infinite Soft Skills Marquee -->
      <SoftSkillsMarquee :items="SOFT_SKILLS" />
    </div>
  </section>
</template>

<style scoped>
.skills {
  position: relative;
  overflow-x: clip;
}

.skills__container {
  position: relative;
  z-index: 1;
}

.skills__header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 16px;
}

.skills__header :deep(.section-heading) {
  margin-bottom: 0;
}

@media (max-width: 960px) {
  .skills__header {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
