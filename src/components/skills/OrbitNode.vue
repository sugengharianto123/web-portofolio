<script setup>
import TechLogo from '../TechLogo.vue'

defineProps({
  skill: {
    type: Object,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  isDimmed: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select', 'hover-enter', 'hover-leave', 'focus-node', 'blur-node'])
</script>

<template>
  <button
    type="button"
    role="listitem"
    class="orb-node"
    :class="{
      'orb-node--active': isActive,
      'orb-node--dimmed': isDimmed,
    }"
    :style="{ '--brand': skill.brandColor }"
    :aria-pressed="isActive"
    :aria-label="`${skill.name} (${skill.category}): ${skill.description}`"
    @focus="emit('focus-node', skill.id)"
    @blur="emit('blur-node', skill.id)"
    @click="emit('select', skill.id, $event)"
  >
    <span
      class="orb-bubble"
      @mouseenter="emit('hover-enter', skill.id)"
      @mouseleave="emit('hover-leave', skill.id)"
    >
      <span class="orb-bubble__ring" aria-hidden="true"></span>
      <span class="orb-bubble__shine" aria-hidden="true"></span>
      <TechLogo :name="skill.icon" :size="28" class="orb-bubble__icon" />
    </span>

    <span class="orb-pill">{{ skill.name }}</span>
  </button>
</template>

<style scoped>
.orb-node {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  pointer-events: none;
  transform-origin: 0 0;
  will-change: transform, opacity;
}

.orb-bubble {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  pointer-events: auto;
  cursor: pointer;
  background: radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.96), #eef2ff 62%, #e2e8f0 100%);
  background: radial-gradient(
    circle at 30% 24%,
    rgba(255, 255, 255, 0.96),
    color-mix(in srgb, var(--brand) 14%, #f8fafc) 62%,
    color-mix(in srgb, var(--brand) 26%, #e2e8f0) 100%
  );
  border: 1.5px solid var(--border-strong);
  border-color: color-mix(in srgb, var(--brand) 52%, var(--border-strong));
  box-shadow:
    0 10px 24px -10px color-mix(in srgb, var(--brand) 65%, transparent),
    0 0 18px -6px color-mix(in srgb, var(--brand) 40%, transparent),
    inset 0 2px 6px rgba(255, 255, 255, 0.78);
  transition:
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    filter 0.3s ease;
}

html[data-theme='dark'] .orb-bubble {
  background: radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.24), #16213e 60%, #090e1e 100%);
  background: radial-gradient(
    circle at 30% 24%,
    rgba(255, 255, 255, 0.24),
    color-mix(in srgb, var(--brand) 18%, #16213e) 60%,
    color-mix(in srgb, var(--brand) 30%, #090e1e) 100%
  );
  border-color: rgba(255, 255, 255, 0.24);
  border-color: color-mix(in srgb, var(--brand) 60%, rgba(255, 255, 255, 0.22));
  box-shadow:
    0 12px 26px -10px color-mix(in srgb, var(--brand) 78%, transparent),
    0 0 20px -6px color-mix(in srgb, var(--brand) 48%, transparent),
    inset 0 1px 5px rgba(255, 255, 255, 0.26);
}

.orb-bubble__ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--brand) 32%, transparent);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.orb-bubble__shine {
  position: absolute;
  top: 6px;
  left: 12px;
  width: 18px;
  height: 7px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.62);
  transform: rotate(-28deg);
  pointer-events: none;
}

html[data-theme='dark'] .orb-bubble__shine {
  background: rgba(255, 255, 255, 0.28);
}

.orb-bubble__icon {
  position: relative;
  z-index: 2;
}

/* Depth cue for nodes far behind the gravitational core */
.orb-node--far .orb-bubble {
  filter: blur(1.2px) saturate(0.8);
}

.orb-node--dimmed .orb-bubble {
  filter: saturate(0.32) brightness(0.85);
}

.orb-bubble:hover,
.orb-node--active .orb-bubble,
.orb-node:focus-visible .orb-bubble {
  border-color: var(--brand);
  filter: none;
  box-shadow:
    0 0 0 4px color-mix(in srgb, var(--brand) 22%, transparent),
    0 14px 30px -8px var(--brand);
}

.orb-node--active .orb-bubble__ring,
.orb-bubble:hover .orb-bubble__ring {
  opacity: 1;
  transform: scale(1.06);
}

/* ---------- Frosted Foreground Pill Label (Clean Over Verse Layer) ---------- */
.orb-pill {
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 35;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--border);
  border-color: color-mix(in srgb, var(--brand) 38%, var(--border));
  background: rgba(255, 255, 255, 0.92);
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25;
  white-space: nowrap;
  color: var(--text);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease;
}

html[data-theme='dark'] .orb-pill {
  background: rgba(11, 17, 32, 0.88);
  border-color: color-mix(in srgb, var(--brand) 48%, rgba(148, 163, 184, 0.28));
  color: #f8fafc;
}

.orb-node--label-above .orb-pill {
  top: auto;
  bottom: calc(100% + 6px);
}

.orb-node--label-on .orb-pill,
.orb-node--active .orb-pill,
.orb-node:focus-visible .orb-pill {
  opacity: 1;
}

@media (max-width: 1024px) {
  .orb-bubble {
    width: 50px;
    height: 50px;
  }

  .orb-bubble__icon {
    width: 24px;
    height: 24px;
  }
}

@media (max-width: 768px) {
  .orb-bubble {
    width: 44px;
    height: 44px;
  }

  .orb-bubble__icon {
    width: 22px;
    height: 22px;
  }
}

@media (max-width: 480px) {
  .orb-bubble {
    width: 34px;
    height: 34px;
  }

  .orb-bubble__icon {
    width: 17px;
    height: 17px;
  }

  .orb-bubble__shine {
    top: 4px;
    left: 7px;
    width: 11px;
    height: 4px;
  }

  .orb-pill {
    padding: 2px 7px;
    font-size: 0.64rem;
  }
}
</style>
