// src/blog/posts.js
// Sistema que carga todos los archivos .md y extrae su metadata (frontmatter)

// Vite permite importar archivos .md como texto con ?raw
const postFiles = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true })

/**
 * Parsea el bloque frontmatter (entre ---) de un archivo markdown.
 * Retorna { meta, content }
 */
function parseFrontmatter(raw) {
  // El cuerpo es opcional: un post puede ser solo un PDF (frontmatter con `pdf:`)
  const fmRegex = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/
  const match   = raw.match(fmRegex)

  if (!match) return { meta: {}, content: raw }

  const fmBlock = match[1]
  const content = match[2] ?? ''
  const meta    = {}

  fmBlock.split('\n').forEach(line => {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) return

    const key   = line.slice(0, colonIdx).trim()
    let   value = line.slice(colonIdx + 1).trim()

    // Quita comillas si las tiene
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1)
    }

    // Parsea arrays: ["a", "b", "c"]
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map(v => v.trim().replace(/^"|"$/g, ''))
    }

    // Parsea números
    if (!isNaN(value) && value !== '') {
      value = Number(value)
    }

    meta[key] = value
  })

  return { meta, content }
}

/**
 * Genera un slug desde el nombre del archivo.
 * './posts/regresion-ols-intro.md' → 'regresion-ols-intro'
 */
function fileToSlug(path) {
  return path.replace('./posts/', '').replace('.md', '')
}

/**
 * Lista todos los posts ordenados por fecha (más reciente primero).
 * Cada post tiene: slug, title, date, description, tags, readTime, content
 * y kind: 'md' | 'pdf' (es 'pdf' cuando el frontmatter incluye `pdf: '/docs/archivo.pdf'`).
 */
export function getAllPosts() {
  return Object.entries(postFiles)
    .map(([path, raw]) => {
      const slug          = fileToSlug(path)
      const { meta, content } = parseFrontmatter(raw)
      return { slug, content, ...meta, kind: meta.pdf ? 'pdf' : 'md' }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

/**
 * Obtiene un post por su slug.
 */
export function getPostBySlug(slug) {
  return getAllPosts().find(p => p.slug === slug) || null
}

/**
 * Formatea una fecha ISO a texto legible en español.
 * '2024-03-15' → '15 de marzo de 2024'
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('es-ES', {
    year:  'numeric',
    month: 'long',
    day:   'numeric',
  })
}
