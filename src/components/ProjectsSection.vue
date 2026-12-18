<script setup>
import { computed } from 'vue'
import SectionHeading from './SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'
import BrandIcon from './BrandIcon.vue'
import { profile } from '../data/profile'

const githubUrl = computed(
  () => profile.socials.find((social) => social.icon === 'github')?.url,
)
</script>

<template>
  <section id="projects" class="section projects">
    <div class="container">
      <SectionHeading
        eyebrow="Portofolio"
        title="Proyek yang pernah saya kerjakan"
        description="Beberapa proyek pilihan yang menunjukkan cara saya merancang, membangun, dan menyelesaikan masalah nyata."
      />

      <div class="projects__grid">
        <ProjectCard
          v-for="(project, index) in profile.projects"
          :key="project.title"
          :project="project"
          :index="index"
        />
      </div>

      <div class="projects__cta" v-reveal>
        <p>Ingin melihat lebih banyak eksperimen dan kontribusi saya?</p>
        <a
          v-if="githubUrl"
          :href="githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--outline btn--sm"
        >
          <BrandIcon name="github" :size="16" />
          Kunjungi GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.projects__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  margin-top: 2rem;
  padding: 1.1rem 1.4rem;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.projects__cta p {
  margin: 0;
  font-size: 0.93rem;
  color: var(--muted);
}

@media (max-width: 820px) {
  .projects__grid {
    grid-template-columns: 1fr;
  }
}
</style>
