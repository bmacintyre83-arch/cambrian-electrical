import type { ComponentType } from 'react'
import { UPCOMING_KITS, type KitStatus } from '@/lib/kits'
import { inDevelopmentKitsVisible, plumbingKitLive } from '@/lib/kit-access'
import { PLUMBING_NAME } from '@/lib/plumbing/app'
import { PLUMBING_TOOLS } from '@/lib/plumbing/tools'
import { TRADE_GROUPS, TRADE_KITS, type TradeGroupId } from '@/lib/trade-kits'

export type KitPageTool = {
  id: string
  label: string
  blurb: string
  group: TradeGroupId
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
}

export type KitPage = {
  slug: string
  name: string
  icon: string
  status: KitStatus
  summary: string
  audience: string
  themeClass: string
  tools: KitPageTool[]
}

export const KIT_PAGE_GROUPS = TRADE_GROUPS

const PLUMBING_PAGE_TOOLS: KitPageTool[] = PLUMBING_TOOLS.map((tool) => ({
  id: tool.id,
  label: tool.label,
  blurb: tool.blurb,
  group: tool.group,
  Icon: tool.symbol,
}))

export const KIT_PAGES: KitPage[] = UPCOMING_KITS.flatMap((kit): KitPage[] => {
  if (kit.slug === 'plumbing') {
    return [
      {
        ...kit,
        name: PLUMBING_NAME,
        summary: kit.body,
        audience: 'plumbing students, apprentices and licensed plumbers',
        themeClass: 'plumbing-kit',
        tools: PLUMBING_PAGE_TOOLS,
      },
    ]
  }
  const trade = TRADE_KITS.find((t) => t.slug === kit.slug)
  if (!trade) return []
  return [
    {
      ...kit,
      summary: kit.body,
      audience: trade.audience,
      themeClass: trade.themeClass,
      tools: trade.tools.map((tool) => ({
        id: tool.id,
        label: tool.label,
        blurb: tool.blurb,
        group: tool.group,
        Icon: tool.icon,
      })),
    },
  ]
})

export function getKitPage(slug: string) {
  return KIT_PAGES.find((kit) => kit.slug === slug)
}

export function kitPageHref(slug: string) {
  return slug === 'electrical' ? '/electrical' : `/trades/${slug}`
}

// The working toolkit only opens where that kit is released (local dev for now),
// so the "preview" link is hidden everywhere else.
export function kitPreviewHref(slug: string) {
  if (slug === 'plumbing') return plumbingKitLive ? '/plumbing' : undefined
  return inDevelopmentKitsVisible ? `/kits/${slug}` : undefined
}
