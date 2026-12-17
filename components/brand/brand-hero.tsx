import { ArrowRight } from 'lucide-react'
import { StudbudMark } from '@/components/brand/studbud-logo'
import { KitGrid } from '@/components/home/kit-grid'

const TAGS = ['Works offline', 'No ads', 'One price'] as const

export function BrandHero() {
  return (
    <section aria-labelledby="hero-title" className="bg-blueprint overflow-hidden bg-hero text-hero-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 md:px-8 md:py-20 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both lg:flex-1">
          <div className="flex items-center gap-4">
            <StudbudMark title="STUDBUD Apps logo" className="size-16 rounded-2xl ring-1 ring-hero-foreground/15 md:size-20" />
            <p className="flex flex-col leading-none">
              <span className="text-3xl font-black tracking-tight md:text-4xl">STUDBUD</span>
              <span className="mt-1.5 font-mono text-xs font-medium uppercase tracking-[0.5em] text-accent md:text-sm">
                Apps
              </span>
            </p>
          </div>
          <h1 id="hero-title" className="text-balance text-5xl font-bold leading-none tracking-tighter md:text-6xl">
            Offline toolkits for the <span className="text-accent">trades.</span>
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-hero-muted">
            One kit per trade. Calculators, code references and study tools for every stage, from apprentice to master.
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
            href="#kits"
            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-foreground"
          >
            See every kit
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <KitGrid featureLive={false} className="mx-auto w-full max-w-sm lg:mx-0 lg:w-96 lg:max-w-none lg:shrink-0" />
      </div>
    </section>
  )
}
