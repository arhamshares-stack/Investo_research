import { useEffect, useState } from 'react'
import { FIRM, NAV } from '../data.js'
import { useScrollSpy, useTheme } from '../hooks.jsx'
import logo from '../assets/arham-quant-logo.png'
import logoWhite from '../assets/arham-quant-logo-white.png'
import Icon from './Icon.jsx'

const IDS = NAV.map((n) => n.id)
// Source images are 1015 × 160.
const RATIO = 1015 / 160

export function Logo({ height = 40, light = false }) {
  return (
    <a href="#home" className="logo" aria-label={`${FIRM.brand} home`}>
      <img
        src={light ? logoWhite : logo}
        alt={`${FIRM.brand} – ${FIRM.tagline}`}
        height={height}
        width={Math.round(height * RATIO)}
      />
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // `visit` counts page switches, so each return to the homepage starts with a fresh scroll-spy.
  const [{ hash, visit }, setNav] = useState({ hash: window.location.hash, visit: 0 })
  useEffect(() => {
    const onHash = () =>
      setNav((n) => {
        const h = window.location.hash
        const switched = n.hash.startsWith('#/') || h.startsWith('#/') ? n.hash !== h : false
        return { hash: h, visit: n.visit + (switched ? 1 : 0) }
      })
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  // "#/..." hashes are separate pages (products, a product, the analyser); anything else is the homepage.
  const route = hash.startsWith('#/') ? hash.slice(1) : ''
  const spied = useScrollSpy(IDS, route || `home-${visit}`)
  // On a separate page only its own tab is highlighted, never a homepage section.
  const isActive = (id) =>
    route ? id.startsWith('/') && (route === id || route.startsWith(`${id.replace(/s$/, '')}/`)) : spied === id
  const [theme, toggleTheme] = useTheme()
  const dark = theme === 'dark'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo light={dark} />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={isActive(n.id) ? 'is-active' : ''}
              aria-current={isActive(n.id) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={`theme-tg ${dark ? 'is-dark' : ''}`}
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={dark}
          title={dark ? 'Light mode' : 'Dark mode'}
        >
          <Icon name="sun" size={14} className="tg-sun" />
          <Icon name="moon" size={14} className="tg-moon" />
          <span className="tg-knob">
            <Icon name={dark ? 'moon' : 'sun'} size={14} />
          </span>
        </button>
        <a href="#contact" className="btn btn-primary btn-sm header-cta">
          Get in touch
        </a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
