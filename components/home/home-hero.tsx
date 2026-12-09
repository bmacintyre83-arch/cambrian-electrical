import Image from 'next/image'
import { KitGrid } from '@/components/home/kit-grid'
import { APP_INFO } from '@/lib/app-info'

const TAGS = ['Works offline', 'No ads', 'One price'] as const

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="bg-blueprint overflow-hidden bg-hero text-hero-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 md:px-8 md:py-20 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both lg:flex-1">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-hero-muted">
            <span aria-hidden="true" className="h-0.5 w-6 bg-accent" />
            {APP_INFO.developer}
          </p>
          <h1 id="hero-title" className="text-balance text-5xl font-bold leading-none tracking-tighter md:text-6xl">
            Offline toolkits for the <span className="text-accent">trades.</span>
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-hero-muted">
            Calculators, code references and study tools for every stage, from apprentice to master.
          </p>
          <ul aria-label="What every kit includes" className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-hero-foreground/25 px-3 py-1.5 font-mono text-xs uppercase tracking-wider"
              >
                {tag}
              </li>
            ))}
          </ul>

          <a
            href="#electrical"
            className="group mt-2 flex w-full max-w-md items-center gap-4 rounded-2xl border border-accent/50 bg-hero-foreground/5 p-3 pr-5 transition-colors hover:border-accent hover:bg-hero-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Image src="/app-icon.png" alt="" title="Electrical Kit" width={56} height={56} className="size-14 shrink-0 rounded-xl" />
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-accent">Available now</span>
              <span className="font-semibold">{APP_INFO.name}</span>
              <span className="text-sm text-hero-muted">Get it now on Google Play</span>
            </span>
            <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-y-0.5">
              {'↓'}
            </span>
          </a>
        </div>

        <KitGrid className="mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:w-[26rem] lg:shrink-0" />
      </div>
    </section>
  )
}
