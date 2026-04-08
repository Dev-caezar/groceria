import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DetailPage from './component/DetailPage.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <DetailPage /> */}
  </StrictMode>,
)
