import Link from 'next/link'
import type { ReactNode } from 'react'
import { APP_INFO } from '@/lib/app-info'

export type LegalSection = { title: string; points: ReactNode[] }

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
  { href: '/support', label: 'Support' },
] as const

export function LegalPage({
  title,
  intro,
  sections,
  children,
}: {
  title: string
  intro?: string
  sections: LegalSection[]
  children?: ReactNode
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-2">
        <Link href="/" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          {`← Back to ${APP_INFO.name}`}
        </Link>
        <h1 className="text-balance text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">
          {`${APP_INFO.name} by ${APP_INFO.developer} · Last updated ${APP_INFO.legalUpdated}`}
        </p>
        {intro ? <p className="text-pretty leading-relaxed">{intro}</p> : null}
      </header>

      {children}

      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
            {section.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground">
        <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-2">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium text-primary underline-offset-4 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
        <p>{`© ${new Date().getFullYear()} ${APP_INFO.developer}. All rights reserved.`}</p>
      </footer>
    </main>
  )
}
