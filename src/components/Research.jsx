import { RESEARCH, SELF_AUTHOR } from '../data/research'
import { asset } from '../utils/asset'
import './Research.css'

const IconPdf = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9"  x2="8" y2="9"/>
  </svg>
)

const IconDoi = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

/** Autores en formato cita; el autor propio va en negrita. */
function Authors({ authors }) {
  return authors.map((author, i) => (
    <span key={author}>
      {i > 0 && ', '}
      {author === SELF_AUTHOR ? <strong>{author}</strong> : author}
    </span>
  ))
}

export default function Research() {
  return (
    <section className="section" id="research">
      <div className="container">

        <div className="section-header">
          <span className="section-label">Académico</span>
          <h2 className="section-title">
            Investigaciones <span>&</span> Publicaciones
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Tesis, papers, working papers y tesis en econometría aplicada y ciencia de datos económicos.
          </p>
        </div>

        <div className="research__list">
          {RESEARCH.map(item => (
            <article key={item.id} className="research-item">

              {/* Cita: autores (año). título. revista en cursiva */}
              <p className="research-item__citation">
                <Authors authors={item.authors} /> ({item.year}).{' '}
                <span className="research-item__title">{item.title}</span>
                {item.journal && (
                  <>
                    {' '}<em className="research-item__journal">{item.journal}</em>.
                  </>
                )}
              </p>

              {/* Palabras clave a la izquierda · enlaces a la derecha */}
              <div className="research-item__foot">
                <span className="research-item__tags">
                  <span className="research-item__tags-label">Palabras clave:</span>{' '}
                  {item.tags.join(' · ')}
                </span>

                <div className="research-item__links">
                  {item.doi && (
                    <a href={item.doi} target="_blank" rel="noopener noreferrer" className="research-item__link">
                      <IconDoi /> DOI / Artículo
                    </a>
                  )}
                  {item.pdf && (
                    <a href={asset(item.pdf)} target="_blank" rel="noopener noreferrer" className="research-item__link">
                      <IconPdf /> PDF
                    </a>
                  )}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
