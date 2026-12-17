import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { DevicePhone } from '@/components/home/device-phone'
import { StoreBadges } from '@/components/home/store-badges'
import { APP_INFO } from '@/lib/app-info'
import { ELECTRICAL_KIT, kitUrl } from '@/lib/kits'
import type { StoreLink } from '@/lib/store-links'

// Production links go to the kit's own subdomain; previews have no subdomain, so they use the path.
export const ELECTRICAL_KIT_HREF =
  process.env.VERCEL_ENV === 'production' ? kitUrl(ELECTRICAL_KIT.slug) : `/${ELECTRICAL_KIT.slug}`

const HIGHLIGHTS = ["Ohm's law and power solver", 'Resistor colour codes', 'CEC and NEC reference', 'Practice quizzes']

export function BrandFeaturedKit({ links }: { links: StoreLink[] }) {
  return (
    <section id="electrical" aria-labelledby="electrical-title" className="scroll-mt-4 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:flex-1">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Available now
          </p>
          <div className="flex items-center gap-4">
            <Image
              src={ELECTRICAL_KIT.icon || '/placeholder.svg'}
              alt=""
              width={80}
              height={80}
              className="size-16 rounded-2xl shadow-lg md:size-20"
            />
            <div className="flex flex-col gap-1">
              <h2 id="electrical-title" className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
                {APP_INFO.name}
              </h2>
              <p className="text-sm text-muted-foreground">by {APP_INFO.developer}</p>
            </div>
          </div>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">{ELECTRICAL_KIT.body}</p>
          <ul aria-label="Highlights" className="flex flex-wrap gap-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">
                {item}
              </li>
            ))}
          </ul>
          <StoreBadges links={links} className="pt-2" />
          <a
            href={ELECTRICAL_KIT_HREF}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Explore {APP_INFO.name}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <a
          href={ELECTRICAL_KIT_HREF}
          aria-label={`Explore ${APP_INFO.name}`}
          className="group flex items-end justify-center rounded-3xl bg-hero px-6 pt-10 outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring lg:w-[30rem] lg:shrink-0"
        >
          <DevicePhone
            src="/screenshots/phone/symbols.png"
            alt=""
            barColor="var(--device-bar-header)"
            className="z-0 -mr-[8%] mb-[8%] w-[34%] -rotate-6 transition-transform group-hover:-rotate-3"
          />
          <DevicePhone
            src="/screenshots/phone/ohms.png"
            alt=""
            barColor="var(--device-bar-deep)"
            className="z-10 -mb-6 w-[40%] transition-transform group-hover:-translate-y-2"
          />
          <DevicePhone
            src="/screenshots/phone/questions.png"
            alt=""
            barColor="var(--device-bar-header)"
            className="z-0 -ml-[8%] mb-[8%] w-[34%] rotate-6 transition-transform group-hover:rotate-3"
          />
        </a>
      </div>
    </section>
  )
}
