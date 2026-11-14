import React, { useState } from 'react'
import Hero from '../components/Hero'
import LocationMap from '../components/LocationMap'
import { WhatsAppIcon, InstagramIcon } from '../components/ServiceIcons'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { BUSINESS_INFO, getWhatsAppLink } from '../data/siteData'

export default function Contacto() {
  useScrollReveal([])

  const [formData, setFormData] = useState({
    nombre: '',
    tipoEquipo: 'Laptop / Notebook',
    servicio: 'Mantención Completa / Temperatura',
    mensaje: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const customMsg = `Hola Tecno Albert, mi nombre es ${
      formData.nombre || 'Cliente'
    }. Tengo un equipo (${formData.tipoEquipo}) y consulto por: ${
      formData.servicio
    }. Detalle: ${formData.mensaje || 'Quisiera coordinar una revisión.'}`
    window.open(getWhatsAppLink(customMsg), '_blank', 'noopener,noreferrer')
  }

  return (
    <main>
      <Hero
        badge="Canales Oficiales"
        title="Hablemos"
        subtitle="Estamos disponibles para responder tus dudas, cotizar un arreglo o coordinar la recepción de tu equipo en Labranza."
        backgroundImage="/images/trabajos/real_lenovo_terminado.jpg"
        size="medium"
      />

      {/* Tarjetas de canales directos (WhatsApp e Instagram, igual a la referencia) */}
      <section className="channelsSection">
        <div className="container">
          <div className="channelsGrid">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="channelCard channelWa reveal"
            >
              <div className="channelIcon channelIconWa">
                <WhatsAppIcon size={42} />
              </div>
              <div className="channelInfo">
                <span className="channelLabel">
                  Respuesta Inmediata · {BUSINESS_INFO.whatsappDisplay}
                </span>
                <h3>WhatsApp Oficial</h3>
                <p>
                  Escríbenos directamente al {BUSINESS_INFO.whatsappDisplay} para consultar
                  precios, enviar fotos/videos de la falla de tu equipo y agendar revisión.
                </p>
              </div>
              <span className="channelArrow">→</span>
            </a>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channelCard channelIg reveal delay-1"
            >
              <div className="channelIcon channelIconIg">
                <InstagramIcon size={40} />
              </div>
              <div className="channelInfo">
                <span className="channelLabel">
                  Red Social Oficial · {BUSINESS_INFO.instagramHandle}
                </span>
                <h3>Instagram</h3>
                <p>
                  Revisa nuestras historias destacadas, trabajos previos en consolas, PC y
                  notebooks, o envíanos un mensaje directo (DM).
                </p>
              </div>
              <span className="channelArrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Información + Formulario rápido que redirige el caso armado directo al WhatsApp */}
      <section className="contactSection">
        <div className="container">
          <div className="contactGrid">
            <div className="reveal-left">
              <span className="eyebrow">Atención Directa</span>
              <h2 className="contactTitle">
                Coordina la revisión de tu equipo en Labranza
              </h2>

              <div className="infoList">
                <div className="infoItem">
                  <div className="infoIcon">📱</div>
                  <div>
                    <strong>WhatsApp Directo</strong>
                    <p>{BUSINESS_INFO.whatsappDisplay}</p>
                  </div>
                </div>

                <div className="infoItem">
                  <div className="infoIcon">📍</div>
                  <div>
                    <strong>Ubicación</strong>
                    <p>{BUSINESS_INFO.location}</p>
                  </div>
                </div>

                <div className="infoItem">
                  <div className="infoIcon">📸</div>
                  <div>
                    <strong>Instagram</strong>
                    <p>{BUSINESS_INFO.instagramHandle}</p>
                  </div>
                </div>

                <div className="infoItem">
                  <div className="infoIcon">🛠️</div>
                  <div>
                    <strong>Equipos que recibimos</strong>
                    <p>
                      Consolas (PS4, PS5, Xbox, Switch), PC de Torre (Oficina / Gamer) y
                      Laptops de todas las marcas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="formWrapper reveal-right">
              <h3 className="formTitle">Consulta Rápida a WhatsApp</h3>
              <p className="formSubtitle">
                Completa los datos de tu equipo y al presionar enviar se abrirá tu chat de
                WhatsApp con el mensaje listo hacia nuestro número{' '}
                <strong>{BUSINESS_INFO.whatsappDisplay}</strong>.
              </p>

              <form className="form" onSubmit={handleSubmit}>
                <div className="formRow">
                  <label className="fieldGroup">
                    <span>Tu Nombre</span>
                    <input
                      type="text"
                      name="nombre"
                      placeholder="Ej. Sebastián"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="fieldGroup">
                    <span>Tipo de Equipo</span>
                    <select
                      name="tipoEquipo"
                      value={formData.tipoEquipo}
                      onChange={handleChange}
                    >
                      <option value="Consola (PS4 / PS5 / Xbox / Switch)">
                        Consola (PS4 / PS5 / Xbox / Switch)
                      </option>
                      <option value="PC de Torre / Gamer">PC de Torre / Gamer</option>
                      <option value="Laptop / Notebook">Laptop / Notebook</option>
                      <option value="Control / Mando de Consola">
                        Control / Mando de Consola
                      </option>
                      <option value="Otro Equipo">Otro Equipo</option>
                    </select>
                  </label>
                </div>

                <label className="fieldGroup">
                  <span>Servicio o Motivo de Consulta</span>
                  <select
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleChange}
                  >
                    <option value="Mantención Completa / Temperatura">
                      Mantención Completa / Cambio de Pasta Térmica
                    </option>
                    <option value="Formateo e Instalación de Sistema">
                      Formateo e Instalación de Windows / Programas
                    </option>
                    <option value="Aumento de Velocidad SSD (Clonación o Limpio)">
                      Aumento de Velocidad SSD (Clonación o Instalación Limpia)
                    </option>
                    <option value="Reparación de Control (Drift / Botones)">
                      Reparación de Control (Drift / Botones)
                    </option>
                    <option value="Reparación Física (Bisagras / Pantalla / Teclado)">
                      Reparación Física (Bisagras / Pantalla / Teclado)
                    </option>
                    <option value="Diagnóstico Electrónico / No enciende">
                      Diagnóstico Electrónico / Equipo no enciende o falla
                    </option>
                    <option value="Otra Revisión o Arreglo">
                      Otra Revisión o Arreglo
                    </option>
                  </select>
                </label>

                <label className="fieldGroup">
                  <span>Cuéntanos brevemente qué le ocurre al equipo</span>
                  <textarea
                    name="mensaje"
                    rows={4}
                    placeholder="Ej. Mi notebook anda lento, quiero ponerle SSD manteniendo mis archivos..."
                    value={formData.mensaje}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className="submitBtn">
                  Enviar consulta a WhatsApp →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa de Ubicación en Labranza */}
      <LocationMap />
    </main>
  )
}
