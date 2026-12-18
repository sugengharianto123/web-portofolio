<script setup>
import BrandIcon from './BrandIcon.vue'
import { profile } from '../data/profile'

defineProps({
  inverted: { type: Boolean, default: false },
})
</script>

<template>
  <ul class="socials" :class="{ 'socials--inverted': inverted }">
    <li v-for="item in profile.socials" :key="item.label">
      <a
        class="social-link"
        :href="item.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="item.label"
        :title="item.label"
      >
        <BrandIcon :name="item.icon" :size="18" />
      </a>
    </li>
  </ul>
</template>

<style scoped>
.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--text-soft);
  background: var(--surface);
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.social-link:hover {
  color: #fff;
  background: var(--accent-strong);
  border-color: var(--accent-strong);
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(79, 70, 229, 0.7);
}

[data-theme='dark'] .social-link:hover {
  color: #0b1020;
}

.socials--inverted .social-link {
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.24);
}

.socials--inverted .social-link:hover {
  color: #4338ca;
  background: #fff;
  border-color: #fff;
  box-shadow: 0 10px 22px -12px rgba(0, 0, 0, 0.45);
}
</style>
