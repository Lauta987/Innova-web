import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { startAnalytics } from './analytics'
import PrivacyNotice from './PrivacyNotice'

if (localStorage.getItem('innova-analytics-choice') === 'accepted') startAnalytics()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <PrivacyNotice />
  </StrictMode>,
)
