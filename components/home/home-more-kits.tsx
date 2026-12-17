import Image from 'next/image'
import { KIT_STATUS_LABEL, UPCOMING_KITS } from '@/lib/kits'
import { cn } from '@/lib/utils'
import { kitPagePublic } from '@/lib/kit-access'

const DEFAULT_INTRO =
  'Electrical Kit is the first in a series of offline toolkits for the trades. These are being designed now and will be released in the future, with the same one-price, no-ads approach.'

export function HomeMoreKits({ id, intro = DEFAULT_INTRO }: { id?: string; intro?: string }) {
  return (
    <section id={id} aria-labelledby="more-kits" className="scroll-mt-4 border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">In the works</p>
          <h2 id="more-kits" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            More trade kits are coming
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{intro}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UPCOMING_KITS.map((kit) => (
            <li key={kit.name} className="relative flex flex-col gap-4 rounded-lg border border-border bg-card p-5 transition-colors focus-within:border-primary hover:border-primary">
              <div className="flex items-start justify-between gap-3">
                <Image src={kit.icon || '/placeholder.svg'} alt="" title={kit.name} width={56} height={56} className="size-14 rounded-2xl" />
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider',
                    kit.status === 'coming-soon'
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground',
                  )}
                >
                  {KIT_STATUS_LABEL[kit.status]}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold">
                  {kitPagePublic(kit.slug) ? (
                    <a href={`/trades/${kit.slug}`} className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none">
                      {kit.name}
                    </a>
                  ) : (
                    kit.name
                  )}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{kit.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
