// Mengubah path aset di folder public/ menjadi URL yang mengikuti base path.
// Contoh: '/avatar.jpg' -> '/web-portofolio/avatar.jpg'
export function assetUrl(path) {
  if (!path) return ''
  if (/^(https?:)?\/\//i.test(path) || /^(data|blob):/i.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${String(path).replace(/^\/+/, '')}`
}
