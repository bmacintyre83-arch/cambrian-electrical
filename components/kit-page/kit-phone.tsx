import Image from 'next/image'
import { ChevronRight, Search } from 'lucide-react'
import { KIT_PAGE_GROUPS, type KitPage } from '@/lib/kit-pages'

// A drawn phone showing the kit's real tool list, standing in for screenshots
// until the kit ships.
export function KitPhone({ kit }: { kit: KitPage }) {
  const calculators = kit.tools.filter((tool) => tool.group === 'calculators').slice(0, 4)
  const others = kit.tools.filter((tool) => tool.group !== 'calculators').slice(0, 3)

  return (
    <figure className="relative w-72 max-w-full translate-y-6 duration-700 animate-in fade-in slide-in-from-bottom-8 fill-mode-both md:w-80">
      <div className="rounded-[2.75rem] bg-foreground p-2.5 shadow-2xl shadow-hero ring-1 ring-hero-foreground/20">
        <div aria-hidden="true" className="overflow-hidden rounded-[2.25rem] bg-background text-foreground">
          <div className="flex flex-col gap-4 bg-header px-5 pb-5 pt-4 text-header-foreground">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span>9:41</span>
              <span className="h-5 w-20 rounded-full bg-foreground" />
              <span>100%</span>
            </div>
            <div className="flex items-center gap-3">
              <Image src={kit.icon || '/placeholder.svg'} alt="" width={64} height={64} className="size-9 rounded-xl" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold leading-tight">{kit.name}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-75">STUDBUD Apps</span>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-background/15 px-3 py-2 text-xs opacity-90">
              <Search className="size-3.5" />
              Find a tool
            </div>
          </div>

          <div className="flex flex-col gap-4 px-4 pb-10 pt-4">
            <ToolBlock label={KIT_PAGE_GROUPS[0].label} tools={calculators} />
            <ToolBlock label="More in the kit" tools={others} />
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        {`A preview of the ${kit.name} home screen, listing tools such as ${kit.tools
          .slice(0, 3)
          .map((tool) => tool.label)
          .join(', ')}.`}
      </figcaption>
    </figure>
  )
}

function ToolBlock({ label, tools }: { label: string; tools: KitPage['tools'] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="px-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <ul className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
        {tools.map(({ id, label: name, blurb, Icon }) => (
          <li key={id} className="flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-b-0">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-xs font-semibold">{name}</span>
              <span className="truncate text-[10px] text-muted-foreground">{blurb}</span>
            </span>
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
          </li>
        ))}
      </ul>
    </div>
  )
}
