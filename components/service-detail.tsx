'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  Activity,
  BadgeCheck,
  Boxes,
  Check,
  FileText,
  Landmark,
  Search,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import type { ServicePageData } from '@/lib/services'
import { servicePages } from '@/lib/services'

const serviceIcons = [FileText, BadgeCheck, Landmark, Activity, UsersRound, Boxes, ShieldCheck, Search]

export function ServiceDetail({ service }: { service: ServicePageData }) {
  const serviceIndex = servicePages.findIndex((item) => item.slug === service.slug)
  const Icon = serviceIcons[serviceIndex]
  const otherServices = servicePages.filter((item) => item.slug !== service.slug)
  const [activeSection, setActiveSection] = useState('servicio-detalle')

  useEffect(() => {
    const sectionIds = ['servicio-detalle', 'alcance', 'dudas', 'mas-servicios']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id)
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, .01] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="site-shell service-page">
      <section className="service-detail-hero">
        <div className="service-detail-grid" aria-hidden="true" />
        <div className="service-detail-glow" aria-hidden="true" />
        <div className="service-detail-copy service-reveal">
          <p className="eyebrow"><span /> {service.eyebrow}</p>
          <h1>{service.headline}</h1>
          <p className="service-detail-intro">{service.intro}</p>
          <div className="hero-actions">
            <Link className="button button--orange" href="/contacto">Consultar este servicio <ArrowRight aria-hidden="true" /></Link>
            <a className="text-link" href="#servicio-detalle">Conocer más <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <div className="service-detail-art service-reveal" aria-hidden="true">
          <div className="service-detail-ring service-detail-ring--outer" />
          <div className="service-detail-ring service-detail-ring--inner" />
          <div className="service-detail-icon"><Icon /></div>
          <span className="service-detail-number">{service.number}</span>
          <p>Businessman<br /><strong>Advisor</strong></p>
        </div>
        <span className="service-detail-location">La Paz · Bolivia</span>
      </section>

      <nav className="service-page-nav" aria-label={`Secciones de ${service.title}`}>
        <span>{service.number} / Detalle</span>
        <a className={activeSection === 'servicio-detalle' ? 'is-active' : ''} aria-current={activeSection === 'servicio-detalle' ? 'location' : undefined} href="#servicio-detalle">El servicio</a>
        <a className={activeSection === 'alcance' ? 'is-active' : ''} aria-current={activeSection === 'alcance' ? 'location' : undefined} href="#alcance">Qué incluye</a>
        <a className={activeSection === 'dudas' ? 'is-active' : ''} aria-current={activeSection === 'dudas' ? 'location' : undefined} href="#dudas">Preguntas</a>
        <a className={activeSection === 'mas-servicios' ? 'is-active' : ''} aria-current={activeSection === 'mas-servicios' ? 'location' : undefined} href="#mas-servicios">Más soluciones</a>
      </nav>

      <section id="servicio-detalle" className="service-overview service-reveal">
        <div>
          <div className="section-label">/ {service.number} — El servicio</div>
          <h2>{service.overviewTitle}</h2>
        </div>
        <div className="service-overview-copy">
          <p>{service.overview}</p>
          <p>Cuéntanos tu situación. Revisaremos contigo los siguientes pasos y el alcance que puede tener la gestión.</p>
          <Link className="text-link text-link--dark" href="/contacto">Conversemos sobre tu caso <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="alcance" className="service-benefits">
        <div className="service-section-heading service-reveal">
          <div className="section-label">/ Alcance del servicio</div>
          <h2>Experiencia técnica.<br /><span>Soluciones concretas.</span></h2>
        </div>
        <div className="service-benefit-grid">
          {service.offerings.map((offering, index) => (
            <article className="service-benefit-card service-reveal" key={offering.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{offering.title}</h3>
              <p>{offering.text}</p>
              <Check aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section id="dudas" className="service-faq service-reveal">
        <div className="service-faq-heading">
          <div className="section-label">/ Dudas frecuentes</div>
          <h2>Respuestas<br /><span>claras.</span></h2>
          <p>¿Tienes otra pregunta? Estamos para ayudarte a entender qué sigue.</p>
          <Link className="text-link text-link--dark" href="/contacto">Hacer una consulta <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="faq-list">
          {service.faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question}>
              <summary><span className="faq-number">{String(index + 1).padStart(2, '0')}</span><span>{faq.question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
              <p><span>{faq.answer}</span></p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-more" id="mas-servicios">
        <div className="service-more-heading service-reveal">
          <div className="section-label">/ Más soluciones</div>
          <h2>Explora otros<br /><span>servicios.</span></h2>
        </div>
        <div className="service-more-links">
          {otherServices.map((item) => (
            <Link className="service-more-link service-reveal" href={`/servicios/${item.slug}`} key={item.slug}>
              <span>{item.number}</span><strong>{item.navLabel}</strong><ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="service-contact">
        <div className="section-label service-reveal">/ Un buen siguiente paso</div>
        <h2 className="service-reveal">Hablemos de<br /><span>lo que necesitas.</span></h2>
        <p className="service-reveal">Cuéntanos tu caso para conversar sobre el alcance de la gestión.</p>
        <Link className="button button--dark service-reveal" href="/contacto">Contactar a nuestro equipo <ArrowRight aria-hidden="true" /></Link>
      </section>

    </main>
  )
}
