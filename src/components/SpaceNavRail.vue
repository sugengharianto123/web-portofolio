<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Rocket } from '@lucide/vue'
import { useCosmos } from '../composables/useCosmos'

const { triggerWarp } = useCosmos()

const sectors = [
  { id: 'home', code: '01', label: 'Origin' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'skills', code: '03', label: 'Orbit' },
  { id: 'projects', code: '04', label: 'Galaxy' },
  { id: 'experience', code: '05', label: 'Logbook' },
  { id: 'contact', code: '06', label: 'Beacon' },
]

const activeId = ref('home')
const progress = ref(0)

function onScroll() {
  const scrollY = window.scrollY || 0
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  progress.value = Math.min(1, Math.max(0, scrollY / max))

  const probeY = scrollY + window.innerHeight * 0.36
  for (let i = sectors.length - 1; i >= 0; i--) {
    const el = document.getElementById(sectors[i].id)
    if (el && el.offsetTop <= probeY) {
      activeId.value = sectors[i].id
      break
    }
  }
}

function warpTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  triggerWarp(650)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <aside class="space-rail no-print" aria-label="Cosmic sector navigation">
    <div class="space-rail__track" aria-hidden="true">
      <span class="space-rail__fill" :style="{ height: `${(progress * 100).toFixed(1)}%` }"></span>
    </div>

    <ul class="space-rail__list">
      <li v-for="s in sectors" :key="s.id">
        <button
          type="button"
          class="rail-dot"
          :class="{ 'rail-dot--active': activeId === s.id }"
          :aria-label="`Jump to ${s.label}`"
          @click="warpTo(s.id)"
        >
          <span class="rail-dot__label">{{ s.code }} · {{ s.label }}</span>
          <span class="rail-dot__core"></span>
        </button>
      </li>
    </ul>

    <button
      type="button"
      class="space-rail__warp"
      title="Trigger Hyperdrive Warp"
      aria-label="Trigger Hyperdrive Warp"
      @click="triggerWarp(900)"
    >
      <Rocket :size="14" aria-hidden="true" />
    </button>
  </aside>
</template>

<style scoped>
.space-rail {
  position: fixed;
  top: 50%;
  right: 1.25rem;
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  transform: translateY(-50%);
}

.space-rail__track {
  position: absolute;
  top: 10px;
  bottom: 42px;
  right: 6px;
  width: 2px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--border-strong) 55%, transparent);
  pointer-events: none;
}

.space-rail__fill {
  display: block;
  width: 100%;
  border-radius: 99px;
  background: var(--gradient);
  transition: height 0.15s ease-out;
}

.space-rail__list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.rail-dot {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 2px;
  border: 0;
  background: transparent;
}

.rail-dot__core {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid var(--border-strong);
  background: var(--bg);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.rail-dot:hover .rail-dot__core,
.rail-dot--active .rail-dot__core {
  transform: scale(1.3);
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}

.rail-dot__label {
  position: absolute;
  right: 22px;
  padding: 0.22rem 0.55rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(8px);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text);
  opacity: 0;
  pointer-events: none;
  transform: translateX(6px);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.rail-dot:hover .rail-dot__label,
.rail-dot:focus-visible .rail-dot__label {
  opacity: 1;
  transform: translateX(0);
}

.space-rail__warp {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-right: -6px;
  border: 1px solid color-mix(in srgb, var(--accent) 42%, var(--border));
  border-radius: 50%;
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(8px);
  color: var(--accent-strong);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.space-rail__warp:hover {
  transform: scale(1.12);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
}

@media (max-width: 1180px) {
  .space-rail {
    display: none;
  }
}
</style>
