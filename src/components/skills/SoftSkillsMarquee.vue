<script setup>
import { Sparkles } from '@lucide/vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="soft-marquee" role="region" aria-label="Soft skills highlight">
    <div class="soft-marquee__label">
      <Sparkles :size="14" aria-hidden="true" />
      <span>Core Strengths</span>
    </div>

    <div class="soft-marquee__viewport">
      <div class="soft-marquee__track">
        <ul v-for="copy in 2" :key="copy" class="soft-marquee__group" :aria-hidden="copy === 2">
          <li v-for="skill in items" :key="`${copy}-${skill}`" class="soft-marquee__pill">
            <span class="soft-marquee__star" aria-hidden="true">✦</span>
            <span>{{ skill }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Static accessible layout for reduced motion users -->
    <ul class="soft-marquee__static" aria-label="Soft skills list">
      <li v-for="skill in items" :key="skill" class="soft-marquee__pill">
        <span class="soft-marquee__star" aria-hidden="true">✦</span>
        <span>{{ skill }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.soft-marquee {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 24px;
  padding: 16px 0 4px;
  border-top: 1px solid var(--border);
}

.soft-marquee__label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.soft-marquee__viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding-block: 4px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
}

.soft-marquee__track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: marquee-scroll 28s linear infinite;
}

.soft-marquee__viewport:hover .soft-marquee__track,
.soft-marquee__viewport:focus-within .soft-marquee__track {
  animation-play-state: paused;
}

.soft-marquee__group {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 12px;
}

.soft-marquee__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  font-size: 0.94rem;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  color: var(--text);
  box-shadow: var(--shadow-sm);
}

.soft-marquee__star {
  font-size: 0.75rem;
  color: var(--accent-strong);
}

.soft-marquee__static {
  display: none;
  flex-wrap: wrap;
  gap: 10px;
}

@keyframes marquee-scroll {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .soft-marquee__viewport {
    display: none;
  }

  .soft-marquee__track {
    animation: none;
  }

  .soft-marquee__static {
    display: flex;
  }
}
</style>
