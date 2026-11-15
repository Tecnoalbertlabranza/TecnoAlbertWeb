import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO, getWhatsAppLink } from '../data/siteData'
import { WhatsAppIcon, InstagramIcon } from './ServiceIcons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footerTop">
          <div className="footerBrand">
            <div className="footerBrandRow">
              <img
                src={BUSINESS_INFO.logo}
                alt="Tecno Albert Labranza"
                className="footerLogo"
              />
              <div className="brandText">
                <span className="brandName">TECNO ALBERT</span>
                <span className="brandSub">Tu servicio técnico de Labranza</span>
              </div>
            </div>
            <p>
              Especialistas en revisión, diagnóstico, mantención y reparación de Consolas,
              PC de Torre y Laptops en Labranza y Temuco.
            </p>
          </div>

          <div className="footerCol">
            <h4>Navegación</h4>
            <ul className="footerLinks">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/servicios">Servicios Técnicos</Link></li>
              <li><Link to="/trabajos">Trabajos Previos</Link></li>
              <li><Link to="/nosotros">Sobre Nosotros</Link></li>
              <li><Link to="/contacto">Contacto Directo</Link></li>
            </ul>
          </div>

          <div className="footerCol">
            <h4>Contacto Directo</h4>
            <ul className="footerLinks">
              <li>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footerContactLink"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footerContactLink"
                >
                  <InstagramIcon size={16} />
                  <span>Instagram: {BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>Ubicación: {BUSINESS_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="footerBottom">
          <span>© {new Date().getFullYear()} Tecno Albert Labranza — Todos los derechos reservados</span>
          <span>Consolas · PC de Torre · Laptops</span>
        </div>
      </div>
    </footer>
  )
}
