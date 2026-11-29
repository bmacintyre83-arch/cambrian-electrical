import Image from 'next/image'
import { StoreBadges } from '@/components/home/store-badges'
import type { StoreLink } from '@/lib/store-links'

export function HomeHero({ links }: { links: StoreLink[] }) {
  return (
    <section aria-labelledby="hero-title" className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-14 md:px-8 md:py-20 lg:flex-row lg:items-center lg:gap-16">
      <div className="flex flex-col items-start gap-6 lg:w-5/12">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">For electrical apprentices and students</p>
        <h1 id="hero-title" className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          The calculators, codes and study notes you reach for on every job.
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          {"Ohm's law, electrical math, colour codes, schematic symbols, study quizzes and safety notes in one app. Works offline, with no ads and no account."}
        </p>
        <StoreBadges links={links} className="pt-2" />
      </div>

      <figure className="flex flex-col gap-3 lg:w-7/12">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/20">
          <Image
            src="/screenshots/ohms-law.jpg"
            alt="Electrical Kit's Ohm's Law solver: enter any two of voltage, current, resistance or power to solve the rest, with all 12 Ohm's law formulas below"
            width={1280}
            height={991}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full"
          />
        </div>
        <figcaption className="text-sm text-muted-foreground">{"Ohm's Law solver. Enter any two values and get the other two."}</figcaption>
      </figure>
    </section>
  )
}
