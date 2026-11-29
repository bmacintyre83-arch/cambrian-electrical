import { DevicePhone } from '@/components/home/device-phone'
import { StoreBadges } from '@/components/home/store-badges'
import { APP_INFO } from '@/lib/app-info'
import type { StoreLink } from '@/lib/store-links'

const BAR_DEEP = 'var(--device-bar-deep)'
const BAR_HEADER = 'var(--device-bar-header)'

export function HomeElectrical({ links }: { links: StoreLink[] }) {
  return (
    <section
      id="electrical"
      aria-labelledby="electrical-title"
      className="scroll-mt-4 overflow-hidden border-t border-hero-foreground/10 bg-hero text-hero-foreground"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 pt-16 md:px-8 md:pt-24 lg:flex-row lg:items-center lg:gap-10 lg:pb-20">
        <div className="flex flex-col items-start gap-6 lg:w-5/12">
          <span className="rounded-md bg-accent px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-accent-foreground">
            Available now
          </span>
          <h2 id="electrical-title" className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            {APP_INFO.name}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-hero-muted">
            {
              "The first kit is ready for electrical apprentices and students: Ohm's law, electrical math, colour codes, CEC and NEC reference, schematic symbols, study quizzes and safety notes in one app."
            }
          </p>
          <StoreBadges links={links} className="pt-2" captionClassName="text-hero-muted" />
          <a
            href="/app"
            className="text-sm font-medium text-hero-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            Or try it in your browser first
          </a>
        </div>

        <div className="flex items-end justify-center lg:w-7/12">
          <DevicePhone
            src="/screenshots/phone/symbols.png"
            alt="Schematic Symbols reference with search and category filters, showing the battery symbol"
            barColor={BAR_HEADER}
            className="z-0 -mr-[7%] mb-[6%] w-[32%] max-w-60 -rotate-6"
          />
          <DevicePhone
            src="/screenshots/phone/ohms.png"
            alt="Ohm's Law and Power Solver with 12 volts and 250 milliamps entered, solving the other values"
            barColor={BAR_DEEP}
            className="z-10 w-[38%] max-w-72"
          />
          <DevicePhone
            src="/screenshots/phone/questions.png"
            alt="Study Questions practice quiz for Electrical Safety (IHSA), 21 questions"
            barColor={BAR_HEADER}
            className="z-0 -ml-[7%] mb-[6%] w-[32%] max-w-60 rotate-6"
          />
        </div>
      </div>
    </section>
  )
}
