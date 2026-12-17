import Image from 'next/image'
import type { StoreLink } from '@/lib/store-links'
import { cn } from '@/lib/utils'

function Badge({ link, eager }: { link: StoreLink; eager?: boolean }) {
  // The Google Play artwork ships with built-in clear space, so it is drawn larger
  // and pulled in to sit at the same visual height as the Microsoft badge.
  const isPlay = link.id === 'google-play'
  return (
    <Image
      src={link.badge.src}
      alt={link.href ? link.badge.alt : ''}
      width={link.badge.width}
      height={link.badge.height}
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      className={cn('w-auto', isPlay ? '-mx-3 -my-3 h-[72px]' : 'h-12')}
    />
  )
}

export function StoreBadges({
  links,
  className,
  captionClassName = 'text-muted-foreground',
  eager = false,
}: {
  links: StoreLink[]
  className?: string
  captionClassName?: string
  /** Load immediately; set for badges shown above the fold. */
  eager?: boolean
}) {
  return (
    <ul className={cn('flex flex-wrap items-start gap-x-4 gap-y-5', className)}>
      {links.map((link) => (
        <li key={link.id} className="flex flex-col items-start gap-2">
          {link.href ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg outline-offset-4 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Badge link={link} eager={eager} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <div className="flex flex-col items-start gap-2" aria-label={`${link.store}: coming soon`} role="group">
              <div className="opacity-40 grayscale" aria-hidden="true">
                <Badge link={link} eager={eager} />
              </div>
            </div>
          )}
          <span className={cn('text-xs', captionClassName)}>
            {link.href ? link.devices : `Coming soon · ${link.devices}`}
          </span>
        </li>
      ))}
    </ul>
  )
}
