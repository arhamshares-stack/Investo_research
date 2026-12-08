import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

/* "Up next" card at the end of a page: a big link on the left, quick links on the right.
   items: [{ title, text, href, tone, onClick? }] — tone is a dot colour (green | navy | gold | teal). */
export default function UpNext({ label, title, text, cta, href, onClick, items }) {
  return (
    <section className="band band-petrol upnext">
      <div className="container">
        <Reveal className="un-card">
          <div className="un-main">
            <p className="mono kicker-green">{label}</p>
            <h2>{title}</h2>
            <p className="body">{text}</p>
            <a href={href} className="btn btn-gold" onClick={onClick}>
              {cta} <Icon name="arrow" size={16} />
            </a>
          </div>
          <ul className="un-list">
            {items.map((it) => (
              <li key={it.title}>
                <a href={it.href} onClick={it.onClick}>
                  <i className={`dot dot-${it.tone}`} aria-hidden="true" />
                  <span>
                    <b>{it.title}</b>
                    <small>{it.text}</small>
                  </span>
                  <Icon name="arrow" size={16} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
