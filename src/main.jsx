
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ComingSoon from './components/ComingSoon.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/'

const showWebsite = ['/website', '/webiste'].includes(path)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {showWebsite ? <App /> : <ComingSoon />}
  </StrictMode>,
)
