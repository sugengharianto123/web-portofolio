<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import ThemeToggle from './ThemeToggle.vue'
import BrandMark from './BrandMark.vue'
import { profile } from '../data/profile'

const links = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
]

const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
const scrolled = ref(false)
const activeHash = ref('')
let sectionObserver = null

function onScroll() {
  scrolled.value = window.scrollY > 6
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function linkHref(hash) {
  return router.resolve({ path: '/', hash }).href
}

function handleNav(hash) {
  menuOpen.value = false
  if (route.path === '/') {
    const target = document.querySelector(hash)
    if (!target) return
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
    try {
      history.replaceState(null, '', hash)
    } catch {
      /* abaikan bila WebView membatasi replaceState */
    }
  } else {
    router.push({ path: '/', hash })
  }
}

function observeSections() {
  sectionObserver?.disconnect()
  sectionObserver = null
  activeHash.value = ''
  if (route.path !== '/') return

  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean)
  if (!sections.length || !('IntersectionObserver' in window)) return

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) activeHash.value = `#${visible.target.id}`
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
  )

  sections.forEach((section) => sectionObserver.observe(section))
}

function onKeydown(event) {
  if (event.key === 'Escape') menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()
  nextTick(observeSections)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  sectionObserver?.disconnect()
})

watch(
  () => route.path,
  () => {
    menuOpen.value = false
    nextTick(observeSections)
  },
)
</script>

<template>
  <header class="navbar no-print" :class="{ 'is-scrolled': scrolled }">
    <div class="container navbar__inner">
      <RouterLink to="/" class="brand" aria-label="Back to home" @click="menuOpen = false">
        <BrandMark :size="36" />
        <span class="brand__name">{{ profile.name }}<span class="brand__dot">.</span></span>
      </RouterLink>

      <nav class="nav" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.hash"
          :href="linkHref(link.hash)"
          class="nav__link"
          :class="{ 'is-active': route.path === '/' && activeHash === link.hash }"
          @click.prevent="handleNav(link.hash)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="navbar__actions">
        <ThemeToggle />
        <button
          type="button"
          class="icon-btn navbar__burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <Transition name="dropdown">
      <div v-if="menuOpen" id="mobile-menu" class="mobile-menu">
        <nav class="mobile-menu__nav" aria-label="Mobile navigation">
          <a
            v-for="link in links"
            :key="link.hash"
            :href="linkHref(link.hash)"
            class="mobile-menu__link"
            :class="{ 'is-active': route.path === '/' && activeHash === link.hash }"
            @click.prevent="handleNav(link.hash)"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: clamp(12px, 1.6vw, 20px);
  z-index: 60;
  height: 58px;
  margin-top: clamp(12px, 1.6vw, 20px);
  padding: 0 clamp(0.75rem, 2vw, 1.5rem);
  background: transparent;
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 100%;
  max-width: 1120px;
  padding-inline: clamp(0.9rem, 2vw, 1.4rem);
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: 0 14px 34px -22px rgba(15, 23, 42, 0.35);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.navbar.is-scrolled .navbar__inner {
  border-color: var(--border);
  border-color: color-mix(in srgb, var(--border) 70%, transparent);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 58%, transparent);
  box-shadow: 0 18px 40px -22px rgba(15, 23, 42, 0.45);
  -webkit-backdrop-filter: blur(18px) saturate(1.5);
  backdrop-filter: blur(18px) saturate(1.5);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text);
}

.brand__dot {
  color: var(--accent);
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.nav__link {
  padding: 0.48rem 0.8rem;
  border-radius: 999px;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--muted);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.nav__link:hover {
  color: var(--text);
  background: var(--accent-soft);
}

.nav__link.is-active {
  color: var(--accent-strong);
  background: var(--accent-soft);
  font-weight: 600;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.navbar__burger {
  display: none;
}

.mobile-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: clamp(0.75rem, 2vw, 1.5rem);
  right: clamp(0.75rem, 2vw, 1.5rem);
  padding: 0.65rem;
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--surface);
  box-shadow: var(--shadow-lg);
}

.mobile-menu__nav {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.mobile-menu__link {
  padding: 0.78rem 1rem;
  border-radius: 12px;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--text-soft);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.mobile-menu__link:hover,
.mobile-menu__link.is-active {
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 920px) {
  .nav {
    display: none;
  }

  .navbar__burger {
    display: inline-flex;
  }
}

@media (max-width: 480px) {
  .navbar__inner {
    gap: 0.5rem;
    padding-inline: 0.8rem;
  }

  .brand {
    gap: 0.45rem;
    font-size: 0.98rem;
  }

  .navbar__actions {
    gap: 0.4rem;
  }
}

@media (min-width: 921px) {
  .mobile-menu {
    display: none;
  }
}
</style>
