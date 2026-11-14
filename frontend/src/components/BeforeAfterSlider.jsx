import React, { useState, useEffect } from 'react'
import { BEFORE_AFTER_CASES } from '../data/siteData'

/**
 * Comparador interactivo Antes / Después con fotografías reales de taller
 * de Tecno Albert Labranza. Soporta arrastrar con mouse, pantalla táctil y teclado.
 */
export default function BeforeAfterSlider() {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0)
  const [sliderPos, setSliderPos] = useState(50)

  const currentCase = BEFORE_AFTER_CASES[activeCaseIndex]

  // Precarga silenciosa de las otras vistas para evitar parpadeos al cambiar de pestaña
  useEffect(() => {
    BEFORE_AFTER_CASES.forEach((item) => {
      const imgBefore = new Image()
      imgBefore.src = item.beforeImg
      const imgAfter = new Image()
      imgAfter.src = item.afterImg
    })
  }, [])

  const handleCaseChange = (index) => {
    setActiveCaseIndex(index)
    setSliderPos(50)
  }

  return (
    <section className="beforeAfterSection">
      <div className="container">
        <div className="reveal sectionHeader">
          <span className="eyebrow">Resultados Reales en nuestro Taller</span>
          <h2 className="sectionTitleCenter">
            El <em>Antes y Después</em> de una Mantención
          </h2>
          <p className="sectionSubCenter">
            Desliza la barra central hacia la izquierda o derecha para comparar el estado
            real en que ingresan los equipos a nuestro taller en Labranza y cómo quedan tras
            nuestra intervención.
          </p>
        </div>

        {/* Selector de vistas reales del trabajo */}
        <div className="beforeAfterTabs reveal" role="tablist" aria-label="Casos Antes y Después">
          {BEFORE_AFTER_CASES.map((item, idx) => {
            const isActive = activeCaseIndex === idx
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`beforeAfterTab ${isActive ? 'active' : ''}`}
                onClick={() => handleCaseChange(idx)}
              >
                {item.title}
              </button>
            )
          })}
        </div>

        <div className="beforeAfterWrapper reveal">
          <div className="beforeAfterStage">
            {/* Imagen base: DESPUÉS */}
            <img
              src={currentCase.afterImg}
              alt={currentCase.afterLabel}
              className="beforeAfterImg"
              decoding="async"
              draggable={false}
            />

            {/* Imagen superpuesta recortada por porcentaje: ANTES */}
            <div
              className="beforeAfterClip"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={currentCase.beforeImg}
                alt={currentCase.beforeLabel}
                className="beforeAfterImg"
                decoding="async"
                draggable={false}
              />
            </div>

            {/* Etiquetas flotantes Antes y Después */}
            <span className="baBadge baBadgeBefore">{currentCase.beforeLabel}</span>
            <span className="baBadge baBadgeAfter">{currentCase.afterLabel}</span>

            {/* Línea divisoria y botón deslizador central */}
            <div
              className="beforeAfterDivider"
              style={{ left: `${sliderPos}%` }}
              aria-hidden="true"
            >
              <div className="beforeAfterHandle">
                <span>◀</span>
                <span>▶</span>
              </div>
            </div>

            {/* Input range invisible encima para interacción fluida mouse/touch/teclado */}
            <input
              type="range"
              min="2"
              max="98"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="beforeAfterRange"
              aria-label="Deslizar para comparar el antes y después de la mantención"
            />
          </div>

          <div className="beforeAfterCaption">
            <div>
              <strong>{currentCase.title}</strong>
              <p>{currentCase.subtitle}</p>
            </div>
            <span className="beforeAfterHint">
              ⇄ Arrastra el control central para comparar
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
