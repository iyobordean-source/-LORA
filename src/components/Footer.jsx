import { Link } from 'react-router-dom'
import { siteConfig, whatsappLink } from '../config.js'
import { Arrow } from './Arrow.jsx'

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="wordmark wordmark--footer" to="/">{siteConfig.name}</Link>
          <p>Quiet luxury.<br />Timeless presence.</p>
        </div>
        <div className="site-footer__col">
          <span className="eyebrow">Explore</span>
          <Link to="/collection">The collection</Link>
          <Link to="/our-story">Our story</Link>
        </div>
        <div className="site-footer__col">
          <span className="eyebrow">Connect</span>
          <a href={whatsappLink('Hello, I would love to know more about ÉLORA.')} target="_blank" rel="noreferrer">WhatsApp <Arrow diagonal /></a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a>
        </div>
        <a className="site-footer__note" href={whatsappLink('Hello, I would love to know more about ÉLORA.')} target="_blank" rel="noreferrer">
          <span className="eyebrow">A considered beginning</span>
          <span className="site-footer__note-title">Find your everyday piece.</span>
          <span className="site-footer__note-link">Speak with us <Arrow /></span>
        </a>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <span>Made for moments that matter.</span>
      </div>
    </footer>
  )
}
