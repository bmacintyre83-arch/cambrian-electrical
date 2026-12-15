import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { kitUrl } from '@/lib/kits'
import { inDevelopmentKitsVisible } from '@/lib/kit-access'
import { kitPreviewGranted } from '@/lib/kit-preview'
import { TRADE_KITS, getTradeKit } from '@/lib/trade-kits'
import { TradeKitShell } from '@/components/trade-kit/kit-shell'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return TRADE_KITS.map((kit) => ({ slug: kit.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kit = getTradeKit((await params).slug)
  if (!kit) return {}
  return {
    title: `${kit.name} · In development from STUDBUD Apps`,
    description: `An offline toolkit for ${kit.audience}, in development from STUDBUD Apps.`,
    alternates: { canonical: kitUrl(kit.slug) },
  }
}

export default async function KitPage({ params }: Props) {
  const { slug } = await params
  if (!inDevelopmentKitsVisible && !(await kitPreviewGranted())) notFound()
  if (slug === 'plumbing') redirect('/plumbing')
  if (!getTradeKit(slug)) notFound()
  return <TradeKitShell slug={slug} />
}
