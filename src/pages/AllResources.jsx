import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DOWNLOADS, LINKS } from '../data/library'
import { RESOURCES } from '../data/resources'
import LibraryItem from '../components/LibraryItem'
import './ArchivePage.css'
import '../components/Resources.css'

const KIND_OPTIONS = [
  { id: 'todo',     label: 'Todo' },
  { id: 'download', label: `Descargas (${DOWNLOADS.length})` },
  { id: 'link',     label: `Enlaces (${LINKS.length})` },
]

const DOWNLOAD_TYPES  = ['Todos', ...new Set(DOWNLOADS.map(doc => doc.type))]
const LINK_CATEGORIES = ['Todos', ...RESOURCES.map(category => category.category)]
const TOTAL = DOWNLOADS.length + LINKS.length

export default function AllResources() {
  const [kind, setKind]     = useState('todo')
  const [filter, setFilter] = useState('Todos')

  const selectKind = (id) => {
    setKind(id)
    setFilter('Todos')
  }

  const visibleDownloads = (kind === 'link' ? [] : DOWNLOADS)
    .filter(doc => filter === 'Todos' || doc.type === filter)

  const visibleLinks = (kind === 'download' ? [] : LINKS)
    .filter(link => filter === 'Todos' || link.category === filter)

  const count = visibleDownloads.length + visibleLinks.length

  const filterOptions = kind === 'download'
    ? DOWNLOAD_TYPES
    : kind === 'link'
      ? LINK_CATEGORIES
      : null

  return (
    <div className="archive-page">
      <div className="container">

        <div className="archive__breadcrumb">
          <Link to="/">Inicio</Link>
          <span>›</span>
          <span>Recursos</span>
        </div>

        <div className="archive__header">
          <span className="section-label">Biblioteca</span>
          <h1 className="archive__title">
            Recursos <span>&</span> material
          </h1>
          <div className="section-divider" />
          <p className="archive__subtitle">
            {TOTAL} recursos · Descargas propias y enlaces de código
          </p>
        </div>

        <div className="archive__filters">
          {KIND_OPTIONS.map(option => (
            <button
              key={option.id}
              className={`archive__filter-btn ${kind === option.id ? 'active' : ''}`}
              onClick={() => selectKind(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {filterOptions && (
          <div className="archive__filters archive__filters--secondary">
            {filterOptions.map(option => (
              <button
                key={option}
                className={`archive__filter-btn ${filter === option ? 'active' : ''}`}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        <p className="archive__count">
          Mostrando <strong>{count}</strong> recurso{count !== 1 ? 's' : ''}
          {filter !== 'Todos' && <> en <strong>{filter}</strong></>}
        </p>

        {count > 0 ? (
          <>
            {visibleDownloads.length > 0 && (
              <section className="library-block">
                <div className="library-block__head">
                  <h3 className="library-block__title">Descargas</h3>
                  <span className="library-block__count">
                    {visibleDownloads.length} {visibleDownloads.length === 1 ? 'archivo' : 'archivos'}
                  </span>
                </div>
                <div className="library-list">
                  {visibleDownloads.map(item => (
                    <LibraryItem key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {visibleLinks.length > 0 && RESOURCES.map(category => {
              const items = visibleLinks.filter(link => link.category === category.category)
              if (!items.length) return null

              return (
                <section key={category.id} className="library-block">
                  <div className="library-block__head">
                    <h3 className="library-block__title">{category.category}</h3>
                    <span className="library-block__count">
                      {items.length} {items.length === 1 ? 'enlace' : 'enlaces'}
                    </span>
                  </div>
                  <div className="library-list">
                    {items.map(item => (
                      <LibraryItem key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              )
            })}
          </>
        ) : (
          <div className="archive__empty">
            <p>No hay recursos que coincidan con el filtro.</p>
          </div>
        )}

      </div>
    </div>
  )
}
