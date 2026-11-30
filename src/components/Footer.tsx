import { FloralBorder } from './decorations/Ornaments'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <FloralBorder className="site-footer__ornament" color="#C6A15B" />
      <p className="site-footer__love">Made with Love</p>
      <p className="site-footer__names">Jhanvi &amp; Nirmal</p>
      <p className="site-footer__meta">
        NirJha Ki Shaadi <span aria-hidden="true">|</span> February 2027
      </p>
    </footer>
  )
}
