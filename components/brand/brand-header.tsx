import Link from 'next/link'
import { ELECTRICAL_KIT_HREF } from '@/components/brand/brand-featured-kit'
import { StudbudHomeLink } from '@/components/brand/studbud-home-link'
import { StudbudLogo } from '@/components/brand/studbud-logo'

export function BrandHeader() {
  return (
    <header className="border-b border-hero-foreground/10 bg-hero pt-[env(safe-area-inset-top)] text-hero-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <StudbudHomeLink className="rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent">
          <StudbudLogo markClassName="ring-1 ring-hero-foreground/15" />
        </StudbudHomeLink>
        <nav aria-label="Main" className="flex items-center gap-1 md:gap-2">
          <a
            href="/#kits"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-hero-muted transition-colors hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-accent sm:inline-flex"
          >
            Kits
          </a>
          <Link
            href="/support"
            className="hidden rounded-md px-2 py-2 text-sm font-medium min-[380px]:inline-flex sm:px-3 text-hero-muted transition-colors hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-accent"
          >
            Support
          </Link>
          <a
            href={ELECTRICAL_KIT_HREF}
            className="ml-1 inline-flex shrink-0 whitespace-nowrap rounded-lg bg-accent px-3 py-2 text-sm sm:px-4 font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-foreground"
          >
            Electrical Kit™
          </a>
        </nav>
      </div>
    </header>
  )
}
