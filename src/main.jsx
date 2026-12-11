import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* The website now lives at the root (arhamquant.com). The old /website address is redirected to it
   permanently in vercel.json, so existing links and bookmarks keep working.
   The former "Launching soon" page is kept in components/ComingSoon.jsx in case it's needed again. */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
