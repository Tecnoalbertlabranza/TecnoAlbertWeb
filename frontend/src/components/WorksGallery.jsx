import React from 'react'
import { PREVIOUS_WORKS } from '../data/siteData'

/**
 * Galería reutilizable de Trabajos Previos reales en taller.
 * Usada en Home y Trabajos.
 */
export default function WorksGallery({ limit }) {
  const items = limit ? PREVIOUS_WORKS.slice(0, limit) : PREVIOUS_WORKS

  return (
    <div className="galeriaGrid">
      {items.map((work, idx) => (
        <div
          key={work.id}
          className={`galeriaCard reveal delay-${(idx % 3) + 1}`}
        >
          <span className="galeriaCategoryBadge">{work.categoria}</span>
          <img src={work.img} alt={work.titulo} loading="lazy" decoding="async" />
          <div className="galeriaOverlay">
            <div className="galeriaInfo">
              <strong>{work.titulo}</strong>
              <span>{work.detalle}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
