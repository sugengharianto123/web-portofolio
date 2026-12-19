// Menyiapkan file hasil build untuk hosting statis GitHub Pages.
// - 404.html: cadangan bila GitHub Pages mengembalikan halaman 404
// - .nojekyll: mematikan pemrosesan Jekyll di GitHub Pages
import { copyFileSync, existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const indexFile = resolve(dist, 'index.html')

if (!existsSync(indexFile)) {
  console.error('dist/index.html tidak ditemukan. Jalankan "vite build" terlebih dahulu.')
  process.exit(1)
}

copyFileSync(indexFile, resolve(dist, '404.html'))
writeFileSync(resolve(dist, '.nojekyll'), '')

console.log('GitHub Pages siap: dist/404.html dan dist/.nojekyll dibuat.')
