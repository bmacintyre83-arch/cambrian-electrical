import Link from 'next/link'
import { ELECTRICAL_KIT_HREF } from '@/components/brand/brand-featured-kit'
import { KitList } from '@/components/home/kit-list'
import { StudbudHomeLink } from '@/components/brand/studbud-home-link'
import { StudbudLogo } from '@/components/brand/studbud-logo'
import { APP_INFO } from '@/lib/app-info'

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
  { href: '/support', label: 'Support' },
] as const

export function HomeHeader() {
  return (
    <header className="border-b border-hero-foreground/10 bg-hero pt-[env(safe-area-inset-top)] text-hero-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <StudbudHomeLink className="rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent">
          <StudbudLogo markClassName="ring-1 ring-hero-foreground/15" />
        </StudbudHomeLink>
        <nav aria-label="Main" className="flex items-center gap-1 md:gap-2">
          <Link
            href="/support"
            className="hidden rounded-md px-2 py-2 text-sm font-medium text-hero-muted sm:inline-flex md:px-3 transition-colors hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-accent"
          >
            Support
          </Link>
          <Link
            href="/app"
            className="whitespace-nowrap rounded-md bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-4"
          >
            <span className="sm:hidden">Try in browser</span>
            <span className="hidden sm:inline">Try it in your browser</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function HomeFooter({ currentKit }: { currentKit?: string }) {
  return (
    <footer className="border-t border-border pb-[env(safe-area-inset-bottom)]">
      <nav aria-labelledby="footer-all-kits" className="bg-hero text-hero-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:px-8">
          <h2 id="footer-all-kits" className="font-mono text-xs uppercase tracking-[0.2em] text-hero-muted">
            All kits
          </h2>
          <KitList
            availableHref={ELECTRICAL_KIT_HREF}
            currentSlug={currentKit}
            className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </nav>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>{`© ${new Date().getFullYear()} ${APP_INFO.developer}. All rights reserved.`}</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium underline-offset-4 hover:text-foreground hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-xs leading-relaxed text-muted-foreground md:px-8">
        Google Play and the Google Play logo are trademarks of Google LLC. Microsoft and Windows are trademarks of the Microsoft group of companies.
      </p>
    </footer>
  )
}
