import { ref } from 'vue'
import { cosmicVerses } from '../data/cosmicVerses.js'

const warpUntil = ref(0)
const accentTint = ref('')
const activeVerseIndex = ref(0)
const shockwaves = []

export function useCosmos() {
  function triggerWarp(durationMs = 650) {
    const target = performance.now() + durationMs
    if (target > warpUntil.value) {
      warpUntil.value = target
    }
  }

  function triggerShockwave(x, y, color = '') {
    if (shockwaves.length >= 6) shockwaves.shift()
    shockwaves.push({ x, y, color, born: performance.now() })
  }

  function setNebulaTint(color = '') {
    accentTint.value = color
  }

  function focusVerseByKey(key) {
    const idx = cosmicVerses.findIndex((v) => v.key === key)
    if (idx !== -1) {
      activeVerseIndex.value = idx
    }
  }

  function setVerseIndex(idx) {
    const total = cosmicVerses.length
    activeVerseIndex.value = ((idx % total) + total) % total
  }

  return {
    warpUntil,
    accentTint,
    activeVerseIndex,
    shockwaves,
    triggerWarp,
    triggerShockwave,
    setNebulaTint,
    focusVerseByKey,
    setVerseIndex,
  }
}
