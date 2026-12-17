import Image from 'next/image'
import { BrandHeader } from '@/components/brand/brand-header'
import { HomeFooter } from '@/components/home/home-chrome'
import { StoreBadges } from '@/components/home/store-badges'
import { PLUMBING_GROUPS, PLUMBING_TOOLS, type PlumbingGroupId, type PlumbingToolId } from '@/lib/plumbing/tools'
import { getStoreLinks } from '@/lib/store-links'
import { GasSizing } from './tools/gas-sizing'
import { TrapsVenting } from './tools/traps-venting'
import { PlumbingQuestions } from './tools/plumbing-questions'
import { EmergencyResponse } from './tools/emergency-response'

const SAMPLES: Record<PlumbingGroupId, { id: PlumbingToolId; Component: () => React.ReactNode }> = {
  calculators: { id: 'gas', Component: GasSizing },
  reference: { id: 'traps', Component: TrapsVenting },
  study: { id: 'questions', Component: PlumbingQuestions },
  safety: { id: 'emergency', Component: EmergencyResponse },
}

export function PlumbingPreview() {
  // Neither store carries the Plumbing Kit yet, so both badges read "Coming soon".
  const links = getStoreLinks().map((link) => ({ ...link, href: undefined }))

  return (
    <div className="plumbing-kit">
      <BrandHeader />
      <main className="flex flex-col">
        <section aria-labelledby="preview-title" className="border-b border-border bg-card/40">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 md:px-8 md:py-20">
            <span className="w-fit rounded-md bg-accent px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-accent-foreground">
              Coming soon
            </span>
            <div className="flex items-center gap-4">
              <Image
                src="/kits/plumbing-kit.png"
                alt=""
                width={160}
                height={160}
                priority
                className="size-16 rounded-2xl shadow-lg md:size-20 md:rounded-3xl"
              />
              <h1 id="preview-title" className="text-balance text-4xl font-bold leading-none tracking-tighter md:text-6xl">
                Plumbing Kit preview
              </h1>
            </div>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {`A sample from each part of the app. The full kit has ${PLUMBING_TOOLS.length} tools and works offline on site.`}
            </p>
            <StoreBadges links={links} eager />
            <nav aria-label="Jump to a sample">
              <ul className="flex flex-wrap gap-2">
                {PLUMBING_GROUPS.map((group) => (
                  <li key={group.id}>
                    <a
                      href={`#sample-${group.id}`}
                      className="block rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {group.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {PLUMBING_GROUPS.map((group) => (
          <SampleSection key={group.id} groupId={group.id} groupLabel={group.label} />
        ))}
      </main>
      <HomeFooter currentKit="plumbing" />
    </div>
  )
}

function SampleSection({ groupId, groupLabel }: { groupId: PlumbingGroupId; groupLabel: string }) {
  const { id, Component } = SAMPLES[groupId]
  const sample = PLUMBING_TOOLS.find((tool) => tool.id === id)
  const others = PLUMBING_TOOLS.filter((tool) => tool.group === groupId && tool.id !== id)
  if (!sample) return null
  const Symbol = sample.symbol

  return (
    <section id={`sample-${groupId}`} aria-labelledby={`sample-${groupId}-title`} className="scroll-mt-6 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{groupLabel}</p>
          <h2 id={`sample-${groupId}-title`} className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {sample.label}
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{sample.subtitle}</p>
        </div>

        <figure className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
          <figcaption className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <Symbol className="size-5" aria-hidden />
            <span className="text-sm font-medium">{`Sample · ${sample.label}`}</span>
            <span className="ml-auto font-mono text-[11px] uppercase tracking-widest text-primary-foreground/70">
              Try it
            </span>
          </figcaption>
          <div className="p-4 md:p-6">
            <Component />
          </div>
        </figure>

        {others.length > 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium">{`Also in ${groupLabel}`}</p>
            <ul className="flex flex-wrap gap-2">
              {others.map((tool) => (
                <li key={tool.id} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
                  {tool.label}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
