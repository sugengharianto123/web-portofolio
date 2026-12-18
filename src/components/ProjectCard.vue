<script setup>
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import BrandIcon from './BrandIcon.vue'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
})

const slug = computed(() =>
  props.project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
)
</script>

<template>
  <article class="project-card" v-reveal="(index % 2) * 90">
    <div class="project-card__cover" :class="`accent-${project.accent || 'indigo'}`">
      <span class="project-card__index">0{{ index + 1 }}</span>

      <div class="cover-window" aria-hidden="true">
        <div class="cover-window__bar">
          <span></span>
          <span></span>
          <span></span>
          <i>{{ slug }}.app</i>
        </div>
        <div class="cover-window__body">
          <div class="cover-window__side">
            <b></b>
            <b></b>
            <b></b>
            <b></b>
          </div>
          <div class="cover-window__main">
            <div class="cover-window__heading">
              <b></b>
              <i></i>
            </div>
            <div class="cover-window__tiles">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="cover-window__lines">
              <b></b>
              <b></b>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="project-card__body">
      <div class="project-card__meta">
        <span>{{ project.category }}</span>
        <span class="project-card__year">{{ project.year }}</span>
      </div>

      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>

      <ul class="project-card__tags" aria-label="Teknologi yang digunakan">
        <li v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</li>
      </ul>

      <div class="project-card__links">
        <a
          v-if="project.demo"
          :href="project.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link project-link--primary"
        >
          Lihat Demo
          <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
        <a
          v-if="project.repo"
          :href="project.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link"
        >
          <BrandIcon name="github" :size="16" />
          Lihat Kode
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  box-shadow: var(--shadow-lg);
}

/* ---------- Cover dengan mockup browser ---------- */
.project-card__cover {
  --c1: #6366f1;
  --c2: #8b5cf6;
  position: relative;
  height: 220px;
  overflow: hidden;
  background: linear-gradient(135deg, var(--c1), var(--c2));
}

.project-card__cover.accent-emerald {
  --c1: #10b981;
  --c2: #0d9488;
}

.project-card__cover.accent-amber {
  --c1: #f59e0b;
  --c2: #ea580c;
}

.project-card__cover.accent-sky {
  --c1: #0ea5e9;
  --c2: #2563eb;
}

.project-card__cover::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 82% 12%, rgba(255, 255, 255, 0.3), transparent 46%),
    radial-gradient(circle at 8% 95%, rgba(0, 0, 0, 0.2), transparent 55%);
}

.project-card__cover::after {
  content: '';
  position: absolute;
  top: -44px;
  left: -32px;
  width: 156px;
  height: 156px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 50%;
}

.project-card__index {
  position: absolute;
  top: 1.05rem;
  left: 1.25rem;
  z-index: 2;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.88);
}

.cover-window {
  position: absolute;
  right: 1.25rem;
  bottom: -1px;
  left: 3.4rem;
  z-index: 2;
  overflow: hidden;
  border-radius: 12px 12px 0 0;
  background: #fff;
  box-shadow: 0 -12px 40px -12px rgba(15, 23, 42, 0.4);
  transform: translateY(8px);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-card:hover .cover-window {
  transform: translateY(0);
}

.cover-window__bar {
  display: flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.5rem 0.75rem;
  background: #f1f5f9;
  border-bottom: 1px solid #e2e8f0;
}

.cover-window__bar span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #cbd5e1;
}

.cover-window__bar i {
  margin-left: 0.4rem;
  padding: 0.1rem 0.5rem;
  border-radius: 4px;
  background: #e2e8f0;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-style: normal;
  color: #64748b;
}

.cover-window__body {
  display: flex;
  gap: 0.65rem;
  padding: 0.7rem 0.8rem 0.95rem;
  background: #fff;
}

.cover-window__side {
  display: flex;
  flex-direction: column;
  gap: 0.36rem;
  flex-shrink: 0;
  width: 48px;
}

.cover-window__side b {
  height: 6px;
  border-radius: 99px;
  background: #e2e8f0;
}

.cover-window__side b:first-child {
  width: 80%;
  background: var(--c1);
  opacity: 0.85;
}

.cover-window__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.cover-window__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cover-window__heading b {
  width: 42%;
  height: 8px;
  border-radius: 99px;
  background: #cbd5e1;
}

.cover-window__heading i {
  width: 34px;
  height: 10px;
  border-radius: 99px;
  background: var(--c1);
  opacity: 0.82;
}

.cover-window__tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.4rem;
}

.cover-window__tiles span {
  height: 34px;
  border: 1px solid #eef2f7;
  border-radius: 7px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--c1) 20%, #f1f5f9),
    #f8fafc
  );
}

.cover-window__tiles span:nth-child(2) {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--c2) 24%, #f1f5f9),
    #f8fafc
  );
}

.cover-window__lines {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.cover-window__lines b {
  width: 88%;
  height: 5px;
  border-radius: 99px;
  background: #eef2f7;
}

.cover-window__lines b:last-child {
  width: 62%;
}

/* ---------- Isi kartu ---------- */
.project-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.4rem 1.5rem 1.5rem;
}

.project-card__meta {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.55rem;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.project-card__year {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
  color: var(--muted);
}

.project-card__year::before {
  content: '';
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--border-strong);
}

.project-card h3 {
  margin-bottom: 0.5rem;
  font-size: 1.32rem;
}

.project-card__body > p {
  margin-bottom: 1rem;
  font-size: 0.94rem;
  color: var(--muted);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;
}

.project-card__tags .chip {
  padding: 0.28rem 0.65rem;
  font-size: 0.75rem;
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: auto;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-soft);
  transition:
    color 0.2s ease,
    gap 0.2s ease,
    background-color 0.2s ease;
}

.project-link:hover {
  gap: 0.5rem;
  color: var(--accent-strong);
}

.project-link--primary {
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-strong);
}

.project-link--primary:hover {
  gap: 0.4rem;
  background: var(--accent);
  color: #fff;
}

[data-theme='dark'] .project-link--primary:hover {
  color: #0b1020;
}

@media (max-width: 520px) {
  .project-card__cover {
    height: 200px;
  }

  .cover-window {
    right: 0.9rem;
    left: 2.6rem;
  }

  .project-card__body {
    padding: 1.25rem 1.25rem 1.35rem;
  }
}
</style>
