import { Link } from 'react-router-dom'
import { DOWNLOADS, LINKS, HOME_DOWNLOADS, HOME_LINKS } from '../data/library'
import LibraryItem from './LibraryItem'
import './Resources.css'

const plural = (n, singular, pluralForm) => `${n} ${n === 1 ? singular : pluralForm}`

export default function Resources() {
  return (
    <section className="section" id="resources">
      <div className="container">

        <div className="section-header">
          <span className="section-label">Biblioteca</span>
          <h2 className="section-title">
            Recursos <span>&</span> material
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Material para descargar o reutilizar: guías, notebooks, plantillas y código.
          </p>
        </div>

        <div className="resources__columns">

          <section className="library-block library-block--home">
            <div className="library-block__head">
              <h3 className="library-block__title">Descargas</h3>
              <span className="library-block__count">
                {plural(DOWNLOADS.length, 'archivo', 'archivos')}
              </span>
            </div>

            <div className="library-list">
              {HOME_DOWNLOADS.map(item => (
                <LibraryItem key={item.id} item={item} />
              ))}
            </div>
          </section>

          <section className="library-block library-block--home">
            <div className="library-block__head">
              <h3 className="library-block__title">Enlaces de código</h3>
              <span className="library-block__count">
                {plural(LINKS.length, 'enlace', 'enlaces')}
              </span>
            </div>

            <div className="library-list">
              {HOME_LINKS.map(item => (
                <LibraryItem key={item.id} item={item} />
              ))}
            </div>
          </section>

        </div>

        <div className="section-more">
          <p className="section-more__text">
            <strong>{DOWNLOADS.length + LINKS.length} recursos</strong> en la biblioteca
          </p>
          <Link to="/resources" className="section-more__btn">
            Ver biblioteca completa →
          </Link>
        </div>

      </div>
    </section>
  )
}
