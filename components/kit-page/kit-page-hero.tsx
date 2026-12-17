import Image from 'next/image'
import { StoreBadges } from '@/components/home/store-badges'
import { KitPhone } from '@/components/kit-page/kit-phone'
import { KIT_STATUS_LABEL } from '@/lib/kits'
import type { KitPage } from '@/lib/kit-pages'
import type { StoreLink } from '@/lib/store-links'
import { cn } from '@/lib/utils'

const TAGS = ['Works offline', 'No ads', 'One price'] as const

export function KitPageHero({
  kit,
  links,
  previewHref,
}: {
  kit: KitPage
  links: StoreLink[]
  previewHref?: string
}) {
  return (
    <section aria-labelledby="kit-title" className="bg-blueprint overflow-hidden bg-hero text-hero-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 pt-14 md:px-8 md:pt-20 lg:flex-row lg:items-end lg:gap-10">
        <div className="flex flex-col items-start gap-6 pb-4 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both lg:w-1/2 lg:pb-20">
          <span
            className={cn(
              'rounded-md px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-widest',
              kit.status === 'coming-soon'
                ? 'bg-accent text-accent-foreground'
                : 'border border-hero-foreground/25 text-hero-muted',
            )}
          >
            {KIT_STATUS_LABEL[kit.status]}
          </span>

          <div className="flex items-center gap-4">
            <Image
              src={kit.icon || '/placeholder.svg'}
              alt=""
              width={160}
              height={160}
              priority
              className="size-16 rounded-2xl shadow-xl shadow-hero/60 ring-1 ring-hero-foreground/15 md:size-20 md:rounded-3xl"
            />
            <div className="flex flex-col gap-1">
              <h1 id="kit-title" className="text-balance text-4xl font-bold leading-none tracking-tighter md:text-6xl">
                {kit.name}
              </h1>
              <p className="text-sm text-hero-muted">by STUDBUD Apps</p>
            </div>
          </div>

          <p className="max-w-lg text-pretty text-lg leading-relaxed text-hero-muted">
            {kit.summary} Built for {kit.audience}.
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

          <div className="mt-2 flex flex-col gap-3">
            <p className="text-sm text-hero-muted">
              <span className="font-semibold text-hero-foreground">{kit.name}</span>
              {kit.status === 'coming-soon' ? ' is coming soon to' : ' is planned for'}
            </p>
            <StoreBadges links={links} captionClassName="text-hero-muted" eager />
            {previewHref ? (
              <a
                href={previewHref}
                className="w-fit text-sm font-medium text-accent underline underline-offset-4 hover:text-hero-foreground"
              >
                Preview the toolkit in your browser
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex justify-center lg:w-1/2 lg:justify-end">
          <KitPhone kit={kit} />
        </div>
      </div>
    </section>
  )
}
