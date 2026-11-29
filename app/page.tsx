import type { Metadata } from 'next'
import { HomeFeatures } from '@/components/home/home-features'
import { HomeFooter, HomeHeader } from '@/components/home/home-chrome'
import { HomeGallery } from '@/components/home/home-gallery'
import { HomeGetIt } from '@/components/home/home-get-it'
import { HomeHero } from '@/components/home/home-hero'
import { getStoreLinks } from '@/lib/store-links'

export const metadata: Metadata = {
  title: 'Electrical Kit™ by STUDBUD Apps · Download for Android, iPhone, iPad and Windows',
  description:
    "Ohm's law solver, scientific calculator, schematic symbols, study quizzes and safety notes for electrical students. Get it on Google Play, the App Store and the Microsoft Store.",
}

// Installed copies (home screen on iPhone, Play Store app, Windows app) open straight
// into the toolkit instead of this download page.
const OPEN_INSTALLED_APP = `if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true){location.replace('/app'+location.hash)}`

export default function HomePage() {
  const links = getStoreLinks()

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OPEN_INSTALLED_APP }} />
      <HomeHeader />
      <main className="flex flex-col">
        <HomeHero links={links} />
        <HomeFeatures />
        <HomeGallery />
        <HomeGetIt links={links} />
      </main>
      <HomeFooter />
    </>
  )
}
