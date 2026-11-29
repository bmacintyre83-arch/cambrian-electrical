import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Panel({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('rounded-xl border bg-card p-5 md:p-6', className)}>
      <header className="mb-5">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        {description && <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>}
      </header>
      {children}
    </section>
  )
}

export function EngInput({
  id,
  label,
  unit,
  value,
  onChange,
  placeholder,
  highlighted,
}: {
  id: string
  label: string
  unit: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  highlighted?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <div
        className={cn(
          'flex items-center rounded-lg border bg-background transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20',
          highlighted && 'border-accent bg-accent/10',
        )}
      >
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 bg-transparent px-3 py-2.5 font-mono text-sm outline-none placeholder:text-muted-foreground/60"
        />
        <span className="shrink-0 pr-3 font-mono text-sm text-muted-foreground">{unit}</span>
      </div>
    </div>
  )
}

export function Readout({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1 rounded-lg border px-4 py-3',
        emphasis ? 'border-primary bg-primary text-primary-foreground' : 'bg-muted/50',
      )}
    >
      <span
        className={cn(
          'text-xs font-medium uppercase tracking-wider',
          emphasis ? 'text-primary-foreground/70' : 'text-muted-foreground',
        )}
      >
        {label}
      </span>
      <output className="font-mono text-lg font-semibold tabular-nums [overflow-wrap:anywhere]">{value}</output>
    </div>
  )
}

export function Formula({ children }: { children: ReactNode }) {
  return (
    <code className="inline-block rounded-md bg-muted px-2 py-1 font-mono text-xs text-foreground">{children}</code>
  )
}
