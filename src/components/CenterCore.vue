<script setup>
import { assetUrl } from '../utils/asset'

defineProps({
  size: { type: [Number, String], default: 164 },
})
</script>

<template>
  <div class="sun-core" :style="{ width: `${size}px`, height: `${size}px` }">
    <span class="sun-core__corona" aria-hidden="true"></span>

    <img
      :src="assetUrl('/space-sun.png')"
      alt="The glowing Sun rotating at the center of the tech orbit"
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

/* Soft natural feathered corona glow (no artificial geometric rays) */
.sun-core__corona {
  position: absolute;
  inset: -40%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(253, 224, 71, 0.44) 24%,
    rgba(245, 158, 11, 0.22) 50%,
    rgba(234, 88, 12, 0.08) 66%,
    transparent 76%
  );
  pointer-events: none;
  will-change: transform, opacity;
  animation: corona-breathe 5.2s ease-in-out infinite;
}

.sun-core__img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  will-change: transform;
  animation: sun-spin 34s linear infinite;
}

@keyframes corona-breathe {
  0%,
  100% {
    transform: scale(0.96);
    opacity: 0.78;
  }
  50% {
    transform: scale(1.06);
    opacity: 0.98;
  }
}

@keyframes sun-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sun-core__corona,
  .sun-core__img {
    animation: none;
  }
}
</style>
