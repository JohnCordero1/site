// src/data/library.js
// ── Vista unificada de la biblioteca ──
//
// Reúne los dos tipos de material reutilizable:
//   · Descargas → archivos propios (src/data/documents.js)
//   · Enlaces   → código y recursos externos (src/data/resources.js)
//
// La Home y la página /resources consumen esta misma fuente, así que
// no hace falta duplicar entradas en ambos archivos.

import { DOCUMENTS } from './documents'
import { RESOURCES } from './resources'

/** Deduce el formato desde la extensión del archivo: .pdf → PDF, .Rmd → RMD */
export const getFormat = (file) => {
  const ext = file.split('.').pop()
  return ext ? ext.toUpperCase() : 'ARCHIVO'
}

export const DOWNLOADS = DOCUMENTS.map(doc => ({
  ...doc,
  kind:     'download',
  format:   getFormat(doc.file),
}))

export const LINKS = RESOURCES.flatMap(category =>
  category.items.map(item => ({
    ...item,
    kind:     'link',
    category: category.category,
  }))
)

// Qué se muestra en la portada
export const HOME_DOWNLOADS = DOWNLOADS.slice(0, 3)

const FEATURED_LINKS = LINKS.filter(item => item.featured)
export const HOME_LINKS = (FEATURED_LINKS.length ? FEATURED_LINKS : LINKS).slice(0, 3)
