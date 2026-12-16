import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__logo">JC</span>
          <div>
            <p className="footer__name">John Cordero </p>
            <p className="footer__sub">Economist & Data Science</p>
          </div>
        </div>

        <p className="footer__copy">
          © {year} · Construido con React + Vite
        </p>
      </div>
    </footer>
  )
}
