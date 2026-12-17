'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { Check, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TOOL_HIGHLIGHTS, TOTAL_TOOLS } from '@/lib/edition'
import { getTool, type ToolId } from '@/lib/tools'

const PLAY_BILLING = 'https://play.google.com/billing'
const VERIFY_ENDPOINT = '/api/entitlement/google-play'

export type TrialStoreLink = {
  id: string
  store: string
  href: string
  badge: { src: string; width: number; height: number; alt: string }
}

type EditionStatus = 'checking' | 'full' | 'preview'

type PurchaseState = 'idle' | 'working' | 'failed' | 'unavailable' | 'not-found'

type Edition = {
  status: EditionStatus
  storeLinks: TrialStoreLink[]
  platform: DevicePlatform
  installed: boolean
  playBilling: boolean
  purchaseState: PurchaseState
  buy: () => void
  restore: () => void
  isLocked: (id: ToolId) => boolean
}

const EditionContext = createContext<Edition>({
  status: 'preview',
  storeLinks: [],
  platform: 'other',
  installed: false,
  playBilling: false,
  purchaseState: 'idle',
  buy: () => {},
  restore: () => {},
  isLocked: () => true,
})

export function useEdition() {
  return useContext(EditionContext)
}

type PlayPurchase = { itemId: string; purchaseToken: string }
type DigitalGoodsService = { listPurchases: () => Promise<PlayPurchase[]> }
type DigitalGoodsWindow = Window & {
  getDigitalGoodsService?: (provider: string) => Promise<DigitalGoodsService | null>
}

// Only the Google Play-installed app (a Trusted Web Activity with Play Billing) exposes this.
async function getPlayBilling(): Promise<DigitalGoodsService | null> {
  const getService = (window as DigitalGoodsWindow).getDigitalGoodsService
  if (typeof getService !== 'function') return null
  try {
    return (await getService.call(window, PLAY_BILLING)) ?? null
  } catch {
    return null
  }
}

type VerifyResult = 'full' | 'preview' | 'unavailable'

// The server checks the token with Google Play and sets a signed, HttpOnly unlock cookie.
async function verifyWithServer(purchaseToken: string): Promise<VerifyResult> {
  try {
    const response = await fetch(VERIFY_ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ purchaseToken }),
      credentials: 'same-origin',
    })
    if (response.ok) return 'full'
    return response.status === 403 ? 'preview' : 'unavailable'
  } catch {
    return 'unavailable'
  }
}

async function restoreFromPlay(service: DigitalGoodsService, productId: string): Promise<VerifyResult | 'not-found'> {
  const purchases = await service.listPurchases().catch(() => [] as PlayPurchase[])
  const owned = purchases.find((purchase) => purchase.itemId === productId)
  if (!owned) return 'not-found'
  return verifyWithServer(owned.purchaseToken)
}

async function buyOnPlay(productId: string): Promise<VerifyResult | 'cancelled'> {
  const request = new PaymentRequest([{ supportedMethods: PLAY_BILLING, data: { sku: productId } }], {
    total: { label: 'Total', amount: { currency: 'USD', value: '0' } },
  })
  let response: PaymentResponse
  try {
    response = await request.show()
  } catch {
    return 'cancelled'
  }
  const purchaseToken = (response.details as { purchaseToken?: unknown }).purchaseToken
  const result = typeof purchaseToken === 'string' ? await verifyWithServer(purchaseToken) : 'unavailable'
  await response.complete(result === 'full' ? 'success' : 'fail').catch(() => {})
  return result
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
  entitled,
  playProductId,
}: {
  children: ReactNode
  storeLinks: TrialStoreLink[]
  entitled: boolean
  playProductId: string | null
}) {
  const [status, setStatus] = useState<EditionStatus>(entitled ? 'full' : 'checking')
  const [platform, setPlatform] = useState<DevicePlatform>('other')
  const [installed, setInstalled] = useState(false)
  const [playService, setPlayService] = useState<DigitalGoodsService | null>(null)
  const [purchaseState, setPurchaseState] = useState<PurchaseState>('idle')

  // On every launch inside the Play app, re-check ownership with Google Play so a
  // refunded purchase locks again and an expired unlock cookie is renewed.
  useEffect(() => {
    setPlatform(detectPlatform())
    setInstalled(matchMedia('(display-mode: standalone)').matches)

    let cancelled = false
    ;(async () => {
      const service = playProductId ? await getPlayBilling() : null
      if (cancelled) return
      setPlayService(service)
      if (!service || !playProductId) {
        if (!entitled) setStatus('preview')
        return
      }
      const result = await restoreFromPlay(service, playProductId)
      if (cancelled) return
      if (result === 'full') setStatus('full')
      else if (result === 'preview' || result === 'not-found') setStatus('preview')
      else if (!entitled) setStatus('preview')
    })()
    return () => {
      cancelled = true
    }
  }, [entitled, playProductId])

  const applyResult = useCallback((result: VerifyResult | 'not-found' | 'cancelled') => {
    if (result === 'full') {
      setStatus('full')
      setPurchaseState('idle')
    } else if (result === 'cancelled') setPurchaseState('idle')
    else if (result === 'not-found') setPurchaseState('not-found')
    else setPurchaseState(result === 'unavailable' ? 'unavailable' : 'failed')
  }, [])

  const buy = useCallback(() => {
    if (!playProductId || purchaseState === 'working') return
    setPurchaseState('working')
    buyOnPlay(playProductId).then(applyResult)
  }, [applyResult, playProductId, purchaseState])

  const restore = useCallback(() => {
    if (!playService || !playProductId || purchaseState === 'working') return
    setPurchaseState('working')
    restoreFromPlay(playService, playProductId).then(applyResult)
  }, [applyResult, playProductId, playService, purchaseState])

  const edition: Edition = {
    status,
    storeLinks: orderStoreLinks(storeLinks, platform, installed),
    platform,
    installed,
    playBilling: Boolean(playService && playProductId),
    purchaseState,
    buy,
    restore,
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
          {`a sample of all ${TOTAL_TOOLS} tools.`}
        </p>
        <a
          href="#unlock"
          className="rounded-md font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Get the full kit in the app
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

const PURCHASE_MESSAGES: Partial<Record<PurchaseState, string>> = {
  failed: 'Google Play could not confirm that purchase, so the kit is still locked.',
  unavailable: 'We could not reach the purchase check. Connect to the internet and try again.',
  'not-found': 'No purchase was found for the Google account signed in to Google Play on this device.',
}

function PlayUnlock() {
  const { buy, restore, purchaseState } = useEdition()
  const working = purchaseState === 'working'
  const message = PURCHASE_MESSAGES[purchaseState]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={buy} disabled={working} size="lg">
          {working ? 'Checking with Google Play…' : 'Unlock the full kit'}
        </Button>
        <Button onClick={restore} disabled={working} size="lg" variant="outline">
          Restore purchase
        </Button>
      </div>
      <p role="status" aria-live="polite" className="text-pretty text-sm leading-relaxed text-muted-foreground">
        {message ?? 'One in-app purchase through Google Play. Already bought it? Tap Restore purchase.'}
      </p>
    </div>
  )
}

function WindowsAppHelp() {
  return (
    <div className="flex flex-col gap-1 rounded-lg border bg-background p-4 text-sm leading-relaxed">
      <p className="font-semibold">Bought it from the Microsoft Store?</p>
      <p className="text-pretty text-muted-foreground">
        {'Unlocking inside the Windows app is not available yet. Contact '}
        <a href="/support" className="font-medium text-primary underline underline-offset-4">
          support
        </a>{' '}
        and we will sort it out.
      </p>
    </div>
  )
}

export function LockedTool({ id }: { id: ToolId }) {
  const { storeLinks, platform, installed, playBilling } = useEdition()
  const tool = getTool(id)
  const Symbol = tool.symbol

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
            {playBilling ? (
              <PlayUnlock />
            ) : storeLinks.length > 0 ? (
              <StoreBadges storeLinks={storeLinks} />
            ) : (
              <p className="text-sm text-muted-foreground">Coming soon to Google Play and the Microsoft Store.</p>
            )}
            {installed && platform === 'windows' && <WindowsAppHelp />}
          </div>
        </div>
      </div>

    </section>
  )
}

// A picture of the top of each tool, so the browser preview never loads the paid tool itself.
export function ToolPreview({ id }: { id: ToolId }) {
  const tool = getTool(id)
  return (
    <figure className="relative overflow-hidden">
      <Image
        src={`/previews/${id}.png`}
        width={1872}
        height={720}
        alt={`Preview of ${tool.label} in the full app`}
        className="h-auto w-full select-none"
        draggable={false}
        priority
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
      />
    </figure>
  )
}
