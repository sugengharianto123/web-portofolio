<script setup>
import { Code2 } from '@lucide/vue'

defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 28 },
})
</script>

<template>
  <!-- Laravel -->
  <svg
    v-if="name === 'laravel'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M23.64 6.32c-.05-.18-.19-.32-.36-.37l-4.2-1.2a.5.5 0 0 0-.47.1l-4.03 3.63a.5.5 0 0 0-.16.37v5.36l-3.9 2.25V5.63a.5.5 0 0 0-.25-.43L5.64 2.53a.5.5 0 0 0-.5 0L.5 5.2a.5.5 0 0 0-.25.43v10.94c0 .18.1.35.25.43l4.64 2.68a.5.5 0 0 0 .5 0l4.39-2.53 4.38 2.53a.5.5 0 0 0 .5 0l4.64-2.68a.5.5 0 0 0 .25-.43v-4.88l3.7-2.13a.5.5 0 0 0 .24-.43V6.5a.5.5 0 0 0-.1-.18Z"
      fill="#FF2D20"
    />
    <path
      d="M5.39 14.3V6.49l3.9-2.25v7.81l-3.9 2.25Zm9.53-4.61 3.9-2.25v4.36l-3.9 2.25V9.69Z"
      fill="#fff"
      fill-opacity="0.22"
    />
  </svg>

  <!-- Vue.js -->
  <svg
    v-else-if="name === 'vue'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 3.5h4.2L12 13.5 17.8 3.5H22L12 20.8 2 3.5Z" fill="#41B883" />
    <path d="M6.2 3.5h3.5L12 7.6l2.3-4.1h3.5L12 13.5 6.2 3.5Z" fill="#34495E" />
  </svg>

  <!-- Go -->
  <svg
    v-else-if="name === 'go'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="1.5" y="5" width="21" height="14" rx="4.5" fill="#00ADD8" />
    <path
      d="M8.5 15.2c-1.85 0-3.1-1.3-3.1-3.2s1.25-3.2 3.1-3.2c1.27 0 2.23.58 2.66 1.56l-1.36.58c-.24-.48-.7-.77-1.3-.77-.97 0-1.6.75-1.6 1.83s.63 1.83 1.6 1.83c.72 0 1.24-.35 1.38-.95H8.55v-1.2h2.85v.56c0 1.83-1.14 2.96-2.9 2.96Zm6.95 0c-1.82 0-3.1-1.32-3.1-3.2s1.28-3.2 3.1-3.2 3.1 1.32 3.1 3.2-1.28 3.2-3.1 3.2Zm0-1.37c.95 0 1.58-.75 1.58-1.83s-.63-1.83-1.58-1.83-1.58.75-1.58 1.83.63 1.83 1.58 1.83Z"
      fill="#fff"
    />
  </svg>

  <!-- Python -->
  <svg
    v-else-if="name === 'python'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2.2h3.9v.7H6.6S4 6.4 4 10.5s2.3 4 2.3 4h1.4v-1.9s-.1-2.3 2.2-2.3h3.9s2.1 0 2.1-2V4.2S16.2 2 11.9 2Zm-2.2 1.3a.72.72 0 1 1 0 1.44.72.72 0 0 1 0-1.44Z"
      fill="#3776AB"
    />
    <path
      d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8V18H12v-.7h5.4s2.6.3 2.6-3.8-2.3-4-2.3-4h-1.4v1.9s.1 2.3-2.2 2.3h-3.9s-2.1 0-2.1 2v4.1S7.8 22 12.1 22Zm2.2-1.3a.72.72 0 1 1 0-1.44.72.72 0 0 1 0 1.44Z"
      fill="#FFD43B"
    />
  </svg>

  <!-- Django -->
  <svg
    v-else-if="name === 'django'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#092E20" />
    <path
      d="M11.2 6h2.25v9.8c-1.15.22-2 .31-2.92.31-2.74 0-4.18-1.24-4.18-3.6 0-2.28 1.51-3.76 3.86-3.76.36 0 .64.03.99.11V6Zm0 4.65a2.1 2.1 0 0 0-.77-.13c-1.15 0-1.82.71-1.82 1.94 0 1.2.64 1.87 1.8 1.87.25 0 .46-.02.79-.06v-3.62Zm3.9-1.7h2.25v5.6c0 1.93-.14 2.86-.56 3.65-.39.77-.9 1.25-1.97 1.78l-2.09-.99c1.07-.5 1.58-.94 1.9-1.61.34-.68.45-1.48.45-3.58V8.95ZM15.1 6h2.25v2.1H15.1V6Z"
      fill="#44B78B"
    />
  </svg>

  <!-- Java -->
  <svg
    v-else-if="name === 'java'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12.5 3.1c1.3 1.45-1.15 2.4-.35 3.85.5.9 1.9 1.45 1.35 2.95.95-.95.9-2.2-.15-3.15-.9-.8-.25-1.85.85-2.65.4-.3.75-.65.8-1Z"
      fill="#EA2D2E"
    />
    <path
      d="M9.6 4.2c1.1 1.2-1 2.05-.25 3.25.4.7 1.4 1.15 1.05 2.35.8-.8.75-1.8-.1-2.55-.75-.65-.2-1.5.7-2.2.35-.25.6-.5.6-.85Z"
      fill="#EA2D2E"
    />
    <path
      d="M6.8 12.2h8.9c1.55 0 2.75.85 2.75 2.05 0 1.2-1.2 2.05-2.75 2.05h-.65c-.55 1.15-1.8 1.95-3.85 1.95-2.65 0-4.4-1.35-4.4-3.4v-2.65Zm8.9 2.75c.65 0 1.15-.3 1.15-.7s-.5-.7-1.15-.7h-.35v1.4h.35Z"
      fill="#5382A1"
    />
    <path
      d="M5.5 19.35c2.55.9 7.8.95 10.95.15-.55.7-3.2 1.3-5.65 1.3-2.5 0-4.8-.55-5.3-1.45Z"
      fill="#EA2D2E"
    />
  </svg>

  <!-- Tailwind CSS -->
  <svg
    v-else-if="name === 'tailwind'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z"
      fill="#06B6D4"
    />
  </svg>

  <!-- JavaScript -->
  <svg
    v-else-if="name === 'javascript'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
    <path
      d="M12.35 17.55c0 1.45-.85 2.1-2.08 2.1-.95 0-1.5-.48-1.82-1.08l1-.6c.2.34.37.62.8.62.42 0 .68-.16.68-.8V12.4h1.42v5.15Zm4.82 2.1c-1.18 0-1.94-.56-2.32-1.3l1.01-.58c.26.43.6.75 1.21.75.5 0 .82-.25.82-.6 0-.42-.33-.56-.88-.8l-.3-.13c-.87-.37-1.45-.84-1.45-1.82 0-.91.69-1.6 1.77-1.6.77 0 1.32.27 1.72.97l-.94.6c-.21-.37-.43-.52-.78-.52-.35 0-.58.23-.58.52 0 .37.23.52.76.75l.3.13c1.02.44 1.6.89 1.6 1.89 0 1.09-.85 1.69-1.97 1.69Z"
      fill="#1E293B"
    />
  </svg>

  <!-- MySQL -->
  <svg
    v-else-if="name === 'mysql'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="12" cy="6.5" rx="8" ry="3" fill="#00758F" />
    <path
      d="M4 6.5v4.5c0 1.66 3.58 3 8 3s8-1.34 8-3V6.5c0 1.66-3.58 3-8 3s-8-1.34-8-3Z"
      fill="#00758F"
      fill-opacity="0.82"
    />
    <path
      d="M4 12.2v4.8c0 1.66 3.58 3 8 3s8-1.34 8-3v-4.8c0 1.66-3.58 3-8 3s-8-1.34-8-3Z"
      fill="#F29111"
    />
  </svg>

  <!-- Oracle -->
  <svg
    v-else-if="name === 'oracle'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="2"
      y="6.8"
      width="20"
      height="10.4"
      rx="5.2"
      fill="#F80000"
      fill-opacity="0.12"
      stroke="#E60000"
      stroke-width="3.1"
    />
  </svg>

  <!-- Power BI -->
  <svg
    v-else-if="name === 'powerbi'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="14.5" y="3" width="5" height="18" rx="1.4" fill="#B45309" />
    <rect x="9.5" y="7.5" width="5" height="13.5" rx="1.4" fill="#D97706" />
    <rect x="4.5" y="12" width="5" height="9" rx="1.4" fill="#F59E0B" />
  </svg>

  <!-- Tableau -->
  <svg
    v-else-if="name === 'tableau'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M12 7.5v9M7.5 12h9" stroke="#E97627" stroke-width="2.1" stroke-linecap="round" />
    <path d="M12 2.5v3M10.5 4h3" stroke="#5C6B73" stroke-width="1.6" stroke-linecap="round" />
    <path d="M12 18.5v3M10.5 20h3" stroke="#5C6B73" stroke-width="1.6" stroke-linecap="round" />
    <path d="M4 10.5v3M2.5 12h3" stroke="#4E79A7" stroke-width="1.6" stroke-linecap="round" />
    <path d="M20 10.5v3M18.5 12h3" stroke="#4E79A7" stroke-width="1.6" stroke-linecap="round" />
    <path d="M6.5 5v2.6M5.2 6.3h2.6" stroke="#E15759" stroke-width="1.5" stroke-linecap="round" />
    <path d="M17.5 5v2.6M16.2 6.3h2.6" stroke="#76B7B2" stroke-width="1.5" stroke-linecap="round" />
    <path d="M6.5 16.4V19M5.2 17.7h2.6" stroke="#76B7B2" stroke-width="1.5" stroke-linecap="round" />
    <path d="M17.5 16.4V19M16.2 17.7h2.6" stroke="#E15759" stroke-width="1.5" stroke-linecap="round" />
  </svg>

  <!-- Android Native -->
  <svg
    v-else-if="name === 'android'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7.6 7.5 5.9 4.7a.55.55 0 0 1 .95-.55l1.75 3a9.2 9.2 0 0 1 6.8 0l1.75-3a.55.55 0 1 1 .95.55L16.4 7.5A7.6 7.6 0 0 1 20 14H4a7.6 7.6 0 0 1 3.6-6.5Z"
      fill="#3DDC84"
    />
    <circle cx="8.8" cy="11.2" r="1" fill="#0F172A" />
    <circle cx="15.2" cy="11.2" r="1" fill="#0F172A" />
    <rect x="4" y="15.2" width="16" height="4.2" rx="2.1" fill="#3DDC84" fill-opacity="0.28" />
    <path
      d="M7.5 17.3h9"
      stroke="#3DDC84"
      stroke-width="1.6"
      stroke-linecap="round"
    />
  </svg>

  <!-- Docker -->
  <svg
    v-else-if="name === 'docker'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M13.2 5.4h2.3v2.1h-2.3V5.4Zm-2.8 0h2.3v2.1h-2.3V5.4Zm2.8 2.6h2.3v2.1h-2.3V8Zm-2.8 0h2.3v2.1h-2.3V8Zm-2.8 0h2.3v2.1H7.6V8Zm-2.8 2.6h2.3v2.1H4.8v-2.1Zm2.8 0h2.3v2.1H7.6v-2.1Zm2.8 0h2.3v2.1h-2.3v-2.1Zm2.8 0h2.3v2.1h-2.3v-2.1Z"
      fill="#2496ED"
    />
    <path
      d="M21.4 12.1c-.6-.4-1.8-.5-2.7-.2-.2-1.1-.9-2-1.8-2.6l-.4-.3-.3.4c-.6.8-.8 2-.5 3-.1.1-.4.2-.8.3H2.6c-.4 2.1.2 4.8 1.9 6.3 1.4 1.2 3.3 1.7 5.5 1.7 5.1 0 8.9-2.3 10.7-6.6.7 0 2.1 0 2.9-1.4l.2-.3-.4-.3Z"
      fill="#2496ED"
    />
  </svg>

  <!-- Git -->
  <svg
    v-else-if="name === 'git'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M21.62 11.1 12.9 2.38a1.3 1.3 0 0 0-1.84 0L9.25 4.19l2.3 2.3a1.54 1.54 0 0 1 1.95 1.96l2.22 2.22a1.54 1.54 0 1 1-.92.87l-2.07-2.07v5.45a1.54 1.54 0 1 1-1.27-.04V9.37a1.54 1.54 0 0 1-.84-2.02L8.35 5.08 2.38 11.06a1.3 1.3 0 0 0 0 1.84l8.72 8.72a1.3 1.3 0 0 0 1.84 0l8.68-8.68a1.3 1.3 0 0 0 0-1.84Z"
      fill="#F05032"
    />
  </svg>

  <!-- Linux -->
  <svg
    v-else-if="name === 'linux'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#1E293B" />
    <path
      d="m7.2 9.2 3.2 2.8-3.2 2.8"
      stroke="#FCC624"
      stroke-width="2.1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path d="M12.2 14.8h4.6" stroke="#FCC624" stroke-width="2.1" stroke-linecap="round" />
  </svg>

  <!-- Alibaba Cloud -->
  <svg
    v-else-if="name === 'alibaba'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7.5 6.5H4.8A2.8 2.8 0 0 0 2 9.3v5.4a2.8 2.8 0 0 0 2.8 2.8h2.7v-2.4H5.2a.8.8 0 0 1-.8-.8V9.7a.8.8 0 0 1 .8-.8h2.3V6.5Zm9 0h2.7A2.8 2.8 0 0 1 22 9.3v5.4a2.8 2.8 0 0 1-2.8 2.8h-2.7v-2.4h2.3a.8.8 0 0 0 .8-.8V9.7a.8.8 0 0 0-.8-.8h-2.3V6.5Zm-7.3 4.3h5.6v2.4H9.2v-2.4Z"
      fill="#FF6A00"
    />
  </svg>

  <!-- Figma -->
  <svg
    v-else-if="name === 'figma'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M8.5 2h3.5v6.67H8.5a3.33 3.33 0 1 1 0-6.67Z" fill="#F24E1E" />
    <path d="M12 2h3.5a3.33 3.33 0 1 1 0 6.67H12V2Z" fill="#FF7262" />
    <path d="M12 12a3.33 3.33 0 1 1 6.67 0A3.33 3.33 0 0 1 12 12Z" fill="#1ABCFE" />
    <path d="M5.17 12A3.33 3.33 0 0 1 8.5 8.67H12v6.66H8.5A3.33 3.33 0 0 1 5.17 12Z" fill="#A259FF" />
    <path d="M5.17 18.67A3.33 3.33 0 0 1 8.5 15.33H12v3.34a3.33 3.33 0 1 1-6.83 0Z" fill="#0ACF83" />
  </svg>

  <Code2 v-else :size="Number(size)" aria-hidden="true" />
</template>
