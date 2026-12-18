// Menyiapkan file hasil build untuk hosting statis GitHub Pages.
// - resume/index.html: agar rute /resume tetap bisa dibuka / di-refresh langsung
// - 404.html: cadangan bila GitHub Pages mengembalikan halaman 404
// - .nojekyll: mematikan pemrosesan Jekyll di GitHub Pages
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const indexFile = resolve(dist, 'index.html')

mkdirSync(resolve(dist, 'resume'), { recursive: true })
copyFileSync(indexFile, resolve(dist, 'resume', 'index.html'))
copyFileSync(indexFile, resolve(dist, '404.html'))
writeFileSync(resolve(dist, '.nojekyll'), '')

console.log('GitHub Pages siap: dist/resume/index.html, dist/404.html, dan dist/.nojekyll dibuat.')
