'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowRight, ArrowUp, Search } from 'lucide-react'
import { StudbudHomeLink } from '@/components/brand/studbud-home-link'
import { StudbudMark } from '@/components/brand/studbud-logo'
import { PLUMBING_GROUPS, PLUMBING_TOOLS, getPlumbingTool, type PlumbingTool, type PlumbingToolId } from '@/lib/plumbing/tools'
import { PlumbingNav, PlumbingTabBar, plumbingHref } from './plumbing-nav'
import { PlumbingSearch, type PlumbingSearchHandle } from './plumbing-search'
import { PlumbingSettings } from './plumbing-settings'
import { LIABILITY_NOTICE } from '@/lib/legal'
import { UsageAgreement } from '@/components/usage-agreement'
import { FlowVelocity } from './tools/flow-velocity'
import { DrainSlope } from './tools/drain-slope'
import { Offsets } from './tools/offsets'
import { PressureHead } from './tools/pressure-head'
import { FixtureUnits } from './tools/fixture-units'
import { WaterHeater } from './tools/water-heater'
import { PipeReference } from './tools/pipe-reference'
import { FittingsGuide } from './tools/fittings-guide'
import { CodeConcepts } from './tools/code-concepts'
import { PlumbingQuestions } from './tools/plumbing-questions'
import { CareerPath } from './tools/career-path'
import { PlumbingSafety } from './tools/plumbing-safety'
import { Backflow } from './tools/backflow'
import { TradeTools } from './tools/trade-tools'
import { JoiningMethods } from './tools/joining-methods'
import { GasSizing } from './tools/gas-sizing'
import { TrapsVenting } from './tools/traps-venting'
import { RoughIn } from './tools/rough-in'
import { Troubleshooting } from './tools/troubleshooting'
import { EmergencyResponse } from './tools/emergency-response'

const COMPONENTS: Record<PlumbingToolId, () => React.ReactNode> = {
  flow: FlowVelocity,
  slope: DrainSlope,
  offsets: Offsets,
  pressure: PressureHead,
  dfu: FixtureUnits,
  heater: WaterHeater,
  pipe: PipeReference,
  fittings: FittingsGuide,
  code: CodeConcepts,
  backflow: Backflow,
  tools: TradeTools,
  joining: JoiningMethods,
  questions: PlumbingQuestions,
  career: CareerPath,
  safety: PlumbingSafety,
  gas: GasSizing,
  traps: TrapsVenting,
  roughin: RoughIn,
  troubleshoot: Troubleshooting,
  emergency: EmergencyResponse,
}

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function readHash() {
  return window.location.hash.replace(/^#\/?/, '')
}

export function PlumbingShell() {
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => '')
  const tool = getPlumbingTool(hash)
  const searchRef = useRef<PlumbingSearchHandle>(null)

  const navigate = useCallback((id: PlumbingToolId) => {
    window.location.hash = plumbingHref(id)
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

  const index = PLUMBING_TOOLS.findIndex((t) => t.id === tool.id)
  const prev = index > 0 ? PLUMBING_TOOLS[index - 1] : null
  const next = index < PLUMBING_TOOLS.length - 1 ? PLUMBING_TOOLS[index + 1] : null
  const group = PLUMBING_GROUPS.find((g) => g.id === tool.group)
  const ToolSymbol = tool.symbol
  const ActiveTool = COMPONENTS[tool.id]
  const year = new Date().getFullYear()

  return (
    <div className="plumbing-kit min-h-dvh bg-background pb-[calc(4rem+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      <header className="brand-bar border-b border-primary-foreground/10 bg-primary pt-[env(safe-area-inset-top)] text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-[4.5rem] md:gap-6 md:px-6">
          <StudbudHomeLink className="group/brand flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:gap-6">
            <StudbudMark title="STUDBUD Apps" className="size-8 rounded-lg ring-1 ring-primary-foreground/20 transition-opacity group-hover/brand:opacity-85 md:size-9" />
            <span aria-hidden="true" className="h-8 w-px bg-primary-foreground/20" />
          </StudbudHomeLink>
          <a
            href={plumbingHref('flow')}
            className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- small static app icon */}
            <img
              src="/kits/plumbing-kit.png"
              alt=""
              width={44}
              height={44}
              className="size-10 shrink-0 rounded-xl shadow-sm transition-transform group-hover:-rotate-6 md:size-11"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-lg font-semibold leading-tight tracking-tight">
                Plumbing Kit
                <sup className="ml-0.5 align-super text-[10px] font-medium">
                  <abbr title="Trademark" className="no-underline">
                    {'™'}
                  </abbr>
                </sup>
              </span>
              <span className="truncate text-[11px] leading-tight text-primary-foreground/70">
                {`© ${year} STUDBUD Apps. All rights reserved.`}
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => searchRef.current?.open()}
            className="mx-auto hidden h-10 w-full max-w-md items-center gap-3 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-4 text-sm text-primary-foreground/75 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
            <span className="flex-1 truncate text-left">Find a calculator, fitting or topic</span>
            <kbd className="rounded-md border border-primary-foreground/20 px-1.5 py-0.5 font-mono text-[11px]">{'Ctrl K'}</kbd>
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <PlumbingSettings />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-6 md:py-10">
        <aside className="hidden md:sticky md:top-6 md:block md:max-h-[calc(100dvh-3rem)] md:w-64 md:shrink-0 md:self-start md:overflow-y-auto md:pb-6">
          <PlumbingNav active={tool.id} />
        </aside>

        {/* suppressHydrationWarning: password-manager extensions inject data-* attributes on form containers before hydration */}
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
              <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{tool.label}</h1>
              <p className="text-pretty leading-relaxed text-muted-foreground">{tool.subtitle}</p>
            </div>
          </div>

          <ActiveTool />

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
            {
              'A study and job-site companion for plumbing students, apprentices and licensed plumbers. Always confirm sizing and installation details against the plumbing code adopted where you work and the authority having jurisdiction.'
            }
          </p>
          <p>{LIABILITY_NOTICE}</p>
          <p className="font-medium text-foreground">{`© ${year} STUDBUD Apps. All rights reserved.`}</p>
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
              'Plumbing Kit™ and its logo are trademarks of STUDBUD Apps. No part of this application may be copied, reproduced or redistributed without written permission. Code names such as the IPC and UPC belong to their respective publishers.'
            }
          </p>
        </div>
      </footer>

      <UsageAgreement />
      <PlumbingSearch ref={searchRef} active={tool.id} onSelect={navigate} />
      <PlumbingTabBar active={tool.id} onSearch={() => searchRef.current?.open()} />
    </div>
  )
}

function PagerLink({ tool, direction }: { tool: PlumbingTool; direction: 'prev' | 'next' }) {
  const Symbol = tool.symbol
  const isNext = direction === 'next'
  return (
    <a
      href={plumbingHref(tool.id)}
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
