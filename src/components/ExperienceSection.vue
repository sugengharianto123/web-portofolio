<script setup>
import { Award, Briefcase, Calendar, GraduationCap } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { profile } from '../data/profile'
</script>

<template>
  <section id="experience" class="section experience">
    <div class="container">
      <SectionHeading
        eyebrow="Perjalanan"
        title="Pengalaman kerja & pendidikan"
        description="Rekam jejak profesional dan latar belakang pendidikan yang membentuk cara saya bekerja."
      />

      <div class="experience__layout">
        <div class="experience__main">
          <h3 class="experience__subtitle">
            <Briefcase :size="18" aria-hidden="true" />
            Pengalaman Kerja
          </h3>

          <ol class="timeline">
            <li
              v-for="(exp, index) in profile.experiences"
              :key="exp.role + exp.period"
              class="timeline__item"
              v-reveal="index * 80"
            >
              <span class="timeline__dot" aria-hidden="true"></span>
              <div class="timeline__card card">
                <div class="timeline__head">
                  <div>
                    <h4>{{ exp.role }}</h4>
                    <p class="timeline__company">
                      {{ exp.company }}
                      <span v-if="exp.location"> · {{ exp.location }}</span>
                    </p>
                  </div>
                  <span class="timeline__period">
                    <Calendar :size="14" aria-hidden="true" />
                    {{ exp.period }}
                  </span>
                </div>

                <p class="timeline__desc">{{ exp.description }}</p>

                <ul class="timeline__list">
                  <li v-for="achievement in exp.achievements" :key="achievement">
                    {{ achievement }}
                  </li>
                </ul>

                <ul class="timeline__tech" aria-label="Teknologi yang digunakan">
                  <li v-for="tech in exp.tech" :key="tech" class="chip">{{ tech }}</li>
                </ul>
              </div>
            </li>
          </ol>
        </div>

        <aside class="experience__side">
          <div class="side-card card" v-reveal="80">
            <h3 class="experience__subtitle">
              <GraduationCap :size="18" aria-hidden="true" />
              Pendidikan
            </h3>
            <div v-for="edu in profile.education" :key="edu.degree" class="edu">
              <span class="side-card__badge">{{ edu.period }}</span>
              <h4>{{ edu.degree }}</h4>
              <p class="edu__school">{{ edu.school }}</p>
              <p v-if="edu.description" class="edu__desc">{{ edu.description }}</p>
              <p v-if="edu.gpa || edu.location" class="edu__meta">
                {{ edu.gpa }}<span v-if="edu.gpa && edu.location"> · </span>{{ edu.location }}
              </p>
            </div>
          </div>

          <div class="side-card card" v-reveal="160">
            <h3 class="experience__subtitle">
              <Award :size="18" aria-hidden="true" />
              Sertifikasi
            </h3>
            <ul class="cert-list">
              <li v-for="cert in profile.certifications" :key="cert.name" class="cert-item">
                <span class="cert-item__dot" aria-hidden="true"></span>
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
.experience__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.85fr);
  align-items: start;
  gap: clamp(1.75rem, 4vw, 3rem);
}

.experience__subtitle {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.3rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.experience__subtitle svg {
  flex-shrink: 0;
  color: var(--accent);
}

.timeline {
  position: relative;
  display: grid;
  gap: 1.15rem;
  padding-left: 1.6rem;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0.6rem;
  bottom: 0.6rem;
  left: 4px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(
    to bottom,
    var(--accent),
    color-mix(in srgb, var(--accent) 30%, transparent) 82%,
    transparent
  );
}

.timeline__item {
  position: relative;
}

.timeline__dot {
  position: absolute;
  top: 1.5rem;
  left: calc(-1.6rem - 0.5px);
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow:
    0 0 0 4px var(--accent-soft),
    0 0 0 1px var(--accent);
}

.timeline__card {
  padding: 1.35rem 1.45rem;
  border-radius: var(--radius-md);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.timeline__card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 36%, var(--border));
  box-shadow: var(--shadow-md);
}

.timeline__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.55rem;
}

.timeline__head h4 {
  margin: 0 0 0.15rem;
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.timeline__company {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--accent-strong);
}

.timeline__period {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.65rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-2);
  font-size: 0.74rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--muted);
}

.timeline__desc {
  margin: 0.5rem 0 0.65rem;
  font-size: 0.92rem;
  color: var(--text-soft);
}

.timeline__list {
  display: grid;
  gap: 0.32rem;
  margin-bottom: 0.9rem;
}

.timeline__list li {
  position: relative;
  padding-left: 0.95rem;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--muted);
}

.timeline__list li::before {
  content: '';
  position: absolute;
  top: 0.58em;
  left: 0.15rem;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.75;
}

.timeline__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.timeline__tech .chip {
  padding: 0.24rem 0.6rem;
  font-size: 0.73rem;
}

/* ---------- Kolom samping ---------- */
.experience__side {
  display: grid;
  gap: 1.15rem;
}

.side-card {
  padding: 1.4rem 1.4rem 1.45rem;
  border-radius: var(--radius-md);
}

.side-card .experience__subtitle {
  margin-bottom: 1.05rem;
}

.side-card__badge {
  display: inline-flex;
  margin-bottom: 0.55rem;
  padding: 0.24rem 0.6rem;
  border-radius: 999px;
  background: var(--accent-soft);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--accent-strong);
}

.edu + .edu {
  margin-top: 1.1rem;
}

.edu h4 {
  margin: 0 0 0.2rem;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
}

.edu__school {
  margin: 0 0 0.35rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-soft);
}

.edu__desc {
  margin: 0 0 0.35rem;
  font-size: 0.85rem;
  color: var(--muted);
}

.edu__meta {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-strong);
}

.cert-list {
  display: grid;
  gap: 0.85rem;
}

.cert-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
}

.cert-item__dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin-top: 0.42rem;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.cert-item strong {
  display: block;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text);
}

.cert-item span {
  display: block;
  margin-top: 0.1rem;
  font-size: 0.78rem;
  color: var(--muted);
}

@media (max-width: 920px) {
  .experience__layout {
    grid-template-columns: 1fr;
  }

  .experience__side {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}

@media (max-width: 680px) {
  .experience__side {
    grid-template-columns: 1fr;
  }

  .timeline {
    padding-left: 1.35rem;
  }

  .timeline__dot {
    left: calc(-1.35rem - 0.5px);
  }

  .timeline__card {
    padding: 1.2rem 1.2rem;
  }
}
</style>
