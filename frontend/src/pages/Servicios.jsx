import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Hero from '../components/Hero'
import BasicServicesGrid from '../components/BasicServicesGrid'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  MAIN_CATEGORIES,
  BUSINESS_INFO,
  getWhatsAppLink
} from '../data/siteData'

export default function Servicios() {
  const [searchParams] = useSearchParams()
  const categoriaParam = searchParams.get('categoria')
  const isValidCategory = (id) => MAIN_CATEGORIES.some((item) => item.id === id)

  const [activeId, setActiveId] = useState(() =>
    isValidCategory(categoriaParam) ? categoriaParam : MAIN_CATEGORIES[0].id
  )

  useEffect(() => {
    if (isValidCategory(categoriaParam)) {
      setActiveId(categoriaParam)
    }
  }, [categoriaParam])

  const current = MAIN_CATEGORIES.find((item) => item.id === activeId)

  useScrollReveal([activeId])

  return (
    <main>
      <Hero
        badge="Catálogo de Servicios"
        title="Revisión y reparación integral"
        subtitle="Tres grandes áreas de especialidad y un compromiso absoluto: cualquier revisión o arreglo para tu consola, PC de torre o laptop lo realizamos."
        backgroundImage="/images/trabajos/real_pc_torre_gabinete.jpg"
        size="medium"
      />

      {/* Panel interactivo por tipo de equipo (idéntico al selector de sistemas de la referencia) */}
      <section className="sistemasSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Selecciona tu equipo</span>
            <h2 className="sectionTitleCenter">Áreas de Especialización</h2>
          </div>

          <div className="tabs" role="tablist" aria-label="Áreas de especialización">
            {MAIN_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeId === item.id}
                className={`tab ${activeId === item.id ? 'tabActive' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.nombre}
              </button>
            ))}
          </div>

          {current && (
            <div className="sistemaPanel" key={current.id}>
              <div className="sistemaImgWrap">
                <img src={current.imagen} alt={current.nombre} />
                <div
                  className="sistemaImgOverlay"
                  style={{ background: `${current.color}33` }}
                />
              </div>

              <div className="sistemaInfo">
                <span className="sistemaSubtitulo">{current.subtitulo}</span>
                <h3 className="sistemaNombre">{current.nombre}</h3>
                <p className="sistemaDesc">{current.descripcion}</p>
                <ul className="ventajas">
                  {current.puntosClave.map((punto) => (
                    <li key={punto}>
                      <span className="checkmark">✓</span>
                      {punto}
                    </li>
                  ))}
                </ul>
                <a
                  href={getWhatsAppLink(
                    `Hola Tecno Albert, quiero cotizar una revisión o servicio para ${current.nombre}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnCotizar"
                >
                  Cotizar servicio en {current.nombre} →
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Todos los servicios básicos y avanzados con sus logos */}
      <section className="especialidadesSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Detalle de prestaciones</span>
            <h2 className="sectionTitleCenter">Servicios Frecuentes y Especialidades</h2>
            <p className="sectionSubCenter">
              Realizamos todo el proceso técnico de forma directa, cuidando cada tornillo,
              pad térmico y componente electrónico de tu equipo.
            </p>
          </div>

          <BasicServicesGrid actionLabel="Agendar por WhatsApp" />
        </div>
      </section>

      {/* CTA Final */}
      <section className="ctaSection">
        <div className="ctaInner reveal">
          <span className="eyebrowGold">Atención Rápida en Labranza</span>
          <h2>¿No estás seguro de qué falla tiene tu equipo?</h2>
          <p>
            Cuéntanos qué síntomas presenta por WhatsApp al{' '}
            <strong>{BUSINESS_INFO.whatsappDisplay}</strong> y te orientamos de inmediato.
          </p>
          <div className="ctaButtons">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btnWhite"
            >
              Escribir por WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
