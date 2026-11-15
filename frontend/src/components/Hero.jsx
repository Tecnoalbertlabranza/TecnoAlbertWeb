import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Hero({
  badge,
  title,
  subtitle,
  backgroundImage,
  cta,
  ctaSecondary,
  size = 'full',
  align = 'center'
}) {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || window.innerWidth <= 768) {
      el.style.backgroundPositionY = '50%'
      return
    }

    let rafId = null
    const handleScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        const offset = window.scrollY * 0.35
        el.style.backgroundPositionY = `calc(50% + ${offset}px)`
        rafId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const renderAction = (btn, className, showArrow = false) => {
    if (!btn) return null
    const isExternal = btn.href.startsWith('http')
    if (isExternal) {
      return (
        <a
          href={btn.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {btn.label}
          {showArrow && <span className="btnArrow">→</span>}
        </a>
      )
    }
    return (
      <Link to={btn.href} className={className}>
        {btn.label}
        {showArrow && <span className="btnArrow">→</span>}
      </Link>
    )
  }

  return (
    <section
      ref={heroRef}
      className={`hero ${size} ${align}`}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="overlayBase" />
      <div className="overlayGradient" />

      <div className="heroContent">
        <div className="ornamentLine" />
        {badge && <span className="heroBadge">{badge}</span>}
        <h1 className="heroTitle">
          {title.split(' ').map((word, index) => (
            <span
              key={index}
              className="wordWrap"
              style={{ animationDelay: `${index * 115}ms` }}
            >
              {word}
            </span>
          ))}
        </h1>
        {subtitle && <p className="heroSubtitle">{subtitle}</p>}
        {(cta || ctaSecondary) && (
          <div className="heroActions">
            {renderAction(cta, 'btnPrimary', true)}
            {renderAction(ctaSecondary, 'btnSecondary', false)}
          </div>
        )}
      </div>

      {size === 'full' && (
        <div className="scrollIndicator">
          <span>Scroll</span>
          <div className="scrollLine" />
        </div>
      )}
    </section>
  )
}
