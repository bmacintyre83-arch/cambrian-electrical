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
  platform: DevicePlatform
  installed: boolean
  isLocked: (id: ToolId) => boolean
}

const EditionContext = createContext<Edition>({
  status: 'full',
  storeLinks: [],
  platform: 'other',
  installed: false,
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

function rememberStoreCopy() {
  try {
    localStorage.setItem(STORE_APP_KEY, '1')
  } catch {}
}

function hasStoreFlag() {
  try {
    return localStorage.getItem(STORE_APP_KEY) === '1'
  } catch {
    return false
  }
}

function readEdition(androidPackage: string): Exclude<EditionStatus, 'checking'> {
  if (hasStoreFlag()) return 'full'
  if (isStoreLaunch(androidPackage)) {
    rememberStoreCopy()
    return 'full'
  }
  return 'preview'
}

type DigitalGoodsWindow = Window & { getDigitalGoodsService?: (provider: string) => Promise<unknown> }

// Second signal for Windows: Edge only exposes Microsoft Store billing to apps the
// Store installed, so it still recognises a paid copy whose launch referrer was lost.
async function isMicrosoftStoreInstall(): Promise<boolean> {
  const getService = (window as DigitalGoodsWindow).getDigitalGoodsService
  if (typeof getService !== 'function') return false
  try {
    return Boolean(await getService.call(window, 'https://store.microsoft.com/billing'))
  } catch {
    return false
  }
}

export type DevicePlatform = 'windows' | 'android' | 'other'

function detectPlatform(): DevicePlatform {
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return 'android'
  if (/Windows/i.test(ua)) return 'windows'
  return 'other'
}

const PLATFORM_STORE: Record<Exclude<DevicePlatform, 'other'>, string> = {
  windows: 'microsoft-store',
  android: 'google-play',
}

// Show the store for this device first, and only that store inside an installed app.
function orderStoreLinks(links: TrialStoreLink[], platform: DevicePlatform, installed: boolean) {
  if (platform === 'other') return links
  const preferred = PLATFORM_STORE[platform]
  const match = links.filter((link) => link.id === preferred)
  if (installed && match.length > 0) return match
  return [...match, ...links.filter((link) => link.id !== preferred)]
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
  const [platform, setPlatform] = useState<DevicePlatform>('other')
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    setPlatform(detectPlatform())
    setInstalled(matchMedia('(display-mode: standalone)').matches)
    const initial = readEdition(androidPackage)
    setStatus(initial)
    if (initial === 'full') return

    let cancelled = false
    isMicrosoftStoreInstall().then((fromStore) => {
      if (!fromStore || cancelled) return
      rememberStoreCopy()
      setStatus('full')
    })
    return () => {
      cancelled = true
    }
  }, [androidPackage])

  const edition: Edition = {
    status,
    storeLinks: orderStoreLinks(storeLinks, platform, installed),
    platform,
    installed,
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

function AlreadyBoughtHelp({ platform }: { platform: DevicePlatform }) {
  const steps =
    platform === 'android'
      ? 'Close Electrical Kit™ completely, then open it again from the icon Google Play installed on your home screen.'
      : 'Close every Electrical Kit™ window, then open it again from the Start menu or from your Library in the Microsoft Store.'
  return (
    <div className="flex flex-col gap-1 rounded-lg border bg-background p-4 text-sm leading-relaxed">
      <p className="font-semibold">Already bought it?</p>
      <p className="text-pretty text-muted-foreground">
        {`${steps} The full app unlocks on that launch and stays unlocked. Still locked? Contact `}
        <a href="/support" className="font-medium text-primary underline underline-offset-4">
          support
        </a>
        .
      </p>
    </div>
  )
}

export function LockedTool({ id }: { id: ToolId }) {
  const { storeLinks, platform, installed } = useEdition()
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
            {installed && <AlreadyBoughtHelp platform={platform} />}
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
