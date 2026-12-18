<script setup>
import { Database, Layers, Wrench } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { profile } from '../data/profile'

const groupIcons = { layers: Layers, database: Database, wrench: Wrench }
</script>

<template>
  <section id="skills" class="section skills">
    <div class="container">
      <SectionHeading
        eyebrow="Keahlian"
        title="Teknologi yang saya gunakan sehari-hari"
        description="Kombinasi tools dan keterampilan yang saya pakai untuk membangun produk digital dari awal hingga online."
      />

      <div class="skills__grid">
        <article
          v-for="(group, index) in profile.skillGroups"
          :key="group.title"
          class="skill-card card"
          v-reveal="index * 90"
        >
          <div class="skill-card__head">
            <span class="skill-card__icon">
              <component :is="groupIcons[group.icon] || Layers" :size="21" aria-hidden="true" />
            </span>
            <h3>{{ group.title }}</h3>
          </div>
          <ul class="skill-card__list">
            <li v-for="item in group.items" :key="item" class="chip">
              <span class="skill-dot" aria-hidden="true"></span>
              {{ item }}
            </li>
          </ul>
        </article>
      </div>

      <div class="skills__soft" v-reveal="120">
        <h3 class="skills__soft-title">Soft Skills</h3>
        <ul class="skills__soft-list">
          <li v-for="skill in profile.softSkills" :key="skill" class="soft-chip">{{ skill }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
}

.skill-card {
  padding: 1.55rem 1.45rem;
  border-radius: var(--radius-md);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  box-shadow: var(--shadow-md);
}

.skill-card__head {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1.15rem;
}

.skill-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.skill-card h3 {
  margin: 0;
  font-size: 1.08rem;
}

.skill-card__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-card__list .chip {
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    background-color 0.2s ease;
}

.skill-card__list .chip:hover {
  border-color: var(--accent);
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.skill-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.85;
}

.skills__soft {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem 1.5rem;
  margin-top: 1.75rem;
  padding: 1.25rem 1.4rem;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.skills__soft-title {
  margin: 0;
  font-size: 0.95rem;
  white-space: nowrap;
}

.skills__soft-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.soft-chip {
  padding: 0.36rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-soft);
}

@media (max-width: 960px) {
  .skills__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .skills__grid {
    grid-template-columns: 1fr;
  }
}
</style>
