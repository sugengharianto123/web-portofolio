import { ref, watch } from 'vue'

const STORAGE_KEY = 'portfolio-theme'
const theme = ref('light')
let initialized = false

export function useTheme() {
  if (!initialized) {
    initialized = true

    const attr = document.documentElement.dataset.theme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    theme.value = attr === 'dark' || attr === 'light' ? attr : prefersDark ? 'dark' : 'light'

    watch(
      theme,
      (value) => {
        document.documentElement.dataset.theme = value
        try {
          localStorage.setItem(STORAGE_KEY, value)
        } catch {
          /* localStorage bisa saja diblokir browser */
        }
        const meta = document.querySelector('meta[name="theme-color"]')
        if (meta) meta.setAttribute('content', value === 'dark' ? '#070b14' : '#6366f1')
      },
      { immediate: true },
    )
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
