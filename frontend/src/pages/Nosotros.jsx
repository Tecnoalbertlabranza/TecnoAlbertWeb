import React from 'react'
import Hero from '../components/Hero'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { BUSINESS_INFO, getWhatsAppLink } from '../data/siteData'

const VALORES = [
  {
    icon: '◈',
    title: 'Transparencia Total',
    desc: 'Te mostramos el estado interno real de tu equipo con fotos o videos durante la revisión y mantención.'
  },
  {
    icon: '✦',
    title: 'Insumos de Calidad',
    desc: 'Utilizamos pastas térmicas de alta conductividad, pads certificados y componentes confiables para mayor durabilidad.'
  },
  {
    icon: '⚙',
    title: 'Versatilidad Técnica',
    desc: 'Atendemos tanto consolas (PS4, PS5, Xbox, Switch) como PC de torre y laptops de cualquier marca.'
  },
  {
    icon: '⌂',
    title: 'Cercanía en Labranza',
    desc: 'Atención directa, sin intermediarios ni esperas innecesarias, directo en Labranza.'
  }
]

export default function Nosotros() {
  useScrollReveal([])

  return (
    <main>
      <Hero
        badge="Sobre Tecno Albert"
        title="Nuestra Esencia"
        subtitle="Comprometidos con entregar un servicio técnico honesto, prolijo y de alto estándar en Labranza."
        backgroundImage="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000"
        size="medium"
      />

      <section className="introSection">
        <div className="container">
          <div className="introGrid">
            <div className="reveal-left">
              <span className="eyebrow">Quiénes Somos</span>
              <h2 className="bigTitle">
                Más que reparaciones,
                <br />
                <em>cuidamos tu inversión</em>
              </h2>
            </div>

            <div className="introText reveal-right">
              <p>
                <strong>Tecno Albert Labranza</strong> nació con la misión de ofrecer en
                Labranza un servicio técnico confiable, cercano y verdaderamente detallista
                para quienes utilizan su computador para estudiar, trabajar o jugar, así
                como para los amantes de las consolas.
              </p>
              <p>
                Sabemos lo importante que es tu equipo en el día a día. Por eso tratamos
                cada consola, PC de torre y notebook como si fuera propio, realizando
                diagnósticos certeros y explicando con claridad cada procedimiento antes de
                ejecutarlo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="valoresSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Lo que nos define</span>
            <h2 className="sectionTitleCenter">Nuestros Pilares</h2>
          </div>

          <div className="valoresGrid">
            {VALORES.map((v, idx) => (
              <div
                key={v.title}
                className={`valorCard reveal delay-${idx + 1}`}
              >
                <span className="valorIcon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaInner reveal">
          <span className="eyebrowGold">Atención Personalizada</span>
          <h2>Hablemos hoy sobre tu equipo</h2>
          <p>
            Contáctanos de forma directa al WhatsApp{' '}
            <strong>{BUSINESS_INFO.whatsappDisplay}</strong> o escríbenos por Instagram.
          </p>
          <div className="ctaButtons">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btnWhite"
            >
              Contactar por WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
