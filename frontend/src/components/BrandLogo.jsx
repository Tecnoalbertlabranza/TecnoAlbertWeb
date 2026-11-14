import React from 'react'

/**
 * Logos vectoriales limpios para cada plataforma y marca atendida en Tecno Albert Labranza.
 */
export function BrandLogo({ brand }) {
  const common = {
    height: 30,
    viewBox: '0 0 120 36',
    fill: 'currentColor',
    className: 'brandLogoSvg',
    'aria-hidden': 'true'
  }

  switch (brand) {
    case 'PlayStation':
      return (
        <svg width="42" height="32" viewBox="0 0 48 36" fill="currentColor" className="brandLogoSvg" aria-hidden="true">
          <path d="M18.6 3.5v26.8l5.8 2V11.1c0-1.9.8-2.8 2.1-2.4 1.5.5 1.8 1.8 1.8 3.6v7.4c3.6 1.8 6.5.1 6.5-4.8 0-4.7-1.7-7-6.7-8.7-2.6-.9-6.2-1.9-9.5-2.7zM4.2 26.2c-2.6.9-3 2.5-.9 3.6 2 .9 5.3 1.2 8.1.4l4.7-1.6v-3.8l-3.7 1.3c-1.5.5-2.9.4-3.2-.2-.3-.5.4-1.2 2-1.8l4.9-1.7v-3.9l-6.6 2.3c-1.8.6-3.7 1.3-5.3 1.9zm39.1-1.9c-2.3-.8-5.3-.9-8-.1l-6.6 2.2v3.9l5.3-1.8c1.5-.5 2.9-.4 3.2.2.3.6-.5 1.2-2.1 1.7l-6.4 2.2v3.8l8.8-3c3.9-1.3 6.9-3.5 7.4-5.7.4-1.6-.4-2.8-1.6-3.4z" />
        </svg>
      )
    case 'Xbox':
      return (
        <svg width="32" height="32" viewBox="0 0 36 36" fill="currentColor" className="brandLogoSvg" aria-hidden="true">
          <path d="M18 3C9.7 3 3 9.7 3 18c0 4.8 2.3 9.1 5.8 11.8-.3-3.6 2.7-8.2 9.2-13.5 6.5 5.3 9.5 9.9 9.2 13.5C30.7 27.1 33 22.8 33 18c0-8.3-6.7-15-15-15zm-7.5 4.2c2.2-1.3 4.8-2 7.5-2s5.3.7 7.5 2c-2.2.6-4.9 2.1-7.5 4.4-2.6-2.3-5.3-3.8-7.5-4.4zm-4.1 3.7c2 1.3 4.5 3.4 6.9 6-4.7 4.7-7.2 8.9-7.1 11.6-1.9-2.4-3-5.4-3-8.7 0-3.3 1.2-6.5 3.2-8.9zm23.2 0c2 2.4 3.2 5.6 3.2 8.9 0 3.3-1.1 6.3-3 8.7.1-2.7-2.4-6.9-7.1-11.6 2.4-2.6 4.9-4.7 6.9-6z" />
        </svg>
      )
    case 'Nintendo':
      return (
        <svg width="34" height="32" viewBox="0 0 36 36" fill="currentColor" className="brandLogoSvg" aria-hidden="true">
          <path d="M10.5 4C6.9 4 4 6.9 4 10.5v15C4 29.1 6.9 32 10.5 32h5.2V4h-5.2zm.7 8.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM20.3 4v28h5.2c3.6 0 6.5-2.9 6.5-6.5v-15C32 6.9 29.1 4 25.5 4h-5.2zm5.8 14.5a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z" />
        </svg>
      )
    case 'ASUS':
      return (
        <svg {...common}>
          <text x="60" y="25" textAnchor="middle" fontFamily="Jost, sans-serif" fontWeight="700" fontSize="22" letterSpacing="4">
            ASUS
          </text>
        </svg>
      )
    case 'Lenovo':
      return (
        <svg {...common}>
          <rect x="12" y="5" width="96" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="60" y="23" textAnchor="middle" fontFamily="Jost, sans-serif" fontWeight="600" fontSize="16" letterSpacing="1.5">
            Lenovo
          </text>
        </svg>
      )
    case 'HP':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" className="brandLogoSvg" aria-hidden="true">
          <circle cx="18" cy="18" r="14.5" strokeWidth="1.8" />
          <text x="18" y="23" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="700" fontSize="18">
            hp
          </text>
        </svg>
      )
    case 'Acer':
      return (
        <svg {...common}>
          <text x="60" y="25" textAnchor="middle" fontFamily="Jost, sans-serif" fontWeight="700" fontSize="22" letterSpacing="1.5">
            acer
          </text>
        </svg>
      )
    case 'MSI':
      return (
        <svg {...common}>
          <polygon points="16,26 22,10 30,10 33,20 39,10 47,10 53,26 46,26 42,16 36,26 30,26 26,16 22,26" />
          <text x="80" y="25" textAnchor="middle" fontFamily="Jost, sans-serif" fontWeight="700" fontSize="20" letterSpacing="3">
            MSI
          </text>
        </svg>
      )
    case 'Dell':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" className="brandLogoSvg" aria-hidden="true">
          <circle cx="18" cy="18" r="14.5" strokeWidth="1.8" />
          <text x="18" y="21.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Jost, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.8">
            DELL
          </text>
        </svg>
      )
    case 'AMD / Intel / NVIDIA':
      return (
        <svg width="110" height="32" viewBox="0 0 110 32" fill="none" stroke="currentColor" className="brandLogoSvg" aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="2" strokeWidth="1.6" />
          <rect x="11" y="11" width="10" height="10" fill="currentColor" stroke="none" />
          <path d="M12 2v4M20 2v4M12 26v4M20 26v4M2 12h4M2 20h4M26 12h4M26 20h4" strokeWidth="1.5" />
          <text x="68" y="20" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Jost, sans-serif" fontWeight="600" fontSize="11" letterSpacing="1.2">
            CPU · GPU
          </text>
        </svg>
      )
    default:
      return null
  }
}
