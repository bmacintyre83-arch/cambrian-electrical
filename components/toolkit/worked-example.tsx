import type { WorkedExample } from '@/lib/worked-examples'

export function WorkedExampleCard({ example, label }: { example: WorkedExample; label?: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-background p-3">
      {label && <span className="font-mono text-xs font-medium text-primary">{label}</span>}
      <p className="text-pretty text-sm leading-relaxed">{example.problem}</p>
      <details className="group/solution">
        <summary className="w-fit cursor-pointer text-xs font-medium text-muted-foreground hover:text-foreground">
          <span className="group-open/solution:hidden">Show solution</span>
          <span className="hidden group-open/solution:inline">Hide solution</span>
        </summary>
        <ol className="mt-2 flex flex-col gap-1 border-l-2 border-primary/40 pl-3 font-mono text-xs leading-relaxed text-muted-foreground">
          {example.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
          <li className="font-sans text-sm font-semibold text-foreground">{example.answer}</li>
        </ol>
      </details>
    </div>
  )
}
