<script setup>
import { assetUrl } from '../utils/asset'

defineProps({
  size: { type: [Number, String], default: 168 },
})
</script>

<template>
  <div
    class="sun-core"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <span class="sun-core__corona" aria-hidden="true"></span>
    <span class="sun-core__flare" aria-hidden="true"></span>

    <img
      :src="assetUrl('/space-sun.png')"
      alt="The Sun at the center of the tech orbit"
      class="sun-core__img"
      draggable="false"
    />
  </div>
</template>

<style scoped>
.sun-core {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sun-core__corona {
  position: absolute;
  inset: -22px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(253, 224, 71, 0.52) 25%,
    rgba(245, 158, 11, 0.28) 54%,
    transparent 76%
  );
  filter: blur(16px);
  pointer-events: none;
  animation: corona-pulse 4.5s ease-in-out infinite;
}

.sun-core__flare {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 1px solid rgba(251, 191, 36, 0.35);
  pointer-events: none;
  animation: flare-wave 3.6s ease-out infinite;
}

.sun-core__img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  filter: drop-shadow(0 0 28px rgba(245, 158, 11, 0.65));
  animation: sun-rotate 100s linear infinite;
}

@keyframes corona-pulse {
  0%,
  100% {
    transform: scale(0.95);
    opacity: 0.78;
  }
  50% {
    transform: scale(1.08);
    opacity: 1;
  }
}

@keyframes flare-wave {
  0% {
    transform: scale(0.94);
    opacity: 0.65;
  }
  100% {
    transform: scale(1.26);
    opacity: 0;
  }
}

@keyframes sun-rotate {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sun-core__corona,
  .sun-core__flare,
  .sun-core__img {
    animation: none;
  }
}
</style>
