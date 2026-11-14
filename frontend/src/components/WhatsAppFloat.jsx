import React from 'react'
import { getWhatsAppLink } from '../data/siteData'
import { WhatsAppIcon } from './ServiceIcons'

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppLink(
        'Hola Tecno Albert, vengo desde tu página web y me gustaría consultar por una revisión o servicio técnico.'
      )}
      className="floatBtn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <div className="tooltip">¡Escríbenos al +56 9 3073 7118!</div>
      <div className="pulse" />
      <span className="floatBtnIcon">
        <WhatsAppIcon size={28} />
      </span>
    </a>
  )
}
