<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
  activeCategory: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['select'])
</script>

<template>
  <nav class="cat-tabs" role="tablist" aria-label="Filter skills by orbit category">
    <button
      v-for="cat in categories"
      :key="cat.id"
      type="button"
      role="tab"
      class="cat-tab"
      :class="{ 'cat-tab--active': activeCategory === cat.id }"
      :style="cat.accent ? { '--tab-accent': cat.accent } : {}"
      :aria-selected="activeCategory === cat.id"
      @click="emit('select', cat.id)"
    >
      <span v-if="cat.accent" class="cat-tab__dot" aria-hidden="true"></span>
      <span class="cat-tab__label">{{ cat.label }}</span>
      <span class="cat-tab__count">{{ String(cat.count).padStart(2, '0') }}</span>
    </button>
  </nav>
</template>

<style scoped>
.cat-tabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.cat-tab {
  --tab-accent: var(--accent);
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  backdrop-filter: blur(8px);
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text-soft);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.cat-tab:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--tab-accent) 55%, var(--border));
  color: var(--text);
}

.cat-tab--active {
  border-color: color-mix(in srgb, var(--tab-accent) 70%, var(--border));
  background: color-mix(in srgb, var(--tab-accent) 14%, var(--surface));
  color: var(--text);
  box-shadow: 0 8px 20px -12px color-mix(in srgb, var(--tab-accent) 65%, transparent);
}

.cat-tab__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--tab-accent);
  flex-shrink: 0;
}

.cat-tab__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  padding: 2px 7px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tab-accent) 14%, var(--surface-2));
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--text);
}

.cat-tab--active .cat-tab__count {
  background: var(--tab-accent);
  color: #ffffff;
}

html[data-theme='dark'] .cat-tab--active .cat-tab__count {
  color: #070b14;
}

@media (max-width: 768px) {
  .cat-tabs {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .cat-tabs::-webkit-scrollbar {
    display: none;
  }
}
</style>
