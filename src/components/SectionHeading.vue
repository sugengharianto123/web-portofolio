<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' },
})
</script>

<template>
  <header class="section-heading" :class="`section-heading--${align}`" v-reveal>
    <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
    <h2>{{ title }}</h2>
    <p v-if="description" class="section-heading__desc">{{ description }}</p>
  </header>
</template>

<style scoped>
.section-heading {
  max-width: 680px;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.section-heading h2 {
  margin-bottom: 0;
  text-wrap: balance;
}

.section-heading--center {
  margin-inline: auto;
  text-align: center;
}

.section-heading--center :deep(.eyebrow) {
  justify-content: center;
}

.section-heading__desc {
  margin: 0.9rem 0 0;
  font-size: 1.02rem;
  color: var(--muted);
}
</style>
