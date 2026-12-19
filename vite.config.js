import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Normalisasi base path agar selalu diawali dan diakhiri "/"
function normalizeBase(value, fallback) {
  if (value === undefined || value === null) return fallback
  const trimmed = String(value).trim()
  if (!trimmed) return fallback
  const stripped = trimmed.replace(/^\/+|\/+$/g, '')
  return stripped ? `/${stripped}/` : '/'
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // Saat build/preview, sesuaikan dengan nama repositori GitHub Pages Anda.
  // Bisa dioverride lewat environment variable VITE_BASE, misalnya:
  //   VITE_BASE=/portofolio/ npm run build
  // Di GitHub Actions nilainya diisi otomatis dari pengaturan Pages.
  base:
    command === 'build' || isPreview
      ? normalizeBase(process.env.VITE_BASE, '/web-portofolio/')
      : '/',
  plugins: [vue()],
  build: {
    target: 'es2020',
  },
  server: {
    port: 5173,
    host: true,
  },
}))
