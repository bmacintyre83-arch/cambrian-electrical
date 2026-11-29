'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SectionNav } from './section-tabs'
import { useEdition } from './trial-guard'
import { TOOL_GROUPS, TOOLS, type ToolId } from '@/lib/tools'

export function toolHref(id: ToolId) {
  return `#${id}`
}

type GroupId = (typeof TOOL_GROUPS)[number]['id']

function SubSectionList({ nav, toolLabel }: { nav: SectionNav; toolLabel: string }) {
  const { sections, activeId, jumpTo } = nav
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    const scroller = list?.closest('aside')
    if (!list || !scroller || !activeId) return
    const item = list.querySelector<HTMLElement>(`[data-section="${activeId}"]`)
    if (!item) return
    const itemTop = item.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
    const visibleTop = scroller.scrollTop
    const visibleBottom = visibleTop + scroller.clientHeight
    if (itemTop < visibleTop + 40 || itemTop + item.offsetHeight > visibleBottom - 40) {
      scroller.scrollTo({ top: itemTop - scroller.clientHeight / 2, behavior: 'smooth' })
    }
  }, [activeId])

  return (
    <ul ref={listRef} aria-label={`${toolLabel} sections`} className="ml-8 mt-1 mb-2 flex flex-col border-l border-border">
      {sections.map((section) => {
        const current = section.id === activeId
        return (
          <li key={section.id}>
            <button
              type="button"
              data-section={section.id}
              onClick={() => jumpTo(section.id)}
              aria-current={current ? 'location' : undefined}
              className={cn(
                '-ml-px flex w-full border-l-2 py-1.5 pr-2 pl-3 text-left text-[13px] leading-snug transition-colors pointer-coarse:py-2.5',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                current
                  ? 'border-accent font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
              )}
            >
              <span className="text-pretty">{section.title}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export function ToolNav({ active, sectionNav }: { active: ToolId; sectionNav?: SectionNav }) {
  const { isLocked } = useEdition()
  const activeGroup = TOOLS.find((t) => t.id === active)?.group
  const [collapsed, setCollapsed] = useState<Set<GroupId>>(() => new Set())
  const [lastActive, setLastActive] = useState(active)
  const [sectionsOpen, setSectionsOpen] = useState(true)

  if (active !== lastActive) {
    setLastActive(active)
    setSectionsOpen(true)
    if (activeGroup && collapsed.has(activeGroup)) {
      const next = new Set(collapsed)
      next.delete(activeGroup)
      setCollapsed(next)
    }
  }

  const toggle = (id: GroupId) => {
    const next = new Set(collapsed)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setCollapsed(next)
  }

  const allCollapsed = collapsed.size === TOOL_GROUPS.length
  const toggleAll = () => setCollapsed(allCollapsed ? new Set() : new Set(TOOL_GROUPS.map((g) => g.id)))

  return (
    <nav aria-label="Tools" className="flex flex-col gap-4">
      <div className="flex justify-end px-3">
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-md px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {allCollapsed ? 'Expand all' : 'Collapse all'}
        </button>
      </div>

      {TOOL_GROUPS.map((group) => {
        const tools = TOOLS.filter((t) => t.group === group.id)
        const isOpen = !collapsed.has(group.id)
        const listId = `nav-group-${group.id}`
        const holdsActive = group.id === activeGroup
        return (
          <div key={group.id} className="flex flex-col gap-2">
            <h2>
              <button
                type="button"
                onClick={() => toggle(group.id)}
                aria-expanded={isOpen}
                aria-controls={listId}
                className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-1.5 text-left font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:py-2.5"
              >
                <span className="flex items-center gap-2">
                  {group.label}
                  {!isOpen && (
                    <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] tracking-normal text-muted-foreground">
                      {tools.length}
                      <span className="sr-only"> tools</span>
                    </span>
                  )}
                  {!isOpen && holdsActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn('size-4 shrink-0 transition-transform motion-reduce:transition-none', !isOpen && '-rotate-90')}
                />
              </button>
            </h2>
            <ul id={listId} hidden={!isOpen} className="relative ml-3 flex flex-col border-l-2 border-primary/15">
              {tools.map((t) => {
                const Symbol = t.symbol
                const selected = t.id === active
                const hasSections = selected && !!sectionNav && sectionNav.sections.length > 0
                const subListId = `nav-sections-${t.id}`
                return (
                  <li key={t.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-1/2 -left-[5px] size-2 -translate-y-1/2 rounded-full border-2 border-background',
                        selected ? 'bg-accent ring-2 ring-primary' : 'bg-primary/25',
                      )}
                    />
                    <a
                      href={toolHref(t.id)}
                      aria-current={selected ? 'page' : undefined}
                      aria-expanded={hasSections ? sectionsOpen : undefined}
                      aria-controls={hasSections ? subListId : undefined}
                      onClick={(e) => {
                        if (!hasSections) return
                        e.preventDefault()
                        setSectionsOpen((open) => !open)
                      }}
                      className={cn(
                        'ml-3 flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        selected ? 'bg-card text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      <Symbol className={cn('size-6 shrink-0', selected ? 'text-primary' : 'text-current')} />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium">{t.label}</span>
                        <span className="truncate text-xs text-muted-foreground">{t.blurb}</span>
                      </span>
                      {isLocked(t.id) && (
                        <Lock aria-label="Full app only" className="size-3.5 shrink-0 text-muted-foreground" />
                      )}
                      {hasSections && (
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            'size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none',
                            !sectionsOpen && '-rotate-90',
                          )}
                        />
                      )}
                    </a>
                    {hasSections && sectionsOpen && sectionNav && (
                      <div id={subListId}>
                        <SubSectionList nav={sectionNav} toolLabel={t.label} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}
