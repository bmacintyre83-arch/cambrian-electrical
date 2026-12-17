import Image from 'next/image'
import { ELECTRICAL_KIT, KIT_STATUS_LABEL, UPCOMING_KITS, type Kit } from '@/lib/kits'
import { cn } from '@/lib/utils'

// Electrical sits in the centre tile, matching the store feature graphic.
const GRID_ORDER = ['plumbing', 'hvac', 'carpentry', 'welding', 'electrical', 'automotive', 'diesel', 'masonry', 'millwright']

// Tiles are narrow, so they carry a short label; screen readers get the full one.
const TILE_LABEL: Record<Kit['status'], string> = { available: 'Available', 'coming-soon': 'Soon', planned: '' }

const ALL_KITS: Kit[] = [ELECTRICAL_KIT, ...UPCOMING_KITS]

export function KitGrid({
  className,
  liveHref = '#electrical',
  featureLive = true,
}: {
  className?: string
  liveHref?: string
  featureLive?: boolean
}) {
  const kits = GRID_ORDER.map((slug) => ALL_KITS.find((kit) => kit.slug === slug)).filter((kit): kit is Kit =>
    Boolean(kit),
  )

  return (
    <ul aria-label="STUDBUD Apps trade kits" className={cn('grid grid-cols-3 gap-3 sm:gap-4', className)}>
      {kits.map((kit, index) => {
        const live = featureLive && kit.slug === ELECTRICAL_KIT.slug
        const tile = (
          <>
            <Image
              src={kit.icon || '/placeholder.svg'}
              alt=""
              width={224}
              height={224}
              priority={live}
              className={cn(
                'aspect-square h-auto w-full',
                kit.status === 'planned' && 'opacity-60 grayscale-[35%]',
                kit.status === 'coming-soon' && 'opacity-90',
              )}
            />
            <span
              className={cn(
                'absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-t-md px-2 pb-1 pt-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
                kit.status === 'available' && featureLive && 'bg-accent text-accent-foreground',
                kit.status === 'available' && !featureLive && 'sr-only',
                kit.status === 'coming-soon' && 'bg-hero-foreground text-hero',
                kit.status === 'planned' && 'sr-only',
              )}
            >
              <span aria-hidden="true">{TILE_LABEL[kit.status]}</span>
              <span className="sr-only">{KIT_STATUS_LABEL[kit.status]}</span>
            </span>
          </>
        )

        return (
          <li
            key={kit.slug}
            style={{ animationDelay: `${index * 60}ms` }}
            title={kit.name}
            className="group relative duration-500 animate-in fade-in zoom-in-95 fill-mode-both hover:z-20 focus-within:z-20"
          >
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -top-2 z-20 -translate-y-full whitespace-nowrap rounded-md bg-hero-foreground px-2.5 py-1 text-xs font-semibold text-hero opacity-0 shadow-lg transition-all duration-200 group-hover:-top-3 group-hover:opacity-100 group-focus-within:-top-3 group-focus-within:opacity-100 sm:text-sm',
                index % 3 === 0 && 'left-0',
                index % 3 === 1 && 'left-1/2 -translate-x-1/2',
                index % 3 === 2 && 'right-0',
              )}
            >
              {kit.name}
            </span>
            {live ? (
              <a
                href={liveHref}
                className="relative block overflow-hidden rounded-2xl shadow-xl shadow-hero/60 outline outline-4 outline-offset-[3px] outline-accent transition-transform hover:-translate-y-1 focus-visible:outline-hero-foreground sm:rounded-3xl"
              >
                {tile}
                <span className="sr-only">{kit.name}</span>
              </a>
            ) : (
              <div className="relative overflow-hidden rounded-2xl shadow-lg shadow-hero/50 sm:rounded-3xl">
                {tile}
                <span className="sr-only">{kit.name}</span>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
