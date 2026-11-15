import React, { useState, useEffect } from 'react'
import { PREVIOUS_WORKS } from '../data/siteData'

/**
 * Galería reutilizable de Trabajos Previos reales en taller con vista ampliada (lightbox).
 * Usada en Home y Trabajos.
 */
export default function WorksGallery({ limit }) {
  const items = limit ? PREVIOUS_WORKS.slice(0, limit) : PREVIOUS_WORKS
  const [selectedWork, setSelectedWork] = useState(null)

  useEffect(() => {
    if (!selectedWork) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWork(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedWork])

  return (
    <>
      <div className="galeriaGrid">
        {items.map((work, idx) => (
          <button
            type="button"
            key={work.id}
            className={`galeriaCard reveal delay-${(idx % 3) + 1}`}
            onClick={() => setSelectedWork(work)}
            aria-label={`Ampliar foto: ${work.titulo}`}
          >
            <span className="galeriaCategoryBadge">{work.categoria}</span>
            <img src={work.img} alt={work.titulo} loading="lazy" decoding="async" />
            <div className="galeriaOverlay">
              <div className="galeriaInfo">
                <strong>{work.titulo}</strong>
                <span>{work.detalle}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedWork && (
        <div
          className="lightboxBackdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.titulo}
          onClick={() => setSelectedWork(null)}
        >
          <div className="lightboxContent" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightboxClose"
              onClick={() => setSelectedWork(null)}
              aria-label="Cerrar vista ampliada"
            >
              ×
            </button>
            <img src={selectedWork.img} alt={selectedWork.titulo} className="lightboxImg" />
            <div className="lightboxCaption">
              <span className="lightboxCategory">{selectedWork.categoria}</span>
              <h3>{selectedWork.titulo}</h3>
              <p>{selectedWork.detalle}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
