'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowRight, ArrowUp, Search } from 'lucide-react'
import { StudbudHomeLink } from '@/components/brand/studbud-home-link'
import { StudbudMark } from '@/components/brand/studbud-logo'
import { PlumbingSettings } from '@/components/plumbing/plumbing-settings'
import { ELECTRICAL_KIT, ROOT_DOMAIN, kitUrl } from '@/lib/kits'
import { TRADE_GROUPS, getTradeKit, getTradeTool, toolHref, type TradeTool } from '@/lib/trade-kits'
import { KitNav, KitTabBar } from './kit-nav'
import { KitSearch, type KitSearchHandle } from './kit-search'
import { PlannedTool } from './planned-tool'
import { CalcTool } from './calc-tool'
import { getTradeCalc } from '@/lib/trade-calcs'
import { LIABILITY_NOTICE } from '@/lib/legal'
import { UsageAgreement } from '@/components/usage-agreement'

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function readHash() {
  return window.location.hash.replace(/^#\/?/, '')
}

const noopSubscribe = () => () => {}

// On the live domain the Electrical Kit page lives on its own subdomain; previews use the path.
function electricalKitHref() {
  const host = window.location.hostname.toLowerCase()
  const onLiveDomain = host === ROOT_DOMAIN || host.endsWith(`.${ROOT_DOMAIN}`)
  return `${onLiveDomain ? kitUrl(ELECTRICAL_KIT.slug) : `/${ELECTRICAL_KIT.slug}`}#electrical`
}

export function TradeKitShell({ slug }: { slug: string }) {
  const kit = getTradeKit(slug)
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => '')
  const electricalHref = useSyncExternalStore(noopSubscribe, electricalKitHref, () => `/${ELECTRICAL_KIT.slug}#electrical`)
  const searchRef = useRef<KitSearchHandle>(null)

  const navigate = useCallback((id: string) => {
    window.location.hash = toolHref(id)
  }, [])

  const toolId = kit ? getTradeTool(kit, hash).id : ''
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [toolId])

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

  if (!kit) return null

  const tool = getTradeTool(kit, hash)
  const index = kit.tools.findIndex((t) => t.id === tool.id)
  const prev = index > 0 ? kit.tools[index - 1] : null
  const next = index < kit.tools.length - 1 ? kit.tools[index + 1] : null
  const group = TRADE_GROUPS.find((g) => g.id === tool.group)
  const ToolIcon = tool.icon
  const calc = getTradeCalc(kit.slug, tool.id)
  const year = new Date().getFullYear()

  return (
    <div className={`${kit.themeClass} min-h-dvh bg-background pb-[calc(4rem+env(safe-area-inset-bottom))] text-foreground md:pb-0`}>
      <header className="brand-bar border-b border-primary-foreground/10 bg-primary pt-[env(safe-area-inset-top)] text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-[4.5rem] md:gap-6 md:px-6">
          <StudbudHomeLink className="group/brand flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:gap-6">
            <StudbudMark title="STUDBUD Apps" className="size-8 rounded-lg ring-1 ring-primary-foreground/20 transition-opacity group-hover/brand:opacity-85 md:size-9" />
            <span aria-hidden="true" className="h-8 w-px bg-primary-foreground/20" />
          </StudbudHomeLink>
          <a
            href={toolHref(kit.tools[0].id)}
            className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- small static app icon */}
            <img
              src={kit.icon}
              alt=""
              width={44}
              height={44}
              className="size-10 shrink-0 rounded-xl shadow-sm transition-transform group-hover:-rotate-6 md:size-11"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-lg font-semibold leading-tight tracking-tight">
                {kit.name}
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
            <span className="flex-1 truncate text-left">Find a tool or topic</span>
            <kbd className="rounded-md border border-primary-foreground/20 px-1.5 py-0.5 font-mono text-[11px]">{'Ctrl K'}</kbd>
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <PlumbingSettings />
          </div>
        </div>
      </header>

      <div className="border-b bg-accent/15">
        <p className="mx-auto max-w-7xl px-4 py-2 text-sm leading-relaxed md:px-6">
          <span className="mr-2 rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-foreground">
            In development
          </span>
          {`${kit.name} is being built now. `}
          <a href={electricalHref} className="font-medium text-primary underline underline-offset-4">
            Electrical Kit is available today
          </a>
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-6 md:py-10">
        <aside className="hidden md:sticky md:top-6 md:block md:max-h-[calc(100dvh-3rem)] md:w-64 md:shrink-0 md:self-start md:overflow-y-auto md:pb-6">
          <KitNav kit={kit} active={tool.id} />
        </aside>

        <main className="min-w-0 flex-1" suppressHydrationWarning>
          <div className="mb-6 flex items-stretch overflow-hidden rounded-xl border bg-card">
            <div className="hidden w-24 shrink-0 items-center justify-center border-r bg-background text-primary [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:8px_8px] sm:flex">
              <ToolIcon aria-hidden="true" strokeWidth={1.4} className="size-12" />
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
              <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{tool.label}</h1>
              <p className="text-pretty leading-relaxed text-muted-foreground">{tool.subtitle}</p>
            </div>
          </div>

          {calc ? <CalcTool key={`${kit.slug}:${tool.id}`} calc={calc} /> : <PlannedTool tool={tool} />}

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
          <p>{`A study and job-site companion for ${kit.audience}. ${kit.disclaimer}`}</p>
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
            {`${kit.name}™ and its logo are trademarks of STUDBUD Apps. No part of this application may be copied, reproduced or redistributed without written permission.`}
          </p>
        </div>
      </footer>

      <UsageAgreement />
      <KitSearch ref={searchRef} kit={kit} active={tool.id} onSelect={navigate} />
      <KitTabBar kit={kit} active={tool.id} onSearch={() => searchRef.current?.open()} />
    </div>
  )
}

function PagerLink({ tool, direction }: { tool: TradeTool; direction: 'prev' | 'next' }) {
  const Icon = tool.icon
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
      <Icon aria-hidden="true" strokeWidth={1.6} className="hidden size-6 shrink-0 text-primary sm:block" />
      <span className="flex min-w-0 flex-col">
        <span className="text-xs text-muted-foreground">{isNext ? 'Next' : 'Previous'}</span>
        <span className="truncate text-sm font-medium">{tool.label}</span>
      </span>
    </a>
  )
}
