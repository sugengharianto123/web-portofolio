<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ArrowUp, Mail, MapPin, MessageCircle } from '@lucide/vue'
import SocialLinks from './SocialLinks.vue'
import BrandMark from './BrandMark.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const route = useRoute()
const router = useRouter()
const { triggerWarp, triggerShockwave } = useCosmos()

const year = new Date().getFullYear()

const footerBio =
  'Information Systems graduate from Universitas Airlangga — building web systems, workflow automations, and operational data tools.'

const navLinks = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
]

const whatsappHref = computed(() => {
  const digits =
    profile.whatsappNumber ||
    profile.phone.replace(/[^\d]/g, '').replace(/^0/, '62')
  return `https://wa.me/${digits}`
})

function sectionHref(hash) {
  return router.resolve({ path: '/', hash }).href
}

function goToSection(hash) {
  triggerWarp(550)
  if (route.path === '/') {
    const target = document.querySelector(hash)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    try {
      history.replaceState(null, '', hash)
    } catch {
      /* abaikan bila WebView membatasi replaceState */
    }
  } else {
    router.push({ path: '/', hash })
  }
}

function backToTop(e) {
  triggerWarp(700)
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, '#38bdf8')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer no-print">
    <!-- Curved Planetary Atmosphere Horizon -->
    <svg
      class="footer__curve"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footer-limb-stroke" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6366f1" stop-opacity="0" />
          <stop offset="25%" stop-color="#6366f1" stop-opacity="0.55" />
          <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.85" />
          <stop offset="75%" stop-color="#a855f7" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M 0 88 Q 720 4 1440 88" fill="none" stroke="url(#footer-limb-stroke)" stroke-width="1.6" />
    </svg>
    <div class="footer__horizon" aria-hidden="true"></div>

    <div class="container footer__container">
      <div class="footer__grid">
        <!-- Column 1: Identity & Location -->
        <div class="footer__brand">
          <RouterLink to="/" class="footer__logo">
            <BrandMark :size="32" />
            <span>{{ profile.fullName || profile.name }}<b>.</b></span>
          </RouterLink>
          <p class="footer__tagline">{{ footerBio }}</p>
          <div class="footer__meta">
            <span class="footer__loc">
              <MapPin :size="13" aria-hidden="true" />
              <span>{{ profile.location }}</span>
            </span>
          </div>
        </div>

        <!-- Column 2: Quick Section Navigation -->
        <nav class="footer__nav" aria-label="Footer navigation">
          <h3 class="footer__label">Explore</h3>
          <ul class="footer__nav-list">
            <li v-for="item in navLinks" :key="item.hash">
              <a
                :href="sectionHref(item.hash)"
                class="footer__nav-link"
                @click.prevent="goToSection(item.hash)"
              >
                <span class="footer__dot" aria-hidden="true"></span>
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Column 3: Direct Contacts, Socials & Return to Top -->
        <div class="footer__connect">
          <h3 class="footer__label">Connect</h3>
          <ul class="footer__contact-list">
            <li>
              <a :href="`mailto:${profile.email}`" class="footer__contact-link">
                <Mail :size="14" aria-hidden="true" />
                <span>{{ profile.email }}</span>
              </a>
            </li>
            <li>
              <a
                :href="whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="footer__contact-link"
              >
                <MessageCircle :size="14" aria-hidden="true" />
                <span>{{ profile.phone }}</span>
              </a>
            </li>
          </ul>

          <div class="footer__actions">
            <SocialLinks />
            <button
              type="button"
              class="footer__top-btn"
              aria-label="Back to top"
              @click="backToTop($event)"
            >
              <ArrowUp :size="15" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p>&copy; {{ year }} {{ profile.fullName || profile.name }}. All rights reserved.</p>
        <p class="footer__links">
          <span>{{ profile.address ? `${profile.address} · ${profile.location}` : profile.location }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding: 4.2rem 0 1.85rem;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    color-mix(in srgb, var(--surface) 44%, transparent) 22%,
    color-mix(in srgb, var(--surface) 70%, transparent) 100%
  );
  backdrop-filter: blur(10px);
}

.footer__curve {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 76px;
  pointer-events: none;
}

.footer__horizon {
  position: absolute;
  top: -12px;
  left: 50%;
  width: min(980px, 125vw);
  height: 170px;
  border-radius: 50%;
  transform: translate(-50%, -62%);
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--accent) 24%, transparent) 0%,
    color-mix(in srgb, #38bdf8 14%, transparent) 42%,
    transparent 72%
  );
  filter: blur(28px);
  pointer-events: none;
}

.footer__container {
  position: relative;
  z-index: 1;
}

.footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr) minmax(0, 1.1fr);
  align-items: start;
  gap: clamp(1.8rem, 4vw, 3.2rem);
  padding-bottom: 2.25rem;
}

/* ---------- Brand & Location ---------- */
.footer__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-display);
  font-size: 1.14rem;
  font-weight: 800;
  color: var(--text);
}

.footer__logo b {
  color: var(--accent);
}

.footer__tagline {
  max-width: 390px;
  margin: 0.8rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

.footer__meta {
  margin-top: 1rem;
}

.footer__loc {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.34rem 0.78rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-soft);
}

.footer__loc svg {
  color: var(--accent-strong);
}

/* ---------- Explore Links ---------- */
.footer__label {
  margin: 0 0 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.footer__nav-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.62rem 1rem;
}

.footer__nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-soft);
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer__nav-link:hover {
  color: var(--accent-strong);
  transform: translateX(3px);
}

.footer__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 55%, var(--border-strong));
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.footer__nav-link:hover .footer__dot {
  background: var(--accent-strong);
  transform: scale(1.3);
}

/* ---------- Connect & Back to Top ---------- */
.footer__contact-list {
  display: grid;
  gap: 0.52rem;
  margin-bottom: 1.1rem;
}

.footer__contact-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text);
  word-break: break-word;
  transition: color 0.2s ease;
}

.footer__contact-link svg {
  color: var(--accent-strong);
  flex-shrink: 0;
}

.footer__contact-link:hover {
  color: var(--accent-strong);
}

.footer__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.footer__top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 42px;
  padding: 0 0.95rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 36%, var(--border));
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.footer__top-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent-strong);
  color: var(--accent-strong);
  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 65%, transparent);
}

/* ---------- Bottom Bar ---------- */
.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1.4rem;
  border-top: 1px solid color-mix(in srgb, var(--border) 85%, transparent);
  font-size: 0.82rem;
  color: var(--muted);
}

.footer__bottom p {
  margin: 0;
  font-size: inherit;
  color: inherit;
}

.footer__links {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.footer__links a {
  font-weight: 600;
  color: var(--text-soft);
  transition: color 0.2s ease;
}

.footer__links a:hover {
  color: var(--accent-strong);
}

html[data-theme='dark'] .footer {
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(6, 9, 24, 0.52) 26%,
    rgba(6, 9, 24, 0.78) 100%
  );
}

@media (max-width: 880px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 580px) {
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 1.8rem;
  }
}
</style>
