<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useCosmos } from '../composables/useCosmos'
import { cosmicVerses } from '../data/cosmicVerses'

const { activeVerseIndex, setVerseIndex } = useCosmos()

const scrollY = ref(0)
const illuminated = ref(false)
let rotateTimer = null
let glowTimer = null

const verse = computed(() => cosmicVerses[activeVerseIndex.value] || cosmicVerses[0])

function onScroll() {
  scrollY.value = window.scrollY || 0
}

watch(activeVerseIndex, () => {
  illuminated.value = true
  clearTimeout(glowTimer)
  glowTimer = setTimeout(() => {
    illuminated.value = false
  }, 2400)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rotateTimer = setInterval(() => {
      setVerseIndex(activeVerseIndex.value + 1)
    }, 10000)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  clearInterval(rotateTimer)
  clearTimeout(glowTimer)
})
</script>

<template>
  <div
    class="verse-backdrop"
    :class="{ 'is-illuminated': illuminated }"
    :style="{ '--v-color': verse.color }"
    aria-hidden="true"
  >
    <Transition name="bg-ayah" mode="out-in">
      <div
        :key="verse.ref"
        class="verse-backdrop__inner"
        :style="{ transform: `translate3d(-50%, calc(-50% - ${(scrollY * 0.025).toFixed(1)}px), 0)` }"
      >
        <p class="verse-backdrop__arabic" dir="rtl" lang="ar">
          {{ verse.arabic }}
        </p>
        <p class="verse-backdrop__meta">
          {{ verse.surah }} · {{ verse.ref }} — {{ verse.en }}
        </p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.verse-backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}

.verse-backdrop__inner {
  position: absolute;
  top: 48%;
  left: 50%;
  width: min(1050px, 90vw);
  text-align: center;
  opacity: 0.16;
  transition: opacity 1.1s ease;
}

html[data-theme='dark'] .verse-backdrop__inner {
  opacity: 0.24;
}

.verse-backdrop.is-illuminated .verse-backdrop__inner {
  opacity: 0.34;
}

html[data-theme='dark'] .verse-backdrop.is-illuminated .verse-backdrop__inner {
  opacity: 0.44;
}

.verse-backdrop__arabic {
  margin: 0 0 0.85rem;
  font-family: 'Amiri', 'Traditional Arabic', Georgia, serif;
  font-size: clamp(1.9rem, 4.8vw, 3.9rem);
  font-weight: 700;
  line-height: 1.75;
  color: color-mix(in srgb, var(--text) 78%, var(--v-color));
  text-shadow: 0 0 36px color-mix(in srgb, var(--v-color) 55%, transparent);
}

.verse-backdrop__meta {
  max-width: 720px;
  margin: 0 auto;
  font-family: var(--font-mono);
  font-size: clamp(0.72rem, 1.05vw, 0.88rem);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text);
}

.bg-ayah-enter-active,
.bg-ayah-leave-active {
  transition:
    opacity 1.1s ease,
    filter 1.1s ease;
}

.bg-ayah-enter-from,
.bg-ayah-leave-to {
  opacity: 0 !important;
  filter: blur(6px);
}

@media (max-width: 760px) {
  .verse-backdrop__inner {
    opacity: 0.13;
  }

  html[data-theme='dark'] .verse-backdrop__inner {
    opacity: 0.18;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bg-ayah-enter-active,
  .bg-ayah-leave-active,
  .verse-backdrop__inner {
    transition: none;
  }
}
</style>
