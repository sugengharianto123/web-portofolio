<script setup>
import { Moon, Sun } from '@lucide/vue'
import { useTheme } from '../composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="icon-btn"
    :aria-label="theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'"
    :title="theme === 'dark' ? 'Mode terang' : 'Mode gelap'"
    @click="toggleTheme"
  >
    <Transition name="icon" mode="out-in">
      <Sun v-if="theme === 'dark'" key="sun" :size="18" />
      <Moon v-else key="moon" :size="18" />
    </Transition>
  </button>
</template>

<style scoped>
.icon-enter-active,
.icon-leave-active {
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
}

.icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}

.icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>
