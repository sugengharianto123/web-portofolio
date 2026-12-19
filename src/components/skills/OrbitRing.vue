<script setup>
import { computed } from 'vue'

const props = defineProps({
  rings: {
    type: Array,
    required: true,
  },
  activeCategory: {
    type: String,
    default: 'all',
  },
  layer: {
    type: String,
    required: true, // 'back' | 'front'
  },
})

function isDimmed(ringTitle) {
  return props.activeCategory !== 'all' && props.activeCategory !== ringTitle
}

const ringLabels = computed(() => (props.layer === 'back' ? props.rings : []))
</script>

<template>
  <div class="orbit-ring-layer" :class="`orbit-ring-layer--${layer}`" aria-hidden="true">
    <svg class="orbit-rings" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g
        v-for="ring in rings"
        :key="`${ring.id}-${layer}`"
        :style="{ '--ring-color': ring.accent }"
        :class="{ 'orbit-ring--dimmed': isDimmed(ring.title) }"
      >
        <path
          :d="layer === 'back' ? ring.backPath : ring.frontPath"
          class="orbit-track"
          :class="`orbit-track--${layer}`"
          vector-effect="non-scaling-stroke"
        />
      </g>
    </svg>

    <span
      v-for="ring in ringLabels"
      :key="`${ring.id}-tag`"
      class="ring-tag"
      :class="{ 'ring-tag--dimmed': isDimmed(ring.title) }"
      :style="{
        '--ring-color': ring.accent,
        left: `${ring.labelX.toFixed(2)}%`,
        top: `${ring.labelY.toFixed(2)}%`,
      }"
    >
      <span class="ring-tag__dot"></span>
      <span>{{ ring.title }}</span>
    </span>
  </div>
</template>

<style scoped>
.orbit-ring-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.orbit-ring-layer--back {
  z-index: 3;
}

.orbit-ring-layer--front {
  z-index: 16;
}

.orbit-rings {
  width: 100%;
  height: 100%;
}

.orbit-track {
  fill: none;
  stroke-linecap: round;
  transition: opacity 0.35s ease, stroke 0.35s ease;
}

.orbit-track--back {
  stroke: var(--border-strong);
  stroke: color-mix(in srgb, var(--ring-color) 42%, var(--border-strong));
  stroke-width: 1.35;
  stroke-dasharray: 3.5 7;
  opacity: 0.48;
}

.orbit-track--front {
  stroke: var(--ring-color);
  stroke: color-mix(in srgb, var(--ring-color) 64%, var(--border-strong));
  stroke-width: 1.9;
  opacity: 0.78;
}

.orbit-ring--dimmed .orbit-track {
  opacity: 0.14;
}

/* Subtle category badges anchored neatly on orbital paths */
.ring-tag {
  position: absolute;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--border);
  border-color: color-mix(in srgb, var(--ring-color) 32%, var(--border));
  background: rgba(255, 255, 255, 0.86);
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: var(--text-soft);
  transform: translate(-50%, -50%);
  opacity: 0.85;
  transition: opacity 0.3s ease;
}

html[data-theme='dark'] .ring-tag {
  background: rgba(11, 17, 32, 0.78);
  color: var(--text);
}

.ring-tag--dimmed {
  opacity: 0.16;
}

.ring-tag__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ring-color);
}

@media (max-width: 768px) {
  .ring-tag {
    display: none;
  }
}
</style>
