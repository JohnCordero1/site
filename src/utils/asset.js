// src/utils/asset.js
// Los archivos de public/ (docs, images, cv, research) se escriben como si la
// web estuviera en la raíz: '/docs/paper.pdf', '/images/...'. Si el sitio se
// publica en un subdirectorio (GitHub Pages de proyecto: /portfolio/), Vite
// expone ese prefijo en import.meta.env.BASE_URL. asset() lo antepone sin
// tocar las URL externas.

export function asset(path) {
  if (!path) return path
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path

  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const clean = String(path).replace(/^\//, '')

  return encodeURI(`${base}/${clean}`)
}
