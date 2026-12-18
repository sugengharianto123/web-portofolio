<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Download, Globe, Mail, MapPin, Phone } from '@lucide/vue'
import { profile } from '../data/profile'
import { assetUrl } from '../utils/asset'

const websiteUrl = computed(() => {
  const site = profile.website || ''
  if (!site) return ''
  return /^https?:\/\//i.test(site) ? site : `https://${site}`
})

function downloadResume() {
  if (profile.cvFile) {
    const link = document.createElement('a')
    link.href = assetUrl(profile.cvFile)
    link.download = ''
    document.body.appendChild(link)
    link.click()
    link.remove()
    return
  }
  window.print()
}
</script>

<template>
  <main class="resume-page view-enter">
    <div class="resume-toolbar no-print">
      <div class="container resume-toolbar__inner">
        <RouterLink to="/" class="btn btn--ghost btn--sm">
          <ArrowLeft :size="16" aria-hidden="true" />
          Kembali ke Portofolio
        </RouterLink>
        <p class="resume-toolbar__hint">
          {{
            profile.cvFile
              ? 'File PDF siap diunduh.'
              : 'Tips: pilih "Save as PDF" di dialog cetak untuk menyimpan resume.'
          }}
        </p>
        <button type="button" class="btn btn--primary btn--sm" @click="downloadResume">
          <Download :size="16" aria-hidden="true" />
          Unduh PDF
        </button>
      </div>
    </div>

    <div class="resume-stage">
      <article class="resume-sheet" :aria-label="`Resume ${profile.name}`">
        <header class="r-header">
          <div class="r-header__identity">
            <h1 class="r-name">{{ profile.name }}</h1>
            <p class="r-role">{{ profile.role }}</p>
          </div>
          <ul class="r-contact">
            <li>
              <Mail :size="12" aria-hidden="true" />
              <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
            </li>
            <li>
              <Phone :size="12" aria-hidden="true" />
              <a :href="`tel:${profile.phone.replace(/\s+/g, '')}`">{{ profile.phone }}</a>
            </li>
            <li>
              <MapPin :size="12" aria-hidden="true" />
              <span>{{ profile.location }}</span>
            </li>
            <li v-if="profile.website">
              <Globe :size="12" aria-hidden="true" />
              <a :href="websiteUrl" target="_blank" rel="noopener noreferrer">
                {{ profile.website }}
              </a>
            </li>
          </ul>
        </header>

        <section class="r-section">
          <h2 class="r-section__title">Ringkasan Profil</h2>
          <p class="r-summary">{{ profile.bio }}</p>
        </section>

        <section class="r-section">
          <h2 class="r-section__title">Pengalaman Kerja</h2>
          <div
            v-for="exp in profile.experiences"
            :key="exp.role + exp.period"
            class="r-item"
          >
            <div class="r-item__head">
              <div>
                <h3 class="r-item__title">{{ exp.role }}</h3>
                <p class="r-item__sub">
                  {{ exp.company }}<span v-if="exp.location"> · {{ exp.location }}</span>
                </p>
              </div>
              <span class="r-item__period">{{ exp.period }}</span>
            </div>
            <p class="r-item__desc">{{ exp.description }}</p>
            <ul class="r-bullets">
              <li v-for="achievement in exp.achievements.slice(0, 2)" :key="achievement">
                {{ achievement }}
              </li>
            </ul>
            <p v-if="exp.tech?.length" class="r-tech">
              <strong>Teknologi:</strong> {{ exp.tech.join(', ') }}
            </p>
          </div>
        </section>

        <section class="r-section">
          <h2 class="r-section__title">Pendidikan</h2>
          <div v-for="edu in profile.education" :key="edu.degree" class="r-item">
            <div class="r-item__head">
              <div>
                <h3 class="r-item__title">{{ edu.degree }}</h3>
                <p class="r-item__sub">
                  {{ edu.school }}<span v-if="edu.location"> · {{ edu.location }}</span>
                </p>
              </div>
              <span class="r-item__period">{{ edu.period }}</span>
            </div>
            <p class="r-item__desc">
              <span v-if="edu.description">{{ edu.description }}</span>
              <span v-if="edu.gpa && edu.description"> · </span>
              <strong v-if="edu.gpa">{{ edu.gpa }}</strong>
            </p>
          </div>
        </section>

        <section class="r-section">
          <h2 class="r-section__title">Keahlian</h2>
          <div class="r-skills">
            <div v-for="group in profile.skillGroups" :key="group.title" class="r-skill-row">
              <span class="r-skill-label">{{ group.title }}</span>
              <span class="r-skill-value">{{ group.items.join(' · ') }}</span>
            </div>
            <div class="r-skill-row">
              <span class="r-skill-label">Soft Skills</span>
              <span class="r-skill-value">{{ profile.softSkills.join(' · ') }}</span>
            </div>
          </div>
        </section>

        <section class="r-section">
          <h2 class="r-section__title">Proyek Unggulan</h2>
          <div
            v-for="project in profile.projects.slice(0, 3)"
            :key="project.title"
            class="r-project"
          >
            <div class="r-item__head">
              <h3 class="r-item__title">
                {{ project.title }}
                <span class="r-project__cat">- {{ project.category }}</span>
              </h3>
              <span class="r-item__period">{{ project.year }}</span>
            </div>
            <p class="r-project__desc">
              {{ project.description }}
              <span class="r-tech">
                <strong>Teknologi:</strong> {{ project.tags.join(', ') }}
              </span>
            </p>
          </div>
        </section>

        <div class="r-two-col">
          <section class="r-section">
            <h2 class="r-section__title">Sertifikasi</h2>
            <ul class="r-list">
              <li v-for="cert in profile.certifications" :key="cert.name">
                <strong>{{ cert.name }}</strong><br />
                <span>{{ cert.issuer }} · {{ cert.year }}</span>
              </li>
            </ul>
          </section>

          <section class="r-section">
            <h2 class="r-section__title">Bahasa</h2>
            <ul class="r-list">
              <li v-for="lang in profile.languages" :key="lang.name">
                <strong>{{ lang.name }}</strong><br />
                <span>{{ lang.level }}</span>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  </main>
</template>

<style scoped>
.resume-page {
  padding-bottom: 1rem;
}

.resume-toolbar {
  padding-top: 1.1rem;
}

.resume-toolbar__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
}

.resume-toolbar__hint {
  flex: 1 1 260px;
  margin: 0;
  text-align: center;
  font-size: 0.84rem;
  color: var(--muted);
}

.resume-stage {
  display: flex;
  justify-content: center;
  padding: 1.5rem 1rem 3.5rem;
}

/* ---------- Kertas A4 ---------- */
.resume-sheet {
  width: min(100%, 210mm);
  min-height: 297mm;
  padding: 15mm 16mm 14mm;
  border-radius: 6px;
  background: #ffffff;
  color: #1f2937;
  font-family: var(--font-sans);
  font-size: 10.2pt;
  line-height: 1.5;
  box-shadow:
    0 40px 90px -40px rgba(15, 23, 42, 0.5),
    0 0 0 1px rgba(15, 23, 42, 0.08);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.r-header {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10mm;
  margin-bottom: 5.5mm;
  padding-bottom: 5mm;
  border-bottom: 2px solid #111827;
}

.r-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 36mm;
  height: 2px;
  background: #4f46e5;
}

.r-name {
  margin: 0 0 1mm;
  font-family: var(--font-display);
  font-size: 26pt;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.r-role {
  margin: 0;
  font-family: var(--font-display);
  font-size: 11.5pt;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #4f46e5;
}

.r-contact {
  display: flex;
  flex-direction: column;
  gap: 1.2mm;
  font-size: 8.6pt;
  color: #475569;
}

.r-contact li {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1.5mm;
}

.r-contact svg {
  flex-shrink: 0;
  color: #4f46e5;
}

.r-contact a {
  color: inherit;
}

/* ---------- Section ---------- */
.r-section {
  margin-bottom: 5mm;
}

.r-section:last-child {
  margin-bottom: 0;
}

.r-section__title {
  display: flex;
  align-items: center;
  gap: 2mm;
  margin: 0 0 2.6mm;
  padding-bottom: 1.2mm;
  border-bottom: 1px solid #e5e7eb;
  font-family: var(--font-display);
  font-size: 9.2pt;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #111827;
}

.r-section__title::before {
  content: '';
  flex-shrink: 0;
  width: 2.6mm;
  height: 2.6mm;
  border-radius: 0.6mm;
  background: #4f46e5;
}

.r-summary {
  margin: 0;
  font-size: 9.6pt;
  line-height: 1.55;
  color: #374151;
}

.r-item {
  margin-bottom: 3.4mm;
  break-inside: avoid;
}

.r-item:last-child {
  margin-bottom: 0;
}

.r-item__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4mm;
}

.r-item__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 10.4pt;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: #0f172a;
}

.r-item__sub {
  margin: 0.3mm 0 0;
  font-size: 9pt;
  font-weight: 500;
  color: #4b5563;
}

.r-item__period {
  flex-shrink: 0;
  font-size: 8.6pt;
  font-weight: 600;
  white-space: nowrap;
  color: #4f46e5;
}

.r-item__desc {
  margin: 1.2mm 0 1mm;
  font-size: 9.3pt;
  line-height: 1.5;
  color: #374151;
}

.r-bullets {
  margin: 0 0 1mm;
  padding-left: 4.2mm;
  list-style: disc;
}

.r-bullets li {
  margin-bottom: 0.4mm;
  font-size: 9.2pt;
  line-height: 1.45;
  color: #374151;
}

.r-bullets li::marker {
  color: #4f46e5;
}

.r-tech {
  margin: 0.8mm 0 0;
  font-size: 8.5pt;
  color: #6b7280;
}

.r-tech strong {
  font-weight: 600;
  color: #374151;
}

/* ---------- Keahlian ---------- */
.r-skills {
  display: grid;
  gap: 1.4mm;
}

.r-skill-row {
  display: grid;
  grid-template-columns: 27mm 1fr;
  align-items: baseline;
  gap: 3mm;
  font-size: 9.2pt;
  line-height: 1.45;
}

.r-skill-label {
  font-weight: 700;
  color: #111827;
}

.r-skill-value {
  color: #374151;
}

/* ---------- Proyek ---------- */
.r-project {
  margin-bottom: 2.2mm;
  break-inside: avoid;
}

.r-project:last-child {
  margin-bottom: 0;
}

.r-project__cat {
  font-weight: 500;
  color: #6b7280;
}

.r-project__desc {
  margin: 0.8mm 0 0;
  font-size: 9.1pt;
  line-height: 1.45;
  color: #374151;
}

.r-project__desc .r-tech {
  display: inline;
  margin: 0;
}

/* ---------- Dua kolom bawah ---------- */
.r-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8mm;
}

.r-two-col .r-section {
  margin-bottom: 0;
}

.r-list {
  display: grid;
  gap: 1.5mm;
  margin: 0;
  padding: 0;
}

.r-list li {
  font-size: 8.8pt;
  line-height: 1.4;
  color: #374151;
}

.r-list strong {
  font-weight: 600;
  color: #111827;
}

.r-list span {
  color: #6b7280;
}

@media screen and (max-width: 820px) {
  .resume-sheet {
    min-height: auto;
    padding: 1.5rem 1.35rem;
  }

  .r-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
  }

  .r-contact {
    text-align: left;
  }

  .r-contact li {
    justify-content: flex-start;
  }

  .r-name {
    font-size: 22pt;
  }

  .r-role {
    font-size: 10.5pt;
  }

  .r-skill-row {
    grid-template-columns: 1fr;
    gap: 0.1rem;
  }

  .r-item__head {
    flex-direction: column;
    gap: 0.15rem;
  }

  .r-two-col {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
}

@media screen and (max-width: 640px) {
  .resume-toolbar__inner {
    justify-content: center;
  }

  .resume-toolbar__hint {
    flex-basis: 100%;
    order: 3;
    text-align: center;
  }

  .resume-stage {
    padding: 1rem 0.6rem 2.5rem;
  }
}
</style>

<style>
@media print {
  @page {
    size: A4;
    margin: 8mm 11mm;
  }

  html,
  body {
    background: #fff !important;
  }

  .resume-page {
    margin: 0 !important;
    padding: 0 !important;
    animation: none !important;
  }

  .resume-stage {
    display: block !important;
    padding: 0 !important;
  }

  .resume-sheet {
    width: 100% !important;
    max-width: none !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    font-size: 9pt !important;
    line-height: 1.38 !important;
  }

  .r-header {
    margin-bottom: 3.2mm !important;
    padding-bottom: 3mm !important;
  }

  .r-name {
    font-size: 20pt !important;
  }

  .r-role {
    font-size: 10pt !important;
  }

  .r-contact {
    gap: 0.8mm !important;
    font-size: 8.2pt !important;
  }

  .r-section {
    margin-bottom: 2.9mm !important;
  }

  .r-section__title {
    margin-bottom: 1.6mm !important;
    padding-bottom: 0.9mm !important;
    font-size: 8.4pt !important;
    break-after: avoid;
  }

  .r-summary {
    font-size: 8.9pt !important;
    line-height: 1.42 !important;
  }

  .r-item {
    margin-bottom: 2.1mm !important;
    break-inside: avoid;
  }

  .r-item__title {
    font-size: 9.5pt !important;
  }

  .r-item__sub {
    font-size: 8.3pt !important;
  }

  .r-item__period {
    font-size: 8pt !important;
  }

  .r-item__desc,
  .r-bullets li,
  .r-skill-row,
  .r-project__desc {
    font-size: 8.6pt !important;
  }

  .r-item__desc {
    margin: 0.6mm 0 0.5mm !important;
  }

  .r-bullets {
    margin-bottom: 0.4mm !important;
  }

  .r-bullets li {
    margin-bottom: 0 !important;
    line-height: 1.3 !important;
  }

  .r-tech {
    margin-top: 0.5mm !important;
    font-size: 8pt !important;
  }

  .r-skills {
    gap: 0.9mm !important;
  }

  .r-skill-row {
    line-height: 1.35 !important;
  }

  .r-project {
    margin-bottom: 1.4mm !important;
  }

  .r-two-col {
    gap: 7mm !important;
  }

  .r-list {
    gap: 1mm !important;
  }

  .r-list li {
    font-size: 8.1pt !important;
  }

  a {
    color: inherit !important;
    text-decoration: none !important;
  }
}
</style>
