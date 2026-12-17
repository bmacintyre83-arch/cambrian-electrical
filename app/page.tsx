import type { Metadata } from 'next'
import { BrandFeaturedKit } from '@/components/brand/brand-featured-kit'
import { BrandHeader } from '@/components/brand/brand-header'
import { BrandHero } from '@/components/brand/brand-hero'
import { HomeFooter } from '@/components/home/home-chrome'
import { HomeMoreKits } from '@/components/home/home-more-kits'
import { SITE_URL } from '@/lib/site'
import { getStoreLinks } from '@/lib/store-links'
import { REMEMBER_STORE_LAUNCH } from '@/lib/store-launch'

const TITLE = 'STUDBUD Apps · Offline toolkits for the trades'
const DESCRIPTION =
  'STUDBUD Apps builds offline toolkits for the trades: calculators, code references and study tools for apprentices and journeypersons.'

const KITS_INTRO =
  'A series of offline toolkits for the trades, each built for its own craft. Every kit follows the same one-price, no-ads approach.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'STUDBUD Apps',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'STUDBUD Apps', title: TITLE, description: DESCRIPTION, url: '/' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  icons: { icon: [{ url: '/studbud-mark.svg', type: 'image/svg+xml' }] },
}

// The apex is also the Electrical Kit™ app origin (manifest id /EKIT), so installed
// copies that land here open straight into the toolkit.
const OPEN_INSTALLED_APP = `${REMEMBER_STORE_LAUNCH}if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true){location.replace('/app'+location.hash)}`

const STRUCTURED_DATA = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'STUDBUD Apps',
  url: SITE_URL,
  logo: `${SITE_URL}/studbud-mark.svg`,
  email: 'support@studbudapps.com',
}).replace(/</g, '\\u003c')

export default function BrandHomePage() {
  const links = getStoreLinks()
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OPEN_INSTALLED_APP }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      <BrandHeader />
      <main className="flex flex-col">
        <BrandHero links={links} />
        <BrandFeaturedKit links={links} />
        <HomeMoreKits id="kits" intro={KITS_INTRO} />
      </main>
      <HomeFooter />
    </>
  )
}
