import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Home from './pages/Home'
import Servicios from './pages/Servicios'
import Trabajos from './pages/Trabajos'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'

const ROUTE_TITLES = {
  '/': 'Tecno Albert Labranza | Servicio Técnico en Consolas, PC y Laptops',
  '/servicios': 'Servicios Técnicos | Tecno Albert Labranza',
  '/trabajos': 'Trabajos Previos | Tecno Albert Labranza',
  '/nosotros': 'Nosotros | Tecno Albert Labranza',
  '/contacto': 'Contacto Directo | Tecno Albert Labranza'
}

function RouteManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title =
      ROUTE_TITLES[pathname] || 'Tecno Albert Labranza | Servicio Técnico'
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/trabajos" element={<Trabajos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <WhatsAppFloat />
      <Footer />
    </BrowserRouter>
  )
}
