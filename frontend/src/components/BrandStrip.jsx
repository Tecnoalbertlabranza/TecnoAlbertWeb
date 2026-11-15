import React from 'react'
import { SUPPORTED_BRANDS } from '../data/siteData'
import { BrandLogo } from './BrandLogo'

/**
 * Franja sobria de marcas y plataformas multimarca atendidas en Tecno Albert Labranza.
 */
export default function BrandStrip() {
  return (
    <section className="brandStripSection" aria-label="Marcas y plataformas que atendemos">
      <div className="container">
        <div className="brandStripHeader reveal">
          <span className="eyebrow">Servicio Técnico Multimarca</span>
          <p className="brandStripSubtitle">
            Trabajamos con todas las plataformas de consolas, notebooks y componentes de PC de torre
          </p>
        </div>

        <div className="brandStripGrid">
          {SUPPORTED_BRANDS.map((brand, idx) => (
            <div
              key={brand.name}
              className={`brandPill reveal delay-${(idx % 5) + 1}`}
            >
              <div className="brandLogoWrap">
                <BrandLogo brand={brand.name} />
              </div>
              <strong>{brand.name}</strong>
              <span>{brand.category}</span>
            </div>
          ))}
        </div>
        <span className="brandScrollHint" aria-hidden="true">
          Desliza para ver más marcas →
        </span>
      </div>
    </section>
  )
}
