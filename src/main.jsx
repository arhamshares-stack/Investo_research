import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ComingSoon from './components/ComingSoon.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/'

const showWebsite = ['/website', '/webiste'].includes(path)

/* Temporary "coming soon" at arhamquant.com; the full site is at arhamquant.com/website.
   To launch, render <App /> for every path (see git history for the root-served version). */
if (!showWebsite) {
  document.title = 'Arham Quant | Launching soon'
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      'content',
      'Arham Quant, a SEBI-registered Research Analyst (INH000032832). Our research platform is launching soon.',
    )
}
document
  .querySelector('link[rel="canonical"]')
  ?.setAttribute('href', `https://arhamquant.com${showWebsite ? '/website' : '/'}`)

createRoot(document.getElementById('root')).render(<StrictMode>{showWebsite ? <App /> : <ComingSoon />}</StrictMode>)
