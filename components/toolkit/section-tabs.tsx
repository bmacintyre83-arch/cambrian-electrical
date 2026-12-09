'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { cn } from '@/lib/utils'

export type SectionLink = { id: string; title: string }

export type SectionNav = {
  sections: SectionLink[]
  activeId: string | null
  jumpTo: (id: string) => void
}

const GAP_BELOW_BAR = 16
const DESKTOP_OFFSET = 24
const MOBILE_BAR_SELECTOR = '[data-mobile-section-bar]'

function stickyOffset() {
  const bar = document.querySelector<HTMLElement>(MOBILE_BAR_SELECTOR)
  if (!bar || bar.getClientRects().length === 0) return DESKTOP_OFFSET
  const top = parseFloat(getComputedStyle(bar).top) || 0
  return top + bar.offsetHeight + GAP_BELOW_BAR
}

function findSections(container: HTMLElement, prefix: string): SectionLink[] {
  const targets = container.querySelectorAll<HTMLElement>('section > header > h3, [data-section-title]')
  const links: SectionLink[] = []
  targets.forEach((target) => {
    // Clipped browser-preview content must not be reachable through section links.
    if (target.closest('[data-tool-preview]')) return
    const explicitTitle = target.dataset.sectionTitle
    if (explicitTitle) {
      if (target.getClientRects().length === 0) return
      if (!target.id) target.id = `${prefix}-section-${links.length + 1}`
      links.push({ id: target.id, title: explicitTitle })
      return
    }
    const heading = target
    const section = heading.closest('section')
    if (!section) return
    // Only top-level panels that are currently visible (skip panels nested in other panels or hidden tab content).
    if (section.parentElement?.closest('section')) return
    if (section.getClientRects().length === 0) return
    if (!section.id) section.id = `${prefix}-section-${links.length + 1}`
    links.push({ id: section.id, title: heading.textContent?.trim() ?? '' })
  })
  return links
}

export function useSectionNav(toolId: string, containerRef: RefObject<HTMLElement | null>): SectionNav {
  const [sections, setSections] = useState<SectionLink[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const pendingJump = useRef<{ id: string; timer: number } | null>(null)

  useEffect(() => {
    const release = () => {
      if (!pendingJump.current) return
      window.clearTimeout(pendingJump.current.timer)
      pendingJump.current = null
    }
    window.addEventListener('scrollend', release)
    return () => {
      window.removeEventListener('scrollend', release)
      release()
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let frame = 0
    // null (not '') so an empty scan on a new tool still clears the previous tool's sections.
    let signature: string | null = null

    const scan = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const next = findSections(container, toolId)
        const nextSignature = next.map((s) => `${s.id}:${s.title}`).join('|')
        if (nextSignature !== signature) {
          signature = nextSignature
          setSections(next)
        }
      })
    }

    scan()
    const observer = new MutationObserver(scan)
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden', 'data-state', 'class'],
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [toolId, containerRef])

  useEffect(() => {
    if (sections.length < 2) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (pendingJump.current) return
        const offset = stickyOffset()
        let current = sections[0].id
        for (const { id } of sections) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top - offset - 8 <= 0) current = id
        }
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        setActiveId(atBottom ? sections[sections.length - 1].id : current)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelAnimationFrame(frame)
    }
  }, [sections])

  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (el instanceof HTMLDetailsElement) el.open = true
    el.style.scrollMarginTop = `${stickyOffset()}px`
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (pendingJump.current) window.clearTimeout(pendingJump.current.timer)
    // Fallback release for browsers without the scrollend event (e.g. older Safari).
    const timer = window.setTimeout(() => {
      pendingJump.current = null
    }, 1200)
    pendingJump.current = { id, timer }
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    setActiveId(id)
    const focusTarget = el.querySelector<HTMLElement>('header h3')
    if (focusTarget) {
      focusTarget.tabIndex = -1
      focusTarget.focus({ preventScroll: true })
    }
  }, [])

  return { sections: sections.length < 2 ? [] : sections, activeId, jumpTo }
}

export function MobileSectionBar({ nav }: { nav: SectionNav }) {
  const { sections, activeId, jumpTo } = nav
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar || !activeId || bar.getClientRects().length === 0) return
    const tab = bar.querySelector<HTMLElement>(`[data-section="${activeId}"]`)
    if (!tab) return
    bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' })
  }, [activeId])

  if (sections.length === 0) return null

  return (
    <nav
      data-mobile-section-bar
      aria-label="Sections on this page"
      className="sticky top-0 z-10 -mx-4 mb-6 border-b bg-background/95 backdrop-blur md:hidden"
    >
      <div ref={barRef} className="flex gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
        {sections.map((section) => {
          const active = section.id === activeId
          return (
            <button
              key={section.id}
              type="button"
              data-section={section.id}
              onClick={() => jumpTo(section.id)}
              aria-current={active ? 'location' : undefined}
              className={cn(
                'shrink-0 rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {section.title}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
