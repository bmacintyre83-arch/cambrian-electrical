'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { Check, Lock } from 'lucide-react'
import { TOOL_HIGHLIGHTS, TOTAL_TOOLS } from '@/lib/edition'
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
    isLocked: () => status === 'preview',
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
          {`a short sample of each of the ${TOTAL_TOOLS} tools.`}
        </p>
        {/* A button, not href="#unlock": the app routes on the URL hash, so a hash link would switch tools. */}
        <button
          type="button"
          onClick={() => {
            const target = document.getElementById(UNLOCK_ID)
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            target?.focus({ preventScroll: true })
          }}
          className="rounded-md font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {`Get the full ${TOTAL_TOOLS} tools in the app`}
        </button>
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

const UNLOCK_ID = 'unlock'

// Shows the top of the real tool, faded out and non-interactive, followed by the unlock card.
const PREVIEW_MAX_PX = { mobile: 512, desktop: 640 }
// Short tools would fit entirely under the cap, so never show more than this share of a tool.
const PREVIEW_MAX_SHARE = 0.65

function usePreviewHeight() {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const desktop = matchMedia('(min-width: 768px)')
    const measure = () => {
      const cap = desktop.matches ? PREVIEW_MAX_PX.desktop : PREVIEW_MAX_PX.mobile
      setHeight(Math.round(Math.min(cap, el.scrollHeight * PREVIEW_MAX_SHARE)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    desktop.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', measure)
    }
  }, [])

  return { ref, height }
}

export function ToolPreview({ id, children }: { id: ToolId; children: ReactNode }) {
  const tool = getTool(id)
  const { ref, height } = usePreviewHeight()
  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <p className="sr-only">{`Preview of the first part of ${tool.label}. The full tool is in the app.`}</p>
        <div
          inert
          aria-hidden="true"
          data-tool-preview
          ref={ref}
          style={height ? { maxHeight: height } : undefined}
          className="pointer-events-none max-h-80 select-none overflow-clip md:max-h-96"
        >
          <div>{children}</div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-background/85 to-background"
        />
        <p className="absolute inset-x-0 bottom-3 flex justify-center">
          <span className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground shadow-sm">
            <Lock aria-hidden="true" className="size-3.5" />
            Preview
          </span>
        </p>
      </div>
      <LockedTool id={id} />
    </div>
  )
}

function LockedTool({ id }: { id: ToolId }) {
  const { storeLinks, platform, installed } = useEdition()
  const tool = getTool(id)
  const Symbol = tool.symbol

  return (
    <section
      id={UNLOCK_ID}
      tabIndex={-1}
      aria-labelledby="unlock-title"
      className="flex scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground focus:outline-none"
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
    </section>
  )
}
