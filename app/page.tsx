'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  Activity,
  BadgeCheck,
  Boxes,
  ChevronLeft,
  ChevronRight,
  FileText,
  Landmark,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import { office } from '@/lib/contact'
import { servicePages } from '@/lib/services'
import { HeroParticleField } from '@/components/hero-particle-field'

const serviceIcons = [FileText, BadgeCheck, Landmark, Activity, UsersRound, Boxes, ShieldCheck, Search]
const services = servicePages.map((service, index) => ({ ...service, icon: serviceIcons[index] }))

const teamStories = [
  {
    image: '/foto1.jpeg',
    alt: 'Personas colaborando alrededor de una mesa de trabajo',
    title: 'Experiencia en sectores regulados',
    text: 'La oferta de Businessman SRL abarca servicios para las industrias farmacéutica, cosmética y de dispositivos médicos.',
    area: 'Especialización sectorial',
  },
  {
    image: '/foto2.jpeg',
    alt: 'Equipo trabajando en conjunto en una oficina',
    title: 'Conocimiento regulatorio regional',
    text: 'Los servicios regulatorios publicados consideran autoridades y mercados de Bolivia, Perú y Chile.',
    area: 'Bolivia · Perú · Chile',
  },
  {
    image: '/foto3.jpeg',
    alt: 'Profesionales conversando en una reunión de trabajo',
    title: 'Un equipo de profesionales',
    text: 'La empresa destaca la experiencia profesional y la especialización en gestión regulatoria, calidad y vigilancia sanitaria.',
    area: 'Experiencia y conocimiento',
  },
]

const faqs = [
  {
    question: '¿Qué servicios ofrece Businessman SRL?',
    answer: 'La oferta publicada incluye traducciones técnico-científicas, gestión de calidad y certificaciones, asuntos regulatorios, farmacovigilancia y tecnovigilancia, selección de personal, importaciones y logística, representación e inteligencia regulatoria.',
  },
  {
    question: '¿Con qué sectores trabaja la empresa?',
    answer: 'La web oficial destaca los sectores farmacéutico, cosmético y de dispositivos médicos. También describe servicios relacionados con alimentos, logística y establecimientos productivos.',
  },
  {
    question: '¿En qué países tienen experiencia regulatoria?',
    answer: 'La información oficial menciona servicios y autoridades de Bolivia, Perú y Chile, además de gestiones internacionales según el servicio y el mercado.',
  },
  {
    question: '¿Puedo consultar antes de iniciar una gestión?',
    answer: 'Sí. Puedes escribir o llamar a la oficina para explicar qué necesitas y consultar el alcance del servicio correspondiente.',
  },
  {
    question: '¿Dónde está ubicada la oficina?',
    answer: 'La oficina se encuentra en la calle José María Camacho, Edif. Miguelina #1779, planta baja, oficina L4, en La Paz, Bolivia.',
  },
]

const heroSlides = [
  {
    eyebrow: 'Businessman SRL · La Paz, Bolivia',
    lead: 'Soluciones',
    highlight: 'integrales',
    ending: 'para crecer.',
    description: 'Asesoría especializada y gestión para simplificar procesos ante instituciones públicas y privadas.',
  },
  {
    eyebrow: 'Experiencia y conocimiento',
    lead: 'Gestión',
    highlight: 'regulatoria',
    ending: 'con rigor.',
    description: 'Experiencia en trámites ante AGEMED y acompañamiento técnico para sectores regulados.',
  },
  {
    eyebrow: 'Bolivia · Perú · Chile',
    lead: 'Asesoría',
    highlight: 'especializada',
    ending: 'con claridad.',
    description: 'Servicios regulatorios, de calidad, vigilancia sanitaria, traducción e importación para la industria.',
  },
]

const buildAnimatedLine = (text: string) =>
  text.split('').map((char, index) => {
    const isSpace = char === ' '
    const isPunctuation = /[.,!?;]/.test(char)
    const shiftX = `${(index % 2 === 0 ? -1 : 1) * (index + 1) * 5}px`
    const shiftY = `${(index % 3 === 0 ? -1 : 1) * (index + 1) * 10}px`
    const tilt = `${(index % 2 === 0 ? -1 : 1) * (13 + (index % 4) * 5)}deg`

    return (
      <span
        key={`${char}-${index}`}
        className="hero-char"
        style={{
          ['--char-shift-x' as string]: shiftX,
          ['--char-shift-y' as string]: shiftY,
          ['--char-tilt' as string]: tilt,
          ['--char-delay' as string]: `${index * 32}ms`,
          ...(isSpace
            ? { display: 'inline-block', minWidth: '0.38em' }
            : isPunctuation
              ? { marginRight: '0.06em' }
              : {}),
        }}
      >
        {isSpace ? '\u00A0' : char}
      </span>
    )
  })

const handleInteractivePointerMove = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType === 'touch') return

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  event.currentTarget.style.setProperty('--spotlight-x', `${x * 100}%`)
  event.currentTarget.style.setProperty('--spotlight-y', `${y * 100}%`)
  event.currentTarget.style.setProperty('--card-tilt-x', `${(x - .5) * 3}deg`)
  event.currentTarget.style.setProperty('--card-tilt-y', `${(.5 - y) * 3}deg`)
}

const resetInteractivePointer = (event: PointerEvent<HTMLElement>) => {
  event.currentTarget.style.setProperty('--spotlight-x', '50%')
  event.currentTarget.style.setProperty('--spotlight-y', '50%')
  event.currentTarget.style.setProperty('--card-tilt-x', '0deg')
  event.currentTarget.style.setProperty('--card-tilt-y', '0deg')
}

export default function Page() {
  const [scrollY, setScrollY] = useState(0)
  const [activeService, setActiveService] = useState(0)
  const [activeTeamStory, setActiveTeamStory] = useState(0)
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)
  const [heroAutoplay, setHeroAutoplay] = useState(true)
  const teamPointerStart = useRef<{ x: number; y: number } | null>(null)
  const serviceListRef = useRef<HTMLDivElement>(null)
  const [serviceScrollProgress, setServiceScrollProgress] = useState(0)

  const handleTeamPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target instanceof Element && event.target.closest('button, a')) return

    teamPointerStart.current = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleTeamPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = teamPointerStart.current
    teamPointerStart.current = null
    if (!start) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return

    setActiveTeamStory((current) =>
      (current + (deltaX < 0 ? 1 : -1) + teamStories.length) % teamStories.length,
    )
  }

  const navigateToService = (index: number) => {
    if (window.innerWidth <= 900) {
      const card = serviceListRef.current?.querySelector<HTMLElement>(`[data-service-index="${index}"]`)
      card?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      })
      return
    }

    const section = document.getElementById('servicios')
    if (!section) return
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    const travelDistance = section.offsetHeight - window.innerHeight
    const progress = index / services.length
    window.scrollTo({
      top: sectionTop + Math.max(0, travelDistance) * progress,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches || !heroAutoplay) return

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveHeroSlide((current) => (current + 1) % heroSlides.length)
      }
    }, 6500)

    return () => window.clearInterval(interval)
  }, [activeHeroSlide, heroAutoplay])

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY)
      const section = document.getElementById('servicios')
      if (!section || window.innerWidth <= 900) return
      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      const sequenceLength = Math.max(1, section.offsetHeight - window.innerHeight)
      const progress = Math.max(0, Math.min(0.999, (window.scrollY - sectionTop) / sequenceLength))
      setServiceScrollProgress(progress)
      setActiveService(Math.min(services.length - 1, Math.floor(progress * services.length)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const serviceList = document.querySelector<HTMLElement>('.service-list')
    if (!serviceList) return

    const updateActiveService = () => {
      if (window.innerWidth > 900) return

      const listCenter = serviceList.getBoundingClientRect().left + serviceList.clientWidth / 2
      let closestIndex = 0
      let closestDistance = Number.POSITIVE_INFINITY

      serviceList.querySelectorAll<HTMLElement>('[data-service-index]').forEach((card) => {
        const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2
        const distance = Math.abs(cardCenter - listCenter)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = Number(card.dataset.serviceIndex)
        }
      })

      setActiveService(closestIndex)
      setServiceScrollProgress((closestIndex + .5) / services.length)
    }

    serviceList.addEventListener('scroll', updateActiveService, { passive: true })
    window.addEventListener('resize', updateActiveService)
    updateActiveService()

    return () => {
      serviceList.removeEventListener('scroll', updateActiveService)
      window.removeEventListener('resize', updateActiveService)
    }
  }, [])

  useEffect(() => {
    const section = document.getElementById('proceso')
    const steps = Array.from(document.querySelectorAll<HTMLElement>('.process-copy li'))
    let frame = 0

    const updateCurrentStep = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight * .52
        const sectionBounds = section?.getBoundingClientRect()
        const sectionIsActive = Boolean(sectionBounds && sectionBounds.top < viewportCenter && sectionBounds.bottom > viewportCenter)
        let closestStep: HTMLElement | null = null
        let closestDistance = Number.POSITIVE_INFINITY

        if (sectionIsActive) {
          for (const step of steps) {
            const distance = Math.abs(step.getBoundingClientRect().top + step.offsetHeight / 2 - viewportCenter)
            if (distance < closestDistance) {
              closestDistance = distance
              closestStep = step
            }
          }
        }

        steps.forEach((step) => step.classList.toggle('is-current', step === closestStep))
      })
    }

    updateCurrentStep()
    window.addEventListener('scroll', updateCurrentStep, { passive: true })
    window.addEventListener('resize', updateCurrentStep)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateCurrentStep)
      window.removeEventListener('resize', updateCurrentStep)
    }
  }, [])

  const currentSlide = heroSlides[activeHeroSlide]
  const titleParts = {
    lead: buildAnimatedLine(currentSlide.lead),
    highlight: buildAnimatedLine(currentSlide.highlight),
    ending: buildAnimatedLine(currentSlide.ending),
  }

  return (
    <main className="site-shell">
      <section id="inicio" className="hero-section">
        <div className={`hero-backdrop hero-backdrop--${activeHeroSlide}`} aria-hidden="true" />
        <HeroParticleField />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow--one" aria-hidden="true" />
        <div className="hero-glow hero-glow--two" aria-hidden="true" />
        <div className="hero-copy reveal-up" aria-label="Presentación">
          <div key={activeHeroSlide} className="hero-message">
            <p className="eyebrow"><span /> {heroSlides[activeHeroSlide].eyebrow}</p>
            <h1 className="hero-title">
              <span className="hero-title-line">{titleParts.lead}</span>
              <em className="hero-title-line hero-title-line--highlight">{titleParts.highlight}</em>
              <span className="hero-title-line">{titleParts.ending}</span>
            </h1>
            <p className="hero-description">{heroSlides[activeHeroSlide].description}</p>
          </div>
          <div className="hero-actions">
            <a className="button button--orange" href="#contacto">Cuéntanos tu proyecto <ArrowRight aria-hidden="true" /></a>
            <a className="text-link" href="#servicios">Explorar servicios <ArrowDown aria-hidden="true" /></a>
          </div>
          <div className="hero-slider-controls" aria-label="Controles de la presentación">
            
            <div className="hero-slide-dots">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.eyebrow}
                  type="button"
                  className={`hero-slide-dot ${activeHeroSlide === index ? 'hero-slide-dot--active' : ''}`}
                  aria-label={`Mostrar presentación ${index + 1}: ${slide.eyebrow}`}
                  aria-current={activeHeroSlide === index ? 'true' : undefined}
                  onClick={() => setActiveHeroSlide(index)}
                />
              ))}
            </div>
            
          </div>
        </div>
        <div
          className="hero-orbit-scroll"
          style={{ transform: `translate3d(0, ${Math.min(scrollY * 0.12, 72)}px, 0) rotate(${Math.min(scrollY * 0.025, 12)}deg)` }}
          aria-hidden="true"
        >
          <div className="hero-orbit">
            <div className="orbit-ring orbit-ring--outer" />
            <div className="orbit-ring orbit-ring--inner" />
            <div className="orbit-card orbit-card--top"><ShieldCheck /><span>Asuntos<br />regulatorios</span></div>
            <div className="orbit-card orbit-card--right"><Boxes /><span>Importación<br />y logística</span></div>
            <div className="orbit-card orbit-card--bottom"><BadgeCheck /><span>Gestión de<br />calidad</span></div>
            <div className="orbit-card orbit-card--bottom--right"><Activity /><span>Vigilancia<br />sanitaria</span></div>
            <div className="orbit-core"><img src="/logor.png" alt="Businessman Advisor" /></div>
          </div>
        </div>
      </section>

      <section className="statement-section" id="nosotros">
        <div className="statement-layout">
          <h2 className="reveal-up">Asesoría experta.<br /><span>Gestión confiable.</span></h2>
          <div className="statement-body reveal-up">
            <p>Businessman SRL está ubicada en La Paz y nació con el propósito de brindar asesoramiento eficiente en trámites ante AGEMED. Su experiencia también acompaña a empresas en Bolivia y el exterior.</p>
            <a className="text-link text-link--dark" href="#mision-vision">Conoce nuestra misión y visión <ChevronRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="number-graphic" aria-hidden="true">01</div>
      </section>

      <section className="purpose-section" id="mision-vision">
        <article className="purpose-card interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}>
          <div className="section-label">/ Nuestra misión</div>
          <h2>Resolver necesidades.<br /><span>Hacer que los proyectos avancen.</span></h2>
          <p>Trabajar junto a nuestros clientes para ejecutar sus proyectos con eficiencia, optimizando tiempo y recursos y respetando los presupuestos acordados.</p>
        </article>
        <article className="purpose-card purpose-card--vision interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}>
          <div className="section-label">/ Nuestra visión</div>
          <h2>Ser un aliado<br /><span>de confianza.</span></h2>
          <p>Ser una empresa referente en consultoría y equipamiento para importadoras y distribuidoras de medicamentos, construyendo relaciones duraderas y generando valor en Bolivia y a nivel internacional.</p>
        </article>
      </section>

      <section className="services-section" id="servicios">
        <div className="services-intro">
          <h2>Soluciones<br /><span>integrales.</span></h2>
          <p>Conoce las áreas de especialidad que Businessman SRL presenta en su oferta oficial.</p>
          <div className="service-progress" aria-label={`Servicio ${activeService + 1} de ${services.length}`}>
            <span className="service-progress-count" aria-hidden="true">
              {String(activeService + 1).padStart(2, '0')} <b>/ {String(services.length).padStart(2, '0')}</b>
            </span>
            <div className="service-progress-track" aria-label="Navegar por servicios">
              <i style={{ '--service-progress': serviceScrollProgress } as CSSProperties} />
              {services.map(({ number, navLabel }, index) => (
                <button
                  type="button"
                  className={`service-progress-stop ${index === activeService ? 'service-progress-stop--active' : ''}`}
                  key={number}
                  style={{ '--stop-position': `${(index / (services.length - 1)) * 100}%` } as CSSProperties}
                  aria-label={`Ir a ${navLabel}`}
                  aria-current={index === activeService ? 'step' : undefined}
                  onClick={() => navigateToService(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="service-story">
          <div className="service-story-stage">
            <div className="service-editorial-track">
              {services.map(({ number, icon: Icon, slug, title, cardText }, index) => {
                const isActive = index === activeService

                return (
                  <Link
                    href={`/servicios/${slug}`}
                    className={`service-feature ${isActive ? 'service-feature--active' : ''}`}
                    key={number}
                    aria-hidden={!isActive}
                    tabIndex={isActive ? 0 : -1}
                    onPointerMove={handleInteractivePointerMove}
                    onPointerLeave={resetInteractivePointer}
                  >
                    <span className="service-feature-number" aria-hidden="true">{number}</span>
                    <div className="service-feature-icon"><Icon aria-hidden="true" /></div>
                    <div className="service-feature-copy">
                      <span className="service-feature-kicker">Área de especialidad <i /> {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                      <h3>{title}</h3>
                      <p>{cardText}</p>
                      <span className="service-feature-cta">Explorar servicio <ChevronRight aria-hidden="true" /></span>
                    </div>
                    <ArrowUpRight className="service-arrow" aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="service-list scroll-reveal" aria-label="Servicios disponibles" ref={serviceListRef}>
            {services.map(({ number, icon: Icon, slug, title, cardText }, index) => (
              <Link
                className={`service-row ${index === activeService ? 'service-row--active' : ''}`}
                href={`/servicios/${slug}`}
                key={number}
                data-service-index={index}
                style={{ '--service-card-delay': `${index * 70}ms` } as CSSProperties}
                onPointerMove={handleInteractivePointerMove}
                onPointerLeave={resetInteractivePointer}
              >
                <span className="service-number">{number}</span><div className="service-icon"><Icon aria-hidden="true" /></div><div className="service-copy"><h3>{title}</h3><p>{cardText}</p></div><ArrowUpRight className="service-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" id="proceso">
        <div className="process-visual interactive-card" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer} aria-hidden="true">
          <div className="process-orb process-orb--one" /><div className="process-orb process-orb--two" />
          <div className="process-panel"><Sparkles /><span>Tu próximo<br /><strong>paso</strong></span></div>
        </div>
        <div className="process-copy"><div className="section-label">/ Cómo trabajamos</div><h2>Experiencia<br /><span>al servicio</span> de tus proyectos.</h2><p>La empresa enfoca su trabajo en responder a las necesidades de sus clientes con experiencia y excelencia profesional.</p><ol><li><b>01</b><span>Asesoría especializada</span></li><li><b>02</b><span>Gestión eficiente de cada proyecto</span></li><li><b>03</b><span>Atención a tiempos y presupuestos acordados</span></li></ol></div>
      </section>

      <section className="team-section" id="equipo">
        <div className="team-heading scroll-reveal">
          <div>
            <div className="section-label">/ Experiencia y conocimiento</div>
            <h2>Un equipo profesional.<br /><span>En sectores regulados.</span></h2>
          </div>
          <p>Businessman SRL destaca su trayectoria en el sector salud y el trabajo con empresas de Bolivia y del exterior.</p>
        </div>
        <div
          className="team-carousel scroll-reveal"
          aria-label="Historias de experiencia del equipo"
          aria-roledescription="carrusel"
          onPointerDown={handleTeamPointerDown}
          onPointerUp={handleTeamPointerUp}
          onPointerCancel={() => { teamPointerStart.current = null }}
        >
          <div className="team-photo">
            <img
              key={teamStories[activeTeamStory].image}
              src={teamStories[activeTeamStory].image}
              alt={teamStories[activeTeamStory].alt}
            />
            <span className="team-photo-label">Imagen ilustrativa · Equipo profesional</span>
          </div>
          <div className="team-story interactive-card" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}>
            <div className="team-story-copy" key={activeTeamStory} aria-live="polite">
              <span className="team-story-count">{String(activeTeamStory + 1).padStart(2, '0')} / {String(teamStories.length).padStart(2, '0')}</span>
              <p className="team-story-area">{teamStories[activeTeamStory].area}</p>
              <h3>{teamStories[activeTeamStory].title}</h3>
              <p className="team-story-text">{teamStories[activeTeamStory].text}</p>
            </div>
            <div className="team-controls">
              <div className="team-dots" aria-label={`Historia ${activeTeamStory + 1} de ${teamStories.length}`}>
                {teamStories.map((story, index) => (
                  <button
                    key={story.area}
                    type="button"
                    className={`team-dot ${activeTeamStory === index ? 'team-dot--active' : ''}`}
                    aria-label={`Ver: ${story.title}`}
                    aria-current={activeTeamStory === index ? 'true' : undefined}
                    onClick={() => setActiveTeamStory(index)}
                  />
                ))}
              </div>
              <div className="team-arrows">
                <button
                  type="button"
                  aria-label="Historia anterior"
                  onClick={() => setActiveTeamStory((activeTeamStory - 1 + teamStories.length) % teamStories.length)}
                ><ChevronLeft aria-hidden="true" /></button>
                <button
                  type="button"
                  aria-label="Historia siguiente"
                  onClick={() => setActiveTeamStory((activeTeamStory + 1) % teamStories.length)}
                ><ChevronRight aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>
        <div className="company-values">
          <article className="interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}><span>01</span><h3>Experiencia y conocimiento</h3><p>Gestión de trámites ante AGEMED y otras instituciones.</p></article>
          <article className="interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}><span>02</span><h3>Eficiencia</h3><p>Optimización de etapas para cuidar tiempo y recursos.</p></article>
          <article className="interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}><span>03</span><h3>Asesoría personalizada</h3><p>Orientación adaptada a las necesidades de cada cliente.</p></article>
          <article className="interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}><span>04</span><h3>Confianza y transparencia</h3><p>Ética, claridad y responsabilidad durante el servicio.</p></article>
        </div>
      </section>

      <section className="faq-section" id="preguntas">
        <div className="faq-heading scroll-reveal">
          <div className="section-label">/ 05 — Resolvemos tus dudas</div>
          <h2>Preguntas<br /><span>frecuentes.</span></h2>
          <p>¿No encuentras tu respuesta? Cuéntanos qué necesitas y te orientamos.</p>
          <a className="text-link text-link--dark" href="#contacto">Hacer una consulta <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="faq-list">
          {faqs.map(({ question, answer }, index) => (
            <details className="faq-item scroll-reveal" key={question}>
              <summary><span className="faq-number">{String(index + 1).padStart(2, '0')}</span><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
              <p><span>{answer}</span></p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-location-section" id="ubicacion">
        <div className="home-location-copy scroll-reveal">
          <div className="section-label">/ 06 — Visítanos</div>
          <h2>Estamos cerca.<br /><span>Hablemos en persona.</span></h2>
          <p>Visítanos en nuestra oficina en La Paz o contáctanos por teléfono y correo electrónico.</p>
          <address>{office.address}</address>
          <a className="button button--dark" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapSearch)}`} target="_blank" rel="noreferrer">
            Ver ubicación en Google Maps <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="home-location-map interactive-card scroll-reveal" onPointerMove={handleInteractivePointerMove} onPointerLeave={resetInteractivePointer}>
          <iframe
            title="Mapa de la oficina de Businessman SRL en La Paz"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapSearch)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapSearch)}`} target="_blank" rel="noreferrer">
            <span>La Paz · Bolivia</span><span>Abrir indicaciones <ArrowRight aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-inner"><div className="section-label">/ 07 — Hablemos</div><h2>Tu siguiente gran paso<br /><span>empieza aquí.</span></h2><p>Cuéntanos qué necesitas. Te responderemos con claridad, sin vueltas.</p><Link className="button button--dark" href="/contacto">Ir a la página de contacto <ArrowRight aria-hidden="true" /></Link><div className="contact-details"><a href={`https://wa.me/${office.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp {office.phone}</a><a href={`mailto:${office.email}`}>{office.email}</a></div></div>
      </section>

    </main>
  )
}

function ArrowUpRight(props: React.ComponentProps<typeof ArrowRight>) {
  return <ArrowRight {...props} className={`${props.className ?? ''} arrow-up-right`} />
}
