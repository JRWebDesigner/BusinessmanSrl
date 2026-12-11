'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function ScrollRevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    const revealSelector = '.scroll-reveal, .service-reveal, .contact-reveal'
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.18 },
    )

    const observe = (element: HTMLElement) => {
      const siblings = Array.from(element.parentElement?.children ?? [])
        .filter((sibling) => sibling.matches(revealSelector))
      const siblingIndex = siblings.indexOf(element)
      element.style.setProperty('--reveal-delay', `${Math.max(0, siblingIndex) * 90}ms`)
      observer.observe(element)
    }

    const observeNode = (node: Node) => {
      if (!(node instanceof HTMLElement)) return
      if (node.matches(revealSelector)) observe(node)
      node.querySelectorAll<HTMLElement>(revealSelector).forEach(observe)
    }

    document.querySelectorAll<HTMLElement>(revealSelector).forEach(observe)
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeNode))
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [pathname])

  return null
}
