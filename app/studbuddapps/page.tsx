import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PhoneShowcase } from '@/components/studbuddapps/phone-showcase'
import { APP_INFO } from '@/lib/app-info'

export const metadata: Metadata = {
  title: 'StudBuddApps · Study tools for the trades',
  description:
    'StudBuddApps builds focused study tools for trades students, starting with Electrical Kit for electrical apprentices.',
}

export default function StudBuddAppsPage() {
  return (
    <div className="dark min-h-dvh overflow-x-hidden bg-background text-foreground">
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 pt-16 pb-20 md:gap-20 md:pt-24">
        <header className="flex flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-4 md:gap-6">
            <Image
              src="/icon-512.png"
              alt=""
              width={512}
              height={512}
              className="size-14 md:size-20"
              priority
            />
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl">
              StudBudd<span className="text-accent">Apps</span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground md:text-2xl">Study tools for the trades</p>
        </header>

        <section aria-label="Electrical Kit screenshots" className="w-full">
          <PhoneShowcase />
        </section>

        <section
          aria-labelledby="apps-heading"
          className="flex w-full max-w-3xl flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:p-8"
        >
          <Image src="/icon-512.png" alt="" width={512} height={512} className="size-16 shrink-0" />
          <div className="flex flex-1 flex-col gap-2">
            <h2 id="apps-heading" className="text-xl font-semibold">
              {APP_INFO.name}
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              {"Ohm's law solver, resistor colour codes, series and parallel circuits, AC and three-phase power, and a formula sheet for electrical students."}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Open app
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/beta"
              className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Join the beta
            </Link>
          </div>
        </section>

        <footer className="flex flex-col items-center gap-3 text-sm text-muted-foreground sm:flex-row sm:gap-6">
          <a href={`mailto:${APP_INFO.supportEmail}`} className="hover:text-foreground">
            {APP_INFO.supportEmail}
          </a>
          <Link href="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-foreground">
            Terms
          </Link>
        </footer>
      </main>
    </div>
  )
}
