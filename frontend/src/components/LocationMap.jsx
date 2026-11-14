import React from 'react'
import { BUSINESS_INFO, getWhatsAppLink } from '../data/siteData'

/**
 * Bloque de ubicación y mapa de referencia en Labranza (Temuco).
 */
export default function LocationMap() {
  return (
    <section className="mapSection">
      <div className="container">
        <div className="mapGrid">
          <div className="mapInfo reveal-left">
            <span className="eyebrow">Ubicación y Cobertura</span>
            <h2 className="sectionTitle">
              Servicio técnico local en <em>Labranza</em>
            </h2>
            <p className="sectionText">
              Estamos ubicados en <strong>Labranza (Temuco, Región de la Araucanía)</strong>.
              Atendemos previa coordinación por WhatsApp o Instagram para recibir tu equipo
              de forma cómoda, segura y personalizada.
            </p>

            <div className="mapHighlights">
              <div className="mapHighlightItem">
                <strong>📍 Zona de Atención</strong>
                <span>Labranza y clientes de Temuco y alrededores</span>
              </div>
              <div className="mapHighlightItem">
                <strong>💬 Coordinación Directa</strong>
                <span>Agenda la entrega de tu equipo directo al {BUSINESS_INFO.whatsappDisplay}</span>
              </div>
            </div>

            <div className="mapActions">
              <a
                href={getWhatsAppLink(
                  'Hola Tecno Albert, quiero coordinar la entrega de un equipo en Labranza.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btnCotizar"
              >
                Coordinar ubicación por WhatsApp →
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mapExternalLink"
              >
                Abrir Labranza en Google Maps ↗
              </a>
            </div>
          </div>

          <div className="mapFrameWrap reveal-right">
            <iframe
              title="Mapa de ubicación Tecno Albert en Labranza, Temuco"
              src={BUSINESS_INFO.mapEmbedUrl}
              className="mapIframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
