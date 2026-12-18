<script setup>
import { RouterLink } from 'vue-router'
import SocialLinks from './SocialLinks.vue'
import BrandMark from './BrandMark.vue'
import { profile } from '../data/profile'

const year = new Date().getFullYear()
const footerTagline =
  'I craft fast, polished, and impactful technology solutions, from software engineering to practical AI.'
</script>

<template>
  <footer class="footer no-print">
    <div class="footer__horizon" aria-hidden="true"></div>
    <div class="container footer__container">
      <div class="footer__inner">
        <div class="footer__brand">
          <RouterLink to="/" class="footer__logo">
            <BrandMark :size="30" />
            <span>{{ profile.name }}<b>.</b></span>
          </RouterLink>
          <p class="footer__tagline">{{ footerTagline }}</p>
        </div>
        <SocialLinks />
      </div>

      <div class="footer__bottom">
        <p>&copy; {{ year }} {{ profile.name }}. Built with Vue 3 &amp; Vite.</p>
        <p class="footer__links">
          <RouterLink to="/resume">Resume</RouterLink>
          <span aria-hidden="true">·</span>
          <a :href="`mailto:${profile.email}`">Email</a>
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
  padding: 3.5rem 0 1.75rem;
  border-top: 1px solid color-mix(in srgb, var(--accent) 26%, var(--border));
  background: color-mix(in srgb, var(--surface) 40%, transparent);
  backdrop-filter: blur(8px);
}

.footer__horizon {
  position: absolute;
  top: -1px;
  left: 50%;
  width: min(920px, 120vw);
  height: 160px;
  border-radius: 50%;
  transform: translate(-50%, -65%);
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--accent) 22%, transparent) 0%,
    transparent 70%
  );
  filter: blur(26px);
  pointer-events: none;
}

.footer__container {
  position: relative;
  z-index: 1;
}

.footer__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2rem;
}

.footer__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--text);
}

.footer__logo b {
  color: var(--accent);
}

.footer__tagline {
  max-width: 380px;
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
  color: var(--muted);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--border);
  font-size: 0.84rem;
  color: var(--muted);
}

.footer__bottom p {
  margin: 0;
  font-size: inherit;
  color: inherit;
}

.footer__links {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.footer__links a {
  transition: color 0.2s ease;
}

.footer__links a:hover {
  color: var(--accent-strong);
}

@media (max-width: 640px) {
  .footer__inner {
    flex-direction: column;
    gap: 1.4rem;
  }
}
</style>
