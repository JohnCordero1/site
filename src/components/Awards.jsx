import { AWARDS } from '../data/awards'
import { asset } from '../utils/asset'
import './Awards.css'

const IconTrophy = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
    <path d="M7 5H4v2a3 3 0 0 0 3 3" />
    <path d="M17 5h3v2a3 3 0 0 1-3 3" />
  </svg>
)

export default function Awards() {
  return (
    <div className="awards">
      <div className="awards__header">
        <span className="awards__eyebrow">Trayectoria</span>
        <h3 className="awards__title">Logros y Reconocimientos</h3>
        <p className="awards__subtitle">
          Premios y distinciones que marcaron mi formación académica y profesional.
        </p>
      </div>

      <div className="awards__grid">
        {AWARDS.map(award => (
          <article key={award.id} className="award-card">

            <div className="award-card__media">
              {award.image ? (
                <img
                  src={asset(award.image)}
                  alt={award.title}
                  className="award-card__img"
                />
              ) : (
                <div className="award-card__placeholder">
                  <IconTrophy />
                  <span>Imagen</span>
                </div>
              )}
            </div>

            <div className="award-card__body">
              <span className="award-card__place">{award.place}</span>
              <h4 className="award-card__title">{award.title}</h4>
              <p className="award-card__org">
                {award.organization} · {award.year}
              </p>
              <p className="award-card__desc">{award.description}</p>
            </div>

          </article>
        ))}
      </div>
    </div>
  )
}
