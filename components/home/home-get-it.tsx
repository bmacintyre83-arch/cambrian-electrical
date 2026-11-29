import Image from 'next/image'
import { APP_INFO } from '@/lib/app-info'
import type { StoreLink } from '@/lib/store-links'
import { cn } from '@/lib/utils'

const STACK_ORDER: StoreLink['id'][] = ['google-play', 'microsoft-store', 'app-store']

function StoreBadge({ link }: { link: StoreLink }) {
  // The Google Play artwork has built-in clear space, so it is drawn larger and
  // pulled in to match the visual height of the other two badges.
  const isPlay = link.id === 'google-play'
  return (
    <Image
      src={link.badge.src || '/placeholder.svg'}
      alt={link.href ? link.badge.alt : ''}
      width={link.badge.width}
      height={link.badge.height}
      unoptimized
      className={cn('w-auto', isPlay ? '-mx-3 -my-3 h-[72px]' : 'h-12')}
    />
  )
}

function StoreRow({ link }: { link: StoreLink }) {
  const available = Boolean(link.href)

  return (
    <li className="flex flex-col items-center gap-3 px-6 py-5 sm:flex-row sm:justify-between sm:gap-6">
      <div className="flex w-44 justify-center sm:justify-start">
        {available ? (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg outline-offset-4 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <StoreBadge link={link} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <div className="opacity-40 grayscale" aria-hidden="true">
            <StoreBadge link={link} />
          </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-1 text-center sm:items-end sm:text-right">
        <span className="text-sm font-medium">{link.store}</span>
        <span className="text-xs text-muted-foreground">{link.devices}</span>
        <span
          className={cn(
            'font-mono text-[11px] uppercase tracking-widest',
            available ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          {available ? 'Available now' : 'Coming soon'}
        </span>
      </div>
    </li>
  )
}

export function HomeGetIt({ links }: { links: StoreLink[] }) {
  const ordered = STACK_ORDER.map((id) => links.find((link) => link.id === id)).filter(
    (link): link is StoreLink => Boolean(link),
  )

  return (
    <section aria-labelledby="get-it" className="border-t border-border">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-10 px-5 py-20 text-center md:py-28">
        <div className="flex flex-col items-center gap-4">
          <Image src="/app-icon.png" alt="" width={72} height={72} className="size-16 rounded-2xl md:size-[72px]" />
          <h2 id="get-it" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Get {APP_INFO.name}
          </h2>
          <p className="text-sm text-muted-foreground">by {APP_INFO.developer}</p>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">{APP_INFO.pricing}</p>
        </div>
        <ul className="flex w-full flex-col divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card text-left">
          {ordered.map((link) => (
            <StoreRow key={link.id} link={link} />
          ))}
        </ul>
      </div>
    </section>
  )
}
