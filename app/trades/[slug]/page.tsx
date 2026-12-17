import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { BrandHeader } from '@/components/brand/brand-header'
import { HomeFooter } from '@/components/home/home-chrome'
import { KitPageHero } from '@/components/kit-page/kit-page-hero'
import { KitPageInside } from '@/components/kit-page/kit-page-inside'
import { KitPageOthers } from '@/components/kit-page/kit-page-others'
import { KIT_PAGES, getKitPage, kitPreviewHref } from '@/lib/kit-pages'
import { getStoreLinks } from '@/lib/store-links'
import { kitPagePublic } from '@/lib/kit-access'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return KIT_PAGES.map((kit) => ({ slug: kit.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const kit = getKitPage(slug)
  if (!kit || !kitPagePublic(slug)) return { robots: { index: false, follow: false } }
  const title = `${kit.name} · ${kit.status === 'coming-soon' ? 'Coming soon' : 'In development'} from STUDBUD Apps`
  const description = `${kit.summary} An offline toolkit for ${kit.audience}.`
  return {
    title,
    description,
    alternates: { canonical: `/trades/${kit.slug}` },
    openGraph: { type: 'website', siteName: 'STUDBUD Apps', title, description, url: `/trades/${kit.slug}` },
    icons: { icon: [{ url: kit.icon }] },
  }
}

export default async function KitLandingPage({ params }: Props) {
  const { slug } = await params
  if (slug === 'electrical') redirect('/electrical')
  const kit = getKitPage(slug)
  if (!kit || !kitPagePublic(slug)) notFound()

  // No kit other than Electrical is in a store yet, so both badges read "Coming soon".
  const links = getStoreLinks().map((link) => ({ ...link, href: undefined }))

  return (
    <div className={kit.themeClass}>
      <BrandHeader />
      <main className="flex flex-col">
        <KitPageHero kit={kit} links={links} previewHref={kitPreviewHref(kit.slug)} />
        <KitPageInside kit={kit} />
        <KitPageOthers currentSlug={kit.slug} />
      </main>
      <HomeFooter currentKit={slug} />
    </div>
  )
}
