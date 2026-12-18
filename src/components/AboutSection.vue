<script setup>
import { ArrowRight, CircleCheck, Code2, Palette, Server } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { profile } from '../data/profile'

const serviceIcons = { code: Code2, palette: Palette, server: Server }
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="about__grid">
        <div class="about__text">
          <SectionHeading
            eyebrow="Tentang Saya"
            title="Mengubah ide menjadi pengalaman web yang nyata."
          />
          <div v-reveal="80">
            <p>{{ profile.bio }}</p>
            <p>{{ profile.bioSecondary }}</p>
            <ul class="about__highlights">
              <li v-for="item in profile.highlights" :key="item">
                <CircleCheck :size="19" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="about__stats" v-reveal="120">
          <div v-for="stat in profile.stats" :key="stat.label" class="stat-card card">
            <strong>{{ stat.value }}</strong>
            <span class="stat-card__label">{{ stat.label }}</span>
          </div>

          <a href="#contact" class="stat-card stat-card--cta">
            <span class="stat-card__icon">
              <ArrowRight :size="20" aria-hidden="true" />
            </span>
            <span class="stat-card__cta-text">
              <strong>Mari berkolaborasi</strong>
              <span class="stat-card__label">Punya proyek? Hubungi saya.</span>
            </span>
          </a>
        </div>
      </div>

      <div class="services">
        <article
          v-for="(service, index) in profile.services"
          :key="service.title"
          class="service-card card"
          v-reveal="index * 90"
        >
          <div class="service-card__top">
            <span class="service-card__icon">
              <component :is="serviceIcons[service.icon] || Code2" :size="22" aria-hidden="true" />
            </span>
            <span class="service-card__num">0{{ index + 1 }}</span>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: start;
  gap: clamp(2rem, 5vw, 4rem);
}

.about__text :deep(.section-heading) {
  margin-bottom: 1.35rem;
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

.about__stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.stat-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.15rem;
  padding: 1.5rem 1.35rem;
  border-radius: var(--radius-md);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  box-shadow: var(--shadow-md);
}

.stat-card strong {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.4vw, 2.6rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.stat-card__label {
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--muted);
}

.stat-card--cta {
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
  color: #fff;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #0891b2 130%);
  border-color: transparent;
  box-shadow: 0 18px 36px -20px rgba(79, 70, 229, 0.75);
}

.stat-card--cta:hover {
  border-color: transparent;
  box-shadow: 0 22px 44px -20px rgba(79, 70, 229, 0.85);
}

.stat-card--cta strong {
  display: block;
  margin-bottom: 0.1rem;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #fff;
  -webkit-text-fill-color: #fff;
  background: none;
}

.stat-card--cta .stat-card__label {
  display: block;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.84);
}

.stat-card__cta-text {
  display: block;
  min-width: 0;
}

.stat-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  transition: transform 0.25s ease;
}

.stat-card--cta:hover .stat-card__icon {
  transform: translateX(3px);
}

/* ---------- Layanan ---------- */
.services {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.service-card {
  display: flex;
  flex-direction: column;
  padding: 1.6rem 1.5rem;
  border-radius: var(--radius-md);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  box-shadow: var(--shadow-md);
}

.service-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.15rem;
}

.service-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.service-card__num {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--muted);
}

.service-card h3 {
  margin-bottom: 0.45rem;
  font-size: 1.12rem;
}

.service-card p {
  margin: 0;
  font-size: 0.93rem;
  color: var(--muted);
}

@media (max-width: 960px) {
  .about__grid {
    grid-template-columns: 1fr;
  }

  .about__stats {
    max-width: 580px;
  }

  .services {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .services {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 440px) {
  .about__stats {
    grid-template-columns: 1fr;
  }
}
</style>
