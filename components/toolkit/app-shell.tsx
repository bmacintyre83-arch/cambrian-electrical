'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUp, Search } from 'lucide-react'
import { StudbudHomeLink } from '@/components/brand/studbud-home-link'
import { StudbudMark } from '@/components/brand/studbud-logo'
import dynamic from 'next/dynamic'
import { MobileTabBar } from './mobile-tab-bar'
import { OfflineSupport } from './install-app'
import { SettingsMenu } from './settings-menu'
import { ToolNav, toolHref } from './tool-nav'
import { ToolSearch, type ToolSearchHandle } from './tool-search'
import { MobileSectionBar, useSectionNav } from './section-tabs'
import { LockedTool, ToolPreview, useEdition } from './trial-guard'
import { TOOL_GROUPS, TOOLS, getTool, type ToolId } from '@/lib/tools'
import { LIABILITY_NOTICE } from '@/lib/legal'
import { UsageAgreement } from '@/components/usage-agreement'

// Loaded on demand so the browser preview never downloads the paid tools.
const TextbookGuide = dynamic(() => import('./textbook-guide').then((m) => m.TextbookGuide))

const COMPONENTS: Record<Exclude<ToolId, 'textbook'>, React.ComponentType> = {
  ohms: dynamic(() => import('./ohms-law').then((m) => m.OhmsLaw)),
  math: dynamic(() => import('./electrical-math').then((m) => m.ElectricalMath)),
  resistor: dynamic(() => import('./resistor-code').then((m) => m.ResistorCode)),
  networks: dynamic(() => import('./series-parallel').then((m) => m.SeriesParallel)),
  ac: dynamic(() => import('./ac-circuits').then((m) => m.AcCircuits)),
  residential: dynamic(() => import('./residential-wiring').then((m) => m.ResidentialWiring)),
  conduit: dynamic(() => import('./conduit-bending').then((m) => m.ConduitBending)),
  cec: dynamic(() => import('./cec-reference').then((m) => m.CecReference)),
  nec: dynamic(() => import('./nec-reference').then((m) => m.NecReference)),
  formulas: dynamic(() => import('./formula-sheet').then((m) => m.FormulaSheet)),
  symbols: dynamic(() => import('./symbols-reference').then((m) => m.SymbolsReference)),
  autocad: dynamic(() => import('./autocad-electrical').then((m) => m.AutocadElectrical)),
  questions: dynamic(() => import('./study-questions').then((m) => m.StudyQuestions)),
  habits: dynamic(() => import('./habits').then((m) => m.Habits)),
  safety: dynamic(() => import('./electrical-safety').then((m) => m.ElectricalSafety)),
}

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function readHash() {
  return window.location.hash.replace(/^#\/?/, '')
}

export function AppShell() {
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => '')
  const tool = getTool(hash)
  const searchRef = useRef<ToolSearchHandle>(null)
  const toolRef = useRef<HTMLDivElement>(null)
  const edition = useEdition()
  const allSections = useSectionNav(tool.id, toolRef)
  // Preview tools are clipped, so their section links would point at hidden content.
  const sectionNav = edition.status === 'full' ? allSections : undefined

  const navigate = useCallback((id: ToolId) => {
    window.location.hash = toolHref(id)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tool.id])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const index = TOOLS.findIndex((t) => t.id === tool.id)
  const prev = index > 0 ? TOOLS[index - 1] : null
  const next = index < TOOLS.length - 1 ? TOOLS[index + 1] : null
  const group = TOOL_GROUPS.find((g) => g.id === tool.group)
  const ToolSymbol = tool.symbol

  return (
    <div className="min-h-dvh bg-background pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <header className="brand-bar border-b border-primary-foreground/10 bg-primary pt-[env(safe-area-inset-top)] text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-[4.5rem] md:gap-6 md:px-6">
          <StudbudHomeLink className="group/brand flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:gap-6">
            <StudbudMark title="STUDBUD Apps" className="size-8 rounded-lg ring-1 ring-primary-foreground/20 transition-opacity group-hover/brand:opacity-85 md:size-9" />
            <span aria-hidden="true" className="h-8 w-px bg-primary-foreground/20" />
          </StudbudHomeLink>
          <a
            href={toolHref('ohms')}
            className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static brand SVG */}
            <img
              src="/icon.svg"
              alt=""
              width={44}
              height={44}
              className="size-10 shrink-0 rounded-xl shadow-sm transition-transform group-hover:-rotate-6 md:size-11"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-lg font-semibold leading-tight tracking-tight">
                Electrical Kit
                <sup className="ml-0.5 align-super text-[10px] font-medium">
                  <abbr title="Trademark" className="no-underline">
                    {'™'}
                  </abbr>
                </sup>
              </span>
              <span className="truncate text-[11px] leading-tight text-primary-foreground/70">
                {`© ${new Date().getFullYear()} STUDBUD Apps. All rights reserved.`}
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => searchRef.current?.open()}
            className="mx-auto hidden h-10 w-full max-w-md items-center gap-3 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-4 text-sm text-primary-foreground/75 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
            <span className="flex-1 truncate text-left">Find a tool, formula or topic</span>
            <kbd className="rounded-md border border-primary-foreground/20 px-1.5 py-0.5 font-mono text-[11px]">{'Ctrl K'}</kbd>
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <OfflineSupport />
            <SettingsMenu />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-6 md:py-10">
        <aside className="hidden md:sticky md:top-6 md:block md:max-h-[calc(100dvh-3rem)] md:w-64 md:shrink-0 md:self-start md:overflow-y-auto md:pb-6">
          <ToolNav active={tool.id} sectionNav={sectionNav} />
        </aside>

        {/* suppressHydrationWarning: password-manager extensions (e.g. Proton Pass) inject data-* attributes on form containers before hydration */}
        <main className="min-w-0 flex-1" suppressHydrationWarning>
          <div className="mb-6 flex items-stretch overflow-hidden rounded-xl border bg-card">
            <div className="hidden w-24 shrink-0 items-center justify-center border-r bg-background text-primary [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:8px_8px] sm:flex">
              <ToolSymbol className="size-14" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1 p-4 md:p-5">
              <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>{group?.label}</li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-foreground">
                    {tool.label}
                  </li>
                </ol>
              </nav>
              <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                {'title' in tool ? tool.title : tool.label}
              </h1>
              <p className="text-pretty text-muted-foreground">{'subtitle' in tool ? tool.subtitle : tool.blurb}</p>
            </div>
          </div>

            {sectionNav && <MobileSectionBar nav={sectionNav} />}

            <div ref={toolRef}>
              <ActiveTool id={tool.id} onOpenTool={navigate} />
            </div>


          <nav aria-label="Previous and next tool" className="mt-10 grid grid-cols-2 gap-3 border-t pt-6">
            {prev ? <PagerLink tool={prev} direction="prev" /> : <span />}
            {next ? <PagerLink tool={next} direction="next" /> : <span />}
          </nav>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
              Back to Top
            </button>
          </div>
        </main>
      </div>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs leading-relaxed text-muted-foreground md:px-6">
          <p>
            {'A study companion for EET students. Always verify results against your course notes and lab instructions.'}
          </p>
          <p>{LIABILITY_NOTICE}</p>
  <p className="font-medium text-foreground">
  {`© ${new Date().getFullYear()} STUDBUD Apps. All rights reserved.`}
  </p>
  <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-2">
  <a href="/privacy" className="font-medium text-primary underline underline-offset-4">
  Privacy Policy
  </a>
  <a href="/terms" className="font-medium text-primary underline underline-offset-4">
  Terms of Use
  </a>
  <a href="/support" className="font-medium text-primary underline underline-offset-4">
  Support
  </a>
  </nav>
          <p>
            {
              'Electrical Kit™ and its logo are trademarks of STUDBUD Apps. No part of this application may be copied, reproduced or redistributed without written permission. Other product names, such as AutoCAD® Electrical, are trademarks of their respective owners.'
            }
          </p>
        </div>
      </footer>

      <UsageAgreement />
      <ToolSearch ref={searchRef} active={tool.id} onSelect={navigate} />
      <MobileTabBar active={tool.id} onSearch={() => searchRef.current?.open()} />
    </div>
  )
}

function ActiveTool({ id, onOpenTool }: { id: ToolId; onOpenTool: (id: ToolId) => void }) {
  const edition = useEdition()
  if (edition.status === 'checking') return null
  if (edition.isLocked(id)) {
    return (
      <div className="flex flex-col gap-6">
        <ToolPreview id={id} />
        <LockedTool id={id} />
      </div>
    )
  }
  if (id === 'textbook') return <TextbookGuide onOpenTool={onOpenTool} />
  const Component = COMPONENTS[id]
  return <Component />
}

function PagerLink({ tool, direction }: { tool: (typeof TOOLS)[number]; direction: 'prev' | 'next' }) {
  const Symbol = tool.symbol
  const isNext = direction === 'next'
  return (
    <a
      href={toolHref(tool.id)}
      className={`group flex min-w-0 items-center gap-3 rounded-xl border bg-card p-3 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-4 ${isNext ? 'flex-row-reverse text-right' : ''}`}
    >
      {isNext ? (
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
      ) : (
        <ArrowLeft aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
      )}
      <Symbol className="hidden size-7 shrink-0 text-primary sm:block" />
      <span className="flex min-w-0 flex-col">
        <span className="text-xs text-muted-foreground">{isNext ? 'Next' : 'Previous'}</span>
        <span className="truncate text-sm font-medium">{tool.label}</span>
      </span>
    </a>
  )
}
