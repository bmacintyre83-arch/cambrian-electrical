'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { Check, Lock } from 'lucide-react'
import { FREE_TOOL_IDS, TOOL_HIGHLIGHTS, TOTAL_TOOLS, isFreeTool } from '@/lib/edition'
import { getTool, type ToolId } from '@/lib/tools'

// v2: the v1 flag was also set by copies installed straight from the website.
const STORE_APP_KEY = 'ekit_store_launch_v2'
const MICROSOFT_STORE_REFERRER = 'app-info://platform/microsoft-store'

export type TrialStoreLink = {
  id: string
  store: string
  href: string
  badge: { src: string; width: number; height: number; alt: string }
}

type EditionStatus = 'checking' | 'full' | 'preview'

type Edition = {
  status: EditionStatus
  storeLinks: TrialStoreLink[]
  isLocked: (id: ToolId) => boolean
}

const EditionContext = createContext<Edition>({
  status: 'full',
  storeLinks: [],
  isLocked: () => false,
})

export function useEdition() {
  return useContext(EditionContext)
}

// Paid store copies identify themselves on launch with a referrer a web page
// cannot set: Google Play's Trusted Web Activity sends android-app://<package>
// and the Microsoft Store PWA sends app-info://platform/microsoft-store.
// A copy installed from the browser's own "Install app" menu sends neither,
// so it stays on the preview.
function isStoreLaunch(androidPackage: string): boolean {
  const referrer = document.referrer
  if (referrer === MICROSOFT_STORE_REFERRER) return true
  return referrer.replace(/\/$/, '') === `android-app://${androidPackage}`
}

function readEdition(androidPackage: string): Exclude<EditionStatus, 'checking'> {
  try {
    if (localStorage.getItem(STORE_APP_KEY) === '1') return 'full'
    if (isStoreLaunch(androidPackage)) {
      localStorage.setItem(STORE_APP_KEY, '1')
      return 'full'
    }
    return 'preview'
  } catch {
    // Storage can be blocked (strict privacy modes); never lock a paid copy out then.
    return isStoreLaunch(androidPackage) ? 'full' : 'preview'
  }
}

export function TrialGuard({
  children,
  storeLinks,
  androidPackage,
}: {
  children: ReactNode
  storeLinks: TrialStoreLink[]
  androidPackage: string
}) {
  const [status, setStatus] = useState<EditionStatus>('checking')

  useEffect(() => {
    setStatus(readEdition(androidPackage))
  }, [androidPackage])

  const edition: Edition = {
    status,
    storeLinks,
    isLocked: (id) => status === 'preview' && !isFreeTool(id),
  }

  return (
    <EditionContext.Provider value={edition}>
      {status === 'preview' && <PreviewBanner />}
      {children}
    </EditionContext.Provider>
  )
}

function PreviewBanner() {
  return (
    <div role="status" className="border-b bg-card text-card-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-sm md:px-6">
        <p className="leading-relaxed">
          <strong className="font-semibold">Free browser preview:</strong>{' '}
          {`${FREE_TOOL_IDS.length} of ${TOTAL_TOOLS} tools unlocked.`}
        </p>
        <a
          href="#unlock"
          className="rounded-md font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {`Get all ${TOTAL_TOOLS} in the app`}
        </a>
      </div>
    </div>
  )
}

function StoreBadges({ storeLinks }: { storeLinks: TrialStoreLink[] }) {
  if (storeLinks.length === 0) return null
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {storeLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Image
              src={link.badge.src || '/placeholder.svg'}
              width={link.badge.width}
              height={link.badge.height}
              alt={`${link.badge.alt} (opens in a new tab)`}
              className="h-12 w-auto"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function LockedTool({ id }: { id: ToolId }) {
  const { storeLinks } = useEdition()
  const tool = getTool(id)
  const Symbol = tool.symbol
  const freeTools = FREE_TOOL_IDS.map(getTool)

  return (
    <section
      id="unlock"
      aria-labelledby="unlock-title"
      className="flex scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground"
    >
      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-start md:gap-8 md:p-8">
        <div className="flex size-20 shrink-0 items-center justify-center rounded-xl border bg-background text-primary [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:8px_8px]">
          <Symbol className="size-12" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              <Lock aria-hidden="true" className="size-3.5" />
              Included in the full app
            </p>
            <h2 id="unlock-title" className="text-balance text-2xl font-semibold tracking-tight">
              {`Unlock ${tool.label}`}
            </h2>
          </div>

          <ul className="flex flex-col gap-2.5">
            {TOOL_HIGHLIGHTS[id].map((point) => (
              <li key={point} className="flex items-start gap-3 leading-relaxed">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                <span className="text-pretty">{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t pt-5">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {`One purchase unlocks all ${TOTAL_TOOLS} tools. Works offline in the classroom, lab or on site, and includes all future updates.`}
            </p>
            {storeLinks.length > 0 ? (
              <StoreBadges storeLinks={storeLinks} />
            ) : (
              <p className="text-sm text-muted-foreground">Coming soon to Google Play and the Microsoft Store.</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t bg-background px-6 py-5 md:px-8">
        <p className="text-sm font-medium">Free to use in your browser</p>
        <ul className="flex flex-wrap gap-2">
          {freeTools.map((free) => {
            const FreeSymbol = free.symbol
            return (
              <li key={free.id}>
                <a
                  href={`#${free.id}`}
                  className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FreeSymbol className="size-4 shrink-0 text-primary" />
                  {free.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
