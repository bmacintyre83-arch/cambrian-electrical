import { Check } from 'lucide-react'
import type { TradeTool } from '@/lib/trade-kits'

export function PlannedTool({ tool }: { tool: TradeTool }) {
  return (
    <section aria-labelledby="planned-title" className="flex flex-col gap-5 rounded-xl border bg-card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="planned-title" className="text-lg font-semibold tracking-tight">
          What this tool will do
        </h2>
        <span className="rounded-full border border-dashed border-primary/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
          In design
        </span>
      </div>
      <ul className="flex flex-col gap-3">
        {tool.scope.map((item) => (
          <li key={item} className="flex items-start gap-3 leading-relaxed">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check aria-hidden="true" className="size-3.5" />
            </span>
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="grid min-h-40 place-items-center rounded-lg border border-dashed bg-background [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:12px_12px]"
      >
        <span className="rounded-md bg-background px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Workspace
        </span>
      </div>
    </section>
  )
}
