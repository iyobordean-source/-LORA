import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { siteConfig, whatsappLink } from '../config.js'
import { Arrow } from './Arrow.jsx'
import { FestiveAnnouncement } from './FestiveAnnouncement.jsx'

const links = [
  { label: 'Shop', to: '/collection' },
  { label: 'Our story', to: '/our-story' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <FestiveAnnouncement />
      <header className="site-header">
        <div className="site-header__inner">
          <button
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
          </nav>
          <Link className="wordmark" to="/" aria-label={`${siteConfig.name} home`} onClick={closeMenu}>{siteConfig.name}</Link>
          <div className="site-header__actions">
            <Link className="header-contact" to="/collection">Discover <Arrow diagonal /></Link>
            <a className="header-whatsapp" href={whatsappLink('Hello, I would love to know more about ÉLORA.')} target="_blank" rel="noreferrer" aria-label="Contact ÉLORA on WhatsApp">
              <span>Enquire</span><Arrow diagonal />
            </a>
          </div>
        </div>
        <nav className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`} id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen ? '' : undefined}>
          {links.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu}>{link.label}</NavLink>)}
          <a href={whatsappLink('Hello, I would love to know more about ÉLORA.')} target="_blank" rel="noreferrer" onClick={closeMenu}>Contact <Arrow diagonal /></a>
        </nav>
      </header>
    </>
  )
}
