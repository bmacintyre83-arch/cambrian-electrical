import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ROOT_DOMAIN, UPCOMING_KITS, getUpcomingKit, kitUrl } from '@/lib/kits'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return UPCOMING_KITS.map((kit) => ({ slug: kit.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kit = getUpcomingKit((await params).slug)
  if (!kit) return {}
  return {
    title: `${kit.name} · Coming soon from STUDBUD Apps`,
    description: `${kit.body} An offline trade toolkit from STUDBUD Apps, coming soon.`,
    alternates: { canonical: kitUrl(kit.slug) },
  }
}

export default async function KitPage({ params }: Props) {
  const kit = getUpcomingKit((await params).slug)
  if (!kit) notFound()

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-5 py-16 text-foreground">
      <div className="flex max-w-xl flex-col items-center gap-6 text-center">
        <Image src={kit.icon} alt="" width={112} height={112} className="size-28 rounded-3xl" priority />
        <span className="rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Coming soon
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{kit.name}</h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{kit.body}</p>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          This offline toolkit is being designed now and will be released in the future, with the same one-price,
          no-ads approach as Electrical Kit.
        </p>
        <a
          href={`https://${ROOT_DOMAIN}`}
          className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          See Electrical Kit, available first
        </a>
      </div>
    </main>
  )
}
