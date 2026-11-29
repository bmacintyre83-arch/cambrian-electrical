import type { ReactNode } from 'react'
import { HomeFooter, HomeHeader } from '@/components/home/home-chrome'
import { APP_INFO } from '@/lib/app-info'

export type LegalSection = { title: string; points: ReactNode[] }

export function LegalPage({
  eyebrow = APP_INFO.name,
  title,
  intro,
  sections,
  children,
}: {
  eyebrow?: string
  title: string
  intro?: string
  sections: LegalSection[]
  children?: ReactNode
}) {
  return (
    <>
      <HomeHeader />
      <main className="flex flex-col">
        <section className="bg-hero text-hero-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pt-12 pb-14 md:px-8 md:pt-16 md:pb-20">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
            {intro ? (
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-hero-muted">{intro}</p>
            ) : null}
            <p className="font-mono text-xs text-hero-muted">{`Last updated ${APP_INFO.legalUpdated}`}</p>
          </div>
        </section>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-12 md:px-8 md:py-16">
          {children ? <div className="flex max-w-3xl flex-col gap-4">{children}</div> : null}

          <div className="flex max-w-3xl flex-col gap-10">
            {sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-4 border-t border-border pt-8 first:border-t-0 first:pt-0">
                <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="text-pretty">{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <HomeFooter />
    </>
  )
}
