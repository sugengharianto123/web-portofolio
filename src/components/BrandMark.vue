<script setup>
defineProps({
  size: { type: Number, default: 36 },
})
</script>

<template>
  <span
    class="brand-mark"
    :style="{ width: `${size}px`, height: `${size}px` }"
    aria-hidden="true"
  >
    <svg viewBox="0 0 32 32" fill="none">
      <path
        d="M22.4 10.2c-1.2-1.8-3.2-2.8-5.7-2.8-3.7 0-6.3 1.9-6.3 4.7 0 2.5 1.9 3.6 5.3 4.3l1.4.3c3.4.7 5.3 1.9 5.3 4.5 0 2.8-2.6 4.6-6.2 4.6-2.9 0-5.2-1.1-6.6-3"
        stroke="currentColor"
        stroke-width="3.1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="25.2" cy="7.4" r="1.45" fill="currentColor" opacity="0.9" />
    </svg>
  </span>
</template>

<style scoped>
.brand-mark {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 31%;
  color: #fff;
  background:
    radial-gradient(120% 120% at 16% 8%, rgba(255, 255, 255, 0.36), transparent 48%),
    linear-gradient(140deg, #4f46e5 0%, #7c3aed 46%, #0ea5e9 100%);
  box-shadow:
    0 9px 20px -9px rgba(79, 70, 229, 0.75),
    inset 0 1px 0 rgba(255, 255, 255, 0.32),
    inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}

.brand-mark::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.12), transparent 55%);
  pointer-events: none;
}

.brand-mark svg {
  position: relative;
  z-index: 1;
  width: 74%;
  height: 74%;
  display: block;
}
</style>
