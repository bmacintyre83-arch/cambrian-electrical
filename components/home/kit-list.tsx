import Image from 'next/image'
import { ELECTRICAL_KIT, KIT_STATUS_LABEL, UPCOMING_KITS, type Kit, type KitStatus } from '@/lib/kits'
import { cn } from '@/lib/utils'
import { kitPagePublic } from '@/lib/kit-access'

const STATUS_ORDER: KitStatus[] = ['available', 'coming-soon', 'planned']

const KITS: Kit[] = [ELECTRICAL_KIT, ...UPCOMING_KITS].sort(
  (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status),
)

function StatusPill({ status }: { status: KitStatus }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
        status === 'available' && 'bg-accent text-accent-foreground',
        status === 'coming-soon' && 'bg-hero-foreground text-hero',
        status === 'planned' && 'border border-hero-foreground/25 text-hero-muted',
      )}
    >
      {KIT_STATUS_LABEL[status]}
    </span>
  )
}

export function KitList({
  className,
  availableHref = '#electrical',
  currentSlug,
}: {
  className?: string
  availableHref?: string
  currentSlug?: string
}) {
  return (
    <ul aria-label="All kits and their status" className={cn('flex flex-col', className)}>
      {KITS.map((kit) => {
        const isCurrent = kit.slug === currentSlug
        const row = (
          <>
            <Image
              src={kit.icon || '/placeholder.svg'}
              alt=""
              width={64}
              height={64}
              className={cn('size-8 shrink-0 rounded-lg', kit.status === 'planned' && 'opacity-60')}
            />
            <span
              className={cn(
                'min-w-0 flex-1 text-pretty text-sm font-medium leading-snug',
                kit.status === 'planned' ? 'text-hero-muted' : 'text-hero-foreground',
              )}
            >
              {kit.name}
            </span>
            <StatusPill status={kit.status} />
          </>
        )

        return (
          <li key={kit.slug} className="border-b border-hero-foreground/10 last:border-b-0">
            {kit.status === 'available' || kitPagePublic(kit.slug) ? (
              <a
                href={kit.status === 'available' ? availableHref : `/trades/${kit.slug}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-md py-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent',
                  isCurrent && 'bg-hero-foreground/10 px-2',
                )}
              >
                {row}
              </a>
            ) : (
              <div className="flex items-center gap-3 py-2">{row}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
