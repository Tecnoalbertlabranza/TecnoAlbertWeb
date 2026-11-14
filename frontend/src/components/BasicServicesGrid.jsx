import React from 'react'
import { BASIC_SERVICES, getWhatsAppLink } from '../data/siteData'
import { ServiceIcon } from './ServiceIcons'

/**
 * Grilla reutilizable de servicios básicos y especialidades con logos individuales
 * y enlace directo a WhatsApp. Usada en Home y Servicios.
 */
export default function BasicServicesGrid({ actionLabel = 'Consultar servicio' }) {
  return (
    <div className="basicServicesGrid">
      {BASIC_SERVICES.map((srv, idx) => (
        <a
          key={srv.id}
          href={getWhatsAppLink(srv.waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`basicServiceCard reveal delay-${(idx % 4) + 1}`}
        >
          <div className="basicServiceLogoWrap">
            <ServiceIcon type={srv.iconType} size={26} />
          </div>
          <span className="basicServiceTag">{srv.tag}</span>
          <h3>{srv.title}</h3>
          <p>{srv.desc}</p>
          <span className="basicServiceAction">
            {actionLabel} <span>→</span>
          </span>
        </a>
      ))}
    </div>
  )
}
