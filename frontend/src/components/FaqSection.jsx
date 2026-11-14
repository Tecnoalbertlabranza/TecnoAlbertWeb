import React, { useState } from 'react'
import { FAQ_ITEMS } from '../data/siteData'

/**
 * Sección de Preguntas Frecuentes en formato acordeón editorial limpio.
 */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section className="faqSection">
      <div className="container">
        <div className="reveal sectionHeader">
          <span className="eyebrow">Dudas Frecuentes</span>
          <h2 className="sectionTitleCenter">
            Preguntas <em>Frecuentes</em>
          </h2>
          <p className="sectionSubCenter">
            Todo lo que necesitas saber antes de traer tu consola, PC de torre o laptop a
            revisión en Labranza.
          </p>
        </div>

        <div className="faqList">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={`faqItem reveal delay-${(idx % 4) + 1} ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  className="faqQuestion"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faqIcon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="faqAnswerWrap">
                  <p className="faqAnswer">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
