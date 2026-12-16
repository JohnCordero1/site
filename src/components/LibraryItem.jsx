import { useEffect, useState } from 'react'
import { asset } from '../utils/asset'
import './LibraryItem.css'

const TYPE_LABEL = {
  'r-script':        'R Script',
  'python-notebook': 'Notebook',
  'rmarkdown':       'R Markdown',
  'gist':            'Gist',
  'repo':            'Repositorio',
}

const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

const IconExternal = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

/**
 * Fila de la biblioteca: sirve tanto para descargas como para enlaces.
 * Los enlaces externos hacen toda la fila clicable; las descargas
 * solo activan el botón para no abrir el archivo por accidente.
 */
export default function LibraryItem({ item }) {
  const isDownload = item.kind === 'download'
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    if (!isDownload) return
    let active = true

    fetch(asset(item.file), { method: 'HEAD' })
      .then(res => {
        const contentType = res.headers.get('content-type') || ''
        // El fallback del SPA responde 200 con HTML cuando el archivo no existe.
        if (active && (!res.ok || contentType.includes('text/html'))) {
          setMissing(true)
        }
      })
      .catch(() => { if (active) setMissing(true) })

    return () => { active = false }
  }, [isDownload, item.file])

  const typeLabel = isDownload
    ? item.type
    : (TYPE_LABEL[item.type] || item.type)

  const Wrapper = isDownload ? 'article' : 'a'
  const wrapperProps = isDownload
    ? {}
    : { href: item.url, target: '_blank', rel: 'noopener noreferrer' }

  return (
    <Wrapper
      className={`library-item ${isDownload ? '' : 'library-item--link'}`}
      {...wrapperProps}
    >
      <div className="library-item__top">
        <div className="library-item__meta">
          <span className="library-item__type">{typeLabel}</span>
          {isDownload && (
            <>
              <span className="library-item__format">{item.format}</span>
              <span className="library-item__year">{item.year}</span>
            </>
          )}
        </div>

        {isDownload ? (
          missing ? (
            <span className="library-item__pending">Próximamente</span>
          ) : (
            <a
              className="library-item__action"
              href={asset(item.file)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Descargar <IconDownload />
            </a>
          )
        ) : (
          <span className="library-item__action">
            Abrir <IconExternal />
          </span>
        )}
      </div>

      <h3 className="library-item__title">{item.title}</h3>
      <p className="library-item__desc">{item.description}</p>

      <div className="library-item__tags">
        {item.tags.map(tag => (
          <span key={tag} className="library-item__tag">{tag}</span>
        ))}
      </div>
    </Wrapper>
  )
}
