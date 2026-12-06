import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles-globaux.css'
import App from './Application.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
