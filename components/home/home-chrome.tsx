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
    <header className="border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
          <Image src="/app-icon.png" alt="" width={40} height={40} className="size-10 rounded-xl" priority />
          <span className="flex flex-col leading-tight">
            <span className="font-semibold">{APP_INFO.name}</span>
            <span className="text-xs text-muted-foreground">{`by ${APP_INFO.developer}`}</span>
          </span>
        </Link>
        <Link
          href="/support"
          className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          Support
        </Link>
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
        Google Play and the Google Play logo are trademarks of Google LLC. Apple, the Apple logo, iPhone and iPad are
        trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.
        Microsoft and Windows are trademarks of the Microsoft group of companies.
      </p>
    </footer>
  )
}
