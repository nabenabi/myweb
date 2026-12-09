import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './Routes/App'
import Home from './Routes/Home/Home'
import Nav from './assets/Nav/Nav'
import Footer from './assets/Footer/Footer'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <div className="site-shell">
        <Nav />
        <main className="site-main">
          <Routes>
            <Route path="/app" element={<App />} />
            <Route path="/*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>,
)
