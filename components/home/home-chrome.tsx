import Image from 'next/image'
import Link from 'next/link'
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
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Image
            src="/app-icon.png"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-xl ring-1 ring-hero-foreground/15"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap font-semibold">{APP_INFO.name}</span>
            <span className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-hero-muted md:tracking-widest">
              {APP_INFO.developer}
            </span>
          </span>
        </Link>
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

export function HomeFooter() {
  return (
    <footer className="border-t border-border pb-[env(safe-area-inset-bottom)]">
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
