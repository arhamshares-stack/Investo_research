import { useEffect, useRef, useState } from 'react'
import { FIRM, NAV } from '../data.js'
import { useScrollSpy, useTheme } from '../hooks.jsx'
import logo from '../assets/arham-quant-logo.png'
import logoWhite from '../assets/arham-quant-logo-white.png'
import Icon from './Icon.jsx'

// Homepage sections watched by the scroll-spy (decides Home vs Contact highlight).
const SPY_IDS = ['home', 'how-we-research', 'research-process', 'fort', 'discipline', 'contact']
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

// Dropdown entries. An entry with `children` is a titled group (e.g. "Our Products" → SANKALP, EDGE, SHIFT).
function MenuItems({ items, hash, onPick }) {
  return items.map((it) =>
    it.children ? (
      <div key={it.label} className="dd-group">
        <span className="dd-group-h mono">{it.label}</span>
        <div className="dd-prods">
          {it.children.map((c) => (
            <a key={c.href} href={c.href} className={`dd-prod ${hash === c.href ? 'is-current' : ''}`} onClick={onPick}>
              <b>
                <i className={`dot dot-${c.tone}`} aria-hidden="true" /> {c.label}
              </b>
              <span>{c.desc}</span>
            </a>
          ))}
        </div>
      </div>
    ) : (
      <a key={it.href} href={it.href} className={hash === it.href ? 'is-current' : ''} onClick={onPick}>
        <b>
          {it.label} <Icon name="arrow" size={14} />
        </b>
        <span>{it.desc}</span>
      </a>
    ),
  )
}

export default function Header() {
  const [open, setOpen] = useState(false) // mobile menu
  const [menu, setMenu] = useState(null) // open desktop dropdown id
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  // `visit` counts page switches, so each return to the homepage starts with a fresh scroll-spy.
  const [{ hash, visit }, setNav] = useState({ hash: window.location.hash, visit: 0 })
  useEffect(() => {
    const onHash = () => {
      setOpen(false)
      setMenu(null)
      setNav((n) => {
        const h = window.location.hash
        const switched = n.hash.startsWith('#/') || h.startsWith('#/') ? n.hash !== h : false
        return { hash: h, visit: n.visit + (switched ? 1 : 0) }
      })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // "#/..." hashes are separate pages; anything else is the homepage.
  const route = hash.startsWith('#/') ? hash.slice(1) : ''
  const spied = useScrollSpy(SPY_IDS, route || `home-${visit}`)
  // Exactly one tab is highlighted: Products / Investor Desk on their pages, otherwise Home or Contact by scroll position.
  const activeId = route
    ? /^\/(product|compare|matcher)/.test(route)
      ? 'products'
      : route.startsWith('/desk')
        ? 'desk'
        : ''
    : spied === 'contact'
      ? 'contact'
      : 'home'

  const [theme, toggleTheme] = useTheme()
  const dark = theme === 'dark'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close an open dropdown on outside click or Escape.
  useEffect(() => {
    if (!menu) return
    const onDown = (e) => navRef.current && !navRef.current.contains(e.target) && setMenu(null)
    const onKey = (e) => e.key === 'Escape' && setMenu(null)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => {
    setOpen(false)
    setMenu(null)
  }

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Logo light={dark} />

          <nav ref={navRef} className="nav" aria-label="Main">
            {NAV.map((n) =>
              n.items ? (
                <div key={n.id} className={`nav-dd ${menu === n.id ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className={`nav-link ${activeId === n.id ? 'is-active' : ''}`}
                    aria-expanded={menu === n.id}
                    aria-haspopup="true"
                    onClick={() => setMenu((m) => (m === n.id ? null : n.id))}
                  >
                    {n.label} <Icon name="chevron" size={14} className="nav-chev" />
                  </button>
                  <div className="nav-panel">
                    <div className="nav-panel-box">
                      <MenuItems items={n.items} hash={hash} onPick={close} />
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={n.id}
                  href={n.href}
                  className={`nav-link ${activeId === n.id ? 'is-active' : ''}`}
                  aria-current={activeId === n.id ? 'page' : undefined}
                  onClick={close}
                >
                  {n.label}
                </a>
              ),
            )}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-tg"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              <Icon name={dark ? 'sun' : 'moon'} size={16} />
            </button>
            <a href="#book-call" className="btn btn-primary btn-sm header-cta" onClick={close}>
              Make an Enquiry
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'x' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop blur would otherwise trap this fixed panel inside the header bar. */}
      {open && (
        <div className="m-nav" role="dialog" aria-label="Menu">
          <div className="m-nav-inner">
            {NAV.map((n) =>
              n.items ? (
                <div key={n.id} className="m-group">
                  <span className="m-group-h">{n.label}</span>
                  <MenuItems items={n.items} hash={hash} onPick={close} />
                </div>
              ) : (
                <a key={n.id} href={n.href} className="m-group m-single" onClick={close}>
                  {n.label} <Icon name="arrow" size={16} />
                </a>
              ),
            )}
            <a href="#book-call" className="btn btn-primary" onClick={close}>
              Make an Enquiry <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
