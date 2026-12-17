import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ELECTRICAL_KIT, KIT_STATUS_LABEL, UPCOMING_KITS } from '@/lib/kits'
import { kitPageHref } from '@/lib/kit-pages'
import { cn } from '@/lib/utils'

export function KitPageOthers({ currentSlug }: { currentSlug: string }) {
  const others = UPCOMING_KITS.filter((kit) => kit.slug !== currentSlug)

  return (
    <section aria-labelledby="other-kits" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <a
          href={kitPageHref(ELECTRICAL_KIT.slug)}
          className="group flex flex-col gap-5 rounded-2xl bg-hero p-6 text-hero-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:flex-row sm:items-center md:p-8"
        >
          <Image src={ELECTRICAL_KIT.icon || '/placeholder.svg'} alt="" width={128} height={128} className="size-16 rounded-2xl" />
          <span className="flex flex-1 flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Available now</span>
            <span className="text-2xl font-semibold tracking-tight">Electrical Kit™</span>
            <span className="text-pretty leading-relaxed text-hero-muted">{ELECTRICAL_KIT.body}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            Explore Electrical Kit™
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </a>

        <div className="flex flex-col gap-6">
          <h2 id="other-kits" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            More trade kits
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((kit) => (
              <li key={kit.slug}>
                <a
                  href={kitPageHref(kit.slug)}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image src={kit.icon || '/placeholder.svg'} alt="" width={80} height={80} className="size-10 rounded-xl" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-medium">{kit.name}</span>
                    <span
                      className={cn(
                        'font-mono text-[11px] uppercase tracking-wider',
                        kit.status === 'coming-soon' ? 'text-primary' : 'text-muted-foreground',
                      )}
                    >
                      {KIT_STATUS_LABEL[kit.status]}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
