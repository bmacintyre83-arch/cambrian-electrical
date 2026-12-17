import type { Metadata } from 'next'
import { HomeFeatures } from '@/components/home/home-features'
import { HomeFooter, HomeHeader } from '@/components/home/home-chrome'
import { HomeElectrical } from '@/components/home/home-electrical'
import { HomeGallery } from '@/components/home/home-gallery'
import { HomeGetIt } from '@/components/home/home-get-it'
import { HomeHero } from '@/components/home/home-hero'
import { HomeMoreKits } from '@/components/home/home-more-kits'
import { ELECTRICAL_KIT, kitUrl } from '@/lib/kits'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { getStoreLinks } from '@/lib/store-links'
import { REMEMBER_STORE_LAUNCH } from '@/lib/store-launch'

export const metadata: Metadata = {
  title: 'STUDBUD Apps · Offline toolkits for the trades · Electrical Kit™ available now',
  description:
    "Ohm's law solver, scientific calculator, schematic symbols, study quizzes and safety notes for electrical students. Get it now on the Microsoft Store. Google Play coming soon.",
  alternates: { canonical: kitUrl(ELECTRICAL_KIT.slug) },
}

// Installed copies (home screen on iPhone, Play Store app, Windows app) open straight
// into the toolkit instead of this download page. The store launch referrer is
// recorded first because the redirect replaces it.
const OPEN_INSTALLED_APP = `${REMEMBER_STORE_LAUNCH}if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true){location.replace('/app'+location.hash)}`

function structuredData(links: ReturnType<typeof getStoreLinks>) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Android, Windows',
    inLanguage: 'en-CA',
    publisher: { '@type': 'Organization', name: 'STUDBUD Apps', url: SITE_URL },
    screenshot: ['ohms', 'resistor', 'symbols', 'questions'].map((name) => `${SITE_URL}/screenshots/phone/dark/${name}.png`),
    sameAs: links.flatMap((link) => (link.href ? [link.href] : [])),
  }).replace(/</g, '\\u003c')
}

export default function HomePage() {
  const links = getStoreLinks()

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OPEN_INSTALLED_APP }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(links) }} />
      <HomeHeader />
      <main className="flex flex-col">
        <HomeHero links={links} />
        <HomeElectrical links={links} />
        <HomeFeatures />
        <HomeGallery />
        <HomeGetIt links={links} />
        <HomeMoreKits />
      </main>
      <HomeFooter currentKit="electrical" />
    </>
  )
}
