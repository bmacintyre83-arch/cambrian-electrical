import { DevicePhone } from '@/components/home/device-phone'
import { StoreBadges } from '@/components/home/store-badges'
import type { StoreLink } from '@/lib/store-links'

const BAR_DEEP = 'var(--device-bar-deep)'
const BAR_HEADER = 'var(--device-bar-header)'

export function HomeHero({ links }: { links: StoreLink[] }) {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-hero text-hero-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 pb-0 pt-14 md:px-8 md:pt-20 lg:flex-row lg:items-center lg:gap-10 lg:pb-16">
        <div className="flex flex-col items-start gap-6 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both lg:w-5/12">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">For electrical apprentices and students</p>
          <h1 id="hero-title" className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            The calculators, codes and study notes you reach for on every job.
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-hero-muted">
            {"Ohm's law, electrical math, colour codes, schematic symbols, study quizzes and safety notes in one app. Works offline, with no ads and no account."}
          </p>
          <StoreBadges links={links} className="pt-2" captionClassName="text-hero-muted" />
        </div>

        <div className="flex items-end justify-center lg:w-7/12">
          <DevicePhone
            src="/screenshots/phone/symbols.png"
            alt="Schematic Symbols reference with search and category filters, showing the battery symbol"
            barColor={BAR_HEADER}
            className="z-0 -mr-[7%] mb-[6%] w-[32%] max-w-60 -rotate-6 duration-700 animate-in fade-in slide-in-from-bottom-10 fill-mode-both delay-200"
          />
          <DevicePhone
            src="/screenshots/phone/ohms.png"
            alt="Ohm's Law and Power Solver with 12 volts and 250 milliamps entered, solving the other values"
            barColor={BAR_DEEP}
            priority
            className="z-10 w-[38%] max-w-72 duration-700 animate-in fade-in slide-in-from-bottom-10 fill-mode-both"
          />
          <DevicePhone
            src="/screenshots/phone/questions.png"
            alt="Study Questions practice quiz for Electrical Safety (IHSA), 21 questions"
            barColor={BAR_HEADER}
            className="z-0 -ml-[7%] mb-[6%] w-[32%] max-w-60 rotate-6 duration-700 animate-in fade-in slide-in-from-bottom-10 fill-mode-both delay-300"
          />
        </div>
      </div>
    </section>
  )
}
