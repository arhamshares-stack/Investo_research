import { useCallback, useEffect, useState } from 'react'
import { useUser } from '../auth.js'
import LoginModal from './LoginModal.jsx'
import Icon from './Icon.jsx'

const goAnalyser = () => {
  window.location.hash = '#/analyser'
}

/* Floating "Get your portfolio rating" button. Signed-in visitors go straight to
   the PMS analyser; everyone else sees a Google sign-in dialog first. */
export default function PortfolioCta() {
  const user = useUser()
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)

  // Slide in after the hero has had a moment on screen.
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 1800)
    return () => clearTimeout(t)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <button
        className={`pcta ${shown ? 'is-shown' : ''}`}
        onClick={() => (user ? goAnalyser() : setOpen(true))}
        aria-haspopup="dialog"
      >
        <span className="pcta-icon">
          <Icon name="chart" size={18} />
        </span>
        <span className="pcta-text">
          <b>Get your portfolio rating</b>
          <small>Free PMS fund analyser</small>
        </span>
        <Icon name="arrow" size={16} className="pcta-arrow" />
      </button>

      <LoginModal
        open={open}
        onClose={close}
        icon="chart"
        title="Get your portfolio rating"
        subtitle="Compare PMS schemes and AMCs side by side, free."
        stats={[
          ['1,100+', 'PMS schemes'],
          ['5', 'side by side'],
          ['Excel', 'report download'],
        ]}
        source="Portfolio analyser"
        cta="Open the analyser"
        onSignedIn={() => {
          setOpen(false)
          goAnalyser()
        }}
      />
    </>
  )
}
