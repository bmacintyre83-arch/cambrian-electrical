import { ArrowRight } from 'lucide-react'
import { ELECTRICAL_KIT_HREF } from '@/components/brand/brand-featured-kit'
import { KitGrid } from '@/components/home/kit-grid'
import { KitList } from '@/components/home/kit-list'
import { StoreBadges } from '@/components/home/store-badges'
import { APP_INFO } from '@/lib/app-info'
import type { StoreLink } from '@/lib/store-links'

const TAGS = ['Works offline', 'No ads', 'One price'] as const

export function BrandHero({ links }: { links: StoreLink[] }) {
  return (
    <section aria-labelledby="hero-title" className="bg-blueprint overflow-hidden bg-hero text-hero-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 md:px-8 md:py-20 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex flex-col items-start gap-6 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both lg:flex-1">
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

          <div className="mt-2 flex flex-col gap-3">
            <p className="text-sm text-hero-muted">
              <a
                href={ELECTRICAL_KIT_HREF}
                className="font-semibold text-hero-foreground underline-offset-4 hover:text-accent hover:underline"
              >
                {APP_INFO.name}
              </a>
              {' is available now'}
            </p>
            <StoreBadges links={links} captionClassName="text-hero-muted" eager />
            <a
              href={ELECTRICAL_KIT_HREF}
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 hover:text-hero-foreground"
            >
              Explore {APP_INFO.name}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:items-center lg:shrink-0">
          <KitGrid liveHref={ELECTRICAL_KIT_HREF} className="mx-auto w-full max-w-sm sm:mx-0 sm:w-72 sm:shrink-0" />
          <div className="flex flex-col gap-3 sm:w-60">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-hero-muted">All kits</h2>
            <KitList availableHref={ELECTRICAL_KIT_HREF} />
          </div>
        </div>
      </div>
    </section>
  )
}
