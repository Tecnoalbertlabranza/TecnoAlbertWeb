import React from 'react'
import Hero from '../components/Hero'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import WorksGallery from '../components/WorksGallery'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  BUSINESS_INFO,
  getWhatsAppLink
} from '../data/siteData'

export default function Trabajos() {
  useScrollReveal([])

  return (
    <main>
      <Hero
        badge="Portafolio Técnico Real"
        title="Trabajos Previos"
        subtitle="Registro fotográfico real de mantenciones térmicas, formateos y reparaciones realizadas en Tecno Albert Labranza."
        backgroundImage="/images/trabajos/real_tuf_disipadores.jpg"
        size="medium"
      />

      {/* Comparador interactivo Antes y Después */}
      <BeforeAfterSlider />

      <section className="sistemasSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Evidencia Real en Taller</span>
            <h2 className="sectionTitleCenter">Galería de Equipos Atendidos</h2>
            <p className="sectionSubCenter">
              Cada equipo recibe un tratamiento riguroso de limpieza, diagnóstico y pruebas
              antes de ser entregado. Puedes ver más reels y casos en nuestro Instagram{' '}
              <strong>{BUSINESS_INFO.instagramHandle}</strong>.
            </p>
          </div>

          <WorksGallery />
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaInner reveal">
          <span className="eyebrowGold">Síguenos y Cotiza</span>
          <h2>Mira más reels y casos reales en nuestro Instagram</h2>
          <p>
            Subimos periódicamente el antes y después de nuestras mantenciones y
            reparaciones en <strong>{BUSINESS_INFO.instagramHandle}</strong>.
          </p>
          <div className="ctaButtons">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btnWhite"
            >
              Ir a Instagram {BUSINESS_INFO.instagramHandle} →
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btnOutlineWhite"
            >
              Agendar por WhatsApp {BUSINESS_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
