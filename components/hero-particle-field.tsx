'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  phase: number
  size: number
}

export function HeroParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const section = canvas?.closest<HTMLElement>('.hero-section')
    if (!canvas || !context || !section) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, active: false }
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0

    const resize = () => {
      const bounds = section.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      particles = Array.from({ length: width < 640 ? 24 : 52 }, () => ({
        x: .42 + Math.random() * .58,
        y: .04 + Math.random() * .92,
        phase: Math.random() * Math.PI * 2,
        size: .7 + Math.random() * 1.6,
      }))
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const darkMode = document.documentElement.dataset.theme === 'dark'
      const color = darkMode ? '255, 179, 77' : '180, 91, 20'
      const pointerX = pointer.x * width
      const pointerY = pointer.y * height
      if (pointer.active && !motionPreference.matches) {
        const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 190)
        glow.addColorStop(0, `rgba(${color}, .12)`)
        glow.addColorStop(1, `rgba(${color}, 0)`)
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      }

      const positions = particles.map((particle) => {
        let x = particle.x * width + Math.sin(time * .00018 + particle.phase) * 11
        let y = particle.y * height + Math.cos(time * .00014 + particle.phase) * 13

        if (pointer.active && !motionPreference.matches) {
          const dx = x - pointerX
          const dy = y - pointerY
          const distance = Math.hypot(dx, dy)
          if (distance > 0 && distance < 145) {
            const force = (145 - distance) / 145
            x += (dx / distance) * force * 24
            y += (dy / distance) * force * 24
          }
        }

        return { x, y, size: particle.size }
      })

      for (let index = 0; index < positions.length; index += 1) {
        const point = positions[index]
        for (let nextIndex = index + 1; nextIndex < positions.length; nextIndex += 1) {
          const nextPoint = positions[nextIndex]
          const distance = Math.hypot(point.x - nextPoint.x, point.y - nextPoint.y)
          if (distance > 105) continue

          context.beginPath()
          context.moveTo(point.x, point.y)
          context.lineTo(nextPoint.x, nextPoint.y)
          context.strokeStyle = `rgba(${color}, ${(1 - distance / 105) * .24})`
          context.lineWidth = .7
          context.stroke()
        }

        context.beginPath()
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2)
        context.fillStyle = `rgba(${color}, .76)`
        context.shadowBlur = 12
        context.shadowColor = `rgba(${color}, .66)`
        context.fill()
        context.shadowBlur = 0
      }

      if (!motionPreference.matches) frame = window.requestAnimationFrame(draw)
    }

    const updatePointer = (event: PointerEvent) => {
      const bounds = section.getBoundingClientRect()
      pointer.x = (event.clientX - bounds.left) / bounds.width
      pointer.y = (event.clientY - bounds.top) / bounds.height
      pointer.active = true
    }
    const clearPointer = () => {
      pointer.active = false
    }
    const handleResize = () => {
      resize()
      if (motionPreference.matches) draw(performance.now())
    }
    const handleMotionChange = () => {
      window.cancelAnimationFrame(frame)
      resize()
      draw(performance.now())
    }

    resize()
    draw(0)
    section.addEventListener('pointermove', updatePointer, { passive: true })
    section.addEventListener('pointerleave', clearPointer)
    window.addEventListener('resize', handleResize)
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      window.cancelAnimationFrame(frame)
      section.removeEventListener('pointermove', updatePointer)
      section.removeEventListener('pointerleave', clearPointer)
      window.removeEventListener('resize', handleResize)
      motionPreference.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return <canvas className="hero-particle-field" ref={canvasRef} aria-hidden="true" />
}
