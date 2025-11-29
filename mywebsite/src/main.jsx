import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import App from './Routes/App.jsx'
import Home from './Routes/Home/Home.jsx'
import Nav from './assets/Nav/Nav.jsx'
import Footer from './assets/Footer/Footer.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/app" element={<App />} />
        <Route path="/*" element={<Home />} />
      </Routes>
      <Footer/> 
    </BrowserRouter>
  </React.StrictMode>,
)
