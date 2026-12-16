import { ABOUT } from '../data/about'
import Awards from './Awards'
import './AboutMore.css'

/**
 * Panel "Más sobre mí": se despliega dentro de la banda Perfil.
 * Reúne la bio ampliada, intereses, herramientas y los logros.
 */
export default function AboutMore({ id }) {
  return (
    <div className="about-more" id={id}>

      <div className="about-more__grid">
        <div className="about-more__bio">
          <span className="about-more__label">Trayectoria y enfoque</span>
          {ABOUT.paragraphs.map((paragraph, i) => (
            <p key={i} className="about-more__paragraph">{paragraph}</p>
          ))}
        </div>

        <div className="about-more__details">
          <div className="about-more__block">
            <h4 className="about-more__label">Áreas de interés</h4>
            <ul className="about-more__tags">
              {ABOUT.interests.map(interest => (
                <li key={interest} className="about-more__tag">{interest}</li>
              ))}
            </ul>
          </div>

          <div className="about-more__block">
            <h4 className="about-more__label">Herramientas</h4>
            <ul className="about-more__tags">
              {ABOUT.tools.map(tool => (
                <li key={tool} className="about-more__tag">{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Awards />
    </div>
  )
}
