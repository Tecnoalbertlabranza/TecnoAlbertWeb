import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { ServiceIcon, InstagramIcon, WhatsAppIcon } from '../components/ServiceIcons'
import BasicServicesGrid from '../components/BasicServicesGrid'
import WorksGallery from '../components/WorksGallery'
import BrandStrip from '../components/BrandStrip'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import FaqSection from '../components/FaqSection'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  BUSINESS_INFO,
  MAIN_CATEGORIES,
  WORK_PROCESS,
  getWhatsAppLink
} from '../data/siteData'

export default function Home() {
  useScrollReveal([])

  return (
    <main>
      <Hero
        badge="Tecno Albert · Labranza"
        title="Servicio técnico para tus equipos"
        subtitle="Revisión, mantención y reparación de Consolas, PC de Torre y Laptops. Diagnóstico transparente y trato directo."
        backgroundImage="/images/trabajos/real_tuf_abierto_limpio.jpg"
        cta={{ label: 'Ver servicios', href: '/servicios' }}
        ctaSecondary={{
          label: `WhatsApp ${BUSINESS_INFO.whatsappDisplay}`,
          href: getWhatsAppLink()
        }}
        size="full"
        align="center"
      />

      <div className="strip">
        <span>✦ Consolas PS4 · PS5 · Xbox · Switch</span>
        <span>✦ PC de Torre &amp; Gamer</span>
        <span>✦ Laptops &amp; Notebooks</span>
        <span>✦ Formateos &amp; Clonación SSD</span>
        <span>✦ Cualquier Revisión o Arreglo</span>
      </div>

      {/* Presentación compacta */}
      <section className="valueSection">
        <div className="container">
          <div className="valueGrid">
            <div className="reveal-left">
              <span className="eyebrow">Presentación</span>
              <h2 className="sectionTitle">
                Tu servicio técnico <em>en Labranza</em>
              </h2>
              <p className="sectionText">
                En <strong>Tecno Albert Labranza</strong> revisamos, reparamos y optimizamos{' '}
                <strong>consolas, PC de torre y laptops</strong>. Cualquier revisión o
                arreglo lo realizamos con evidencia real del proceso.
              </p>
              <Link to="/nosotros" className="textLink">
                Conocer más <span>→</span>
              </Link>
            </div>

            <div className="brandPresentationCard reveal-right">
              <div className="brandPresentationTop">
                <img
                  src={BUSINESS_INFO.logo}
                  alt="Logo Oficial Tecno Albert Labranza"
                  className="brandPresentationLogo"
                />
                <div className="brandPresentationMeta">
                  <h3>Tecno Albert Labranza</h3>
                  <p>Consolas · PC de Torre · Laptops</p>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="igHandlePill"
                  >
                    <span className="igHandleIcon" aria-hidden="true">
                      <InstagramIcon size={20} />
                    </span>
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="statsGrid">
                <div className="statBox">
                  <strong>3 Líneas</strong>
                  <span>Consolas · PC · Laptops</span>
                </div>
                <div className="statBox">
                  <strong>100%</strong>
                  <span>Fotos reales del taller</span>
                </div>
                <div className="statBox">
                  <strong>Labranza</strong>
                  <span>Atención local directa</span>
                </div>
                <div className="statBox">
                  <strong>WhatsApp</strong>
                  <span>Respuesta rápida</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparador Antes y Después arriba para acceso rápido desde móvil */}
      <BeforeAfterSlider />

      {/* Proceso en 4 pasos */}
      <section className="procesoSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">¿Cómo trabajamos?</span>
            <h2 className="sectionTitleCenter">Proceso de Atención</h2>
          </div>

          <div className="procesoGrid">
            {WORK_PROCESS.map((item, idx) => (
              <div
                key={item.num}
                className={`procesoItem reveal delay-${idx + 1}`}
              >
                <span className="procesoNum">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Las 3 Líneas de Equipos */}
      <section className="servicesSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Especialidades</span>
            <h2 className="sectionTitleCenter">
              Consolas, <em>PC y Laptops</em>
            </h2>
          </div>

          <div className="servicesGrid">
            {MAIN_CATEGORIES.map((cat, idx) => (
              <Link
                to={`/servicios?categoria=${cat.id}`}
                key={cat.id}
                className="serviceCard reveal"
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                {cat.tag && <span className="serviceTag">{cat.tag}</span>}
                <div className="serviceIcon">
                  <ServiceIcon type={cat.iconType} size={34} />
                </div>
                <h3>{cat.nombre}</h3>
                <p>{cat.descripcion}</p>
                <ul className="serviceMiniList">
                  {cat.puntosClave.map((punto) => (
                    <li key={punto}>
                      <span>✓</span> {punto}
                    </li>
                  ))}
                </ul>
                <span className="cardLink">Ver detalles →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios Básicos con Logos */}
      <section className="especialidadesSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Servicios Básicos</span>
            <h2 className="sectionTitleCenter">¿Qué necesita tu equipo?</h2>
            <p className="sectionSubCenter">
              Toca cualquier servicio para consultarlo directo por WhatsApp.
            </p>
          </div>

          <BasicServicesGrid actionLabel="Consultar" />
        </div>
      </section>

      {/* Franja de Marcas con Logos */}
      <BrandStrip />

      {/* Trabajos Previos con Fotos Reales */}
      <section className="galeriaSection">
        <div className="container">
          <div className="reveal sectionHeader">
            <span className="eyebrow">Evidencia Real</span>
            <h2 className="sectionTitleCenter">Trabajos Previos</h2>
          </div>

          <WorksGallery />
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <FaqSection />

      {/* CTA Final */}
      <section className="ctaSection">
        <div className="ctaInner reveal">
          <span className="eyebrowGold">Contacto Directo</span>
          <h2>¿Coordinamos tu revisión?</h2>
          <p>
            Escríbenos al <strong>{BUSINESS_INFO.whatsappDisplay}</strong> o en{' '}
            <strong>{BUSINESS_INFO.instagramHandle}</strong>.
          </p>
          <div className="ctaButtons">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btnWhite"
            >
              <WhatsAppIcon size={18} />
              WhatsApp {BUSINESS_INFO.whatsappDisplay} →
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btnOutlineWhite"
            >
              <InstagramIcon size={18} />
              Instagram {BUSINESS_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
