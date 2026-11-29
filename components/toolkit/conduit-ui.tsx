'use client'

import { useState, type ReactNode } from 'react'
import { parseLength } from '@/lib/conduit'
import { cn } from '@/lib/utils'

export function useLength(initial: string) {
  const [raw, setRaw] = useState(initial)
  const parsed = parseLength(raw)
  const valid = parsed !== null && parsed >= 0
  return { raw, setRaw, value: valid ? parsed : 0, valid }
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly { value: string; label: string }[]
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: T
  onChange: (value: T) => void
  options: readonly { value: T; label: string }[]
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-lg border bg-muted/50 p-1">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'rounded-md px-3 py-1.5 font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Status({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <p
      role="status"
      className={cn(
        'mt-4 rounded-lg border px-4 py-3 text-sm font-medium',
        ok ? 'border-primary/30 bg-primary/10 text-foreground' : 'border-destructive/40 bg-destructive/10 text-destructive',
      )}
    >
      {children}
    </p>
  )
}

export function Steps({ items }: { items: readonly ReactNode[] }) {
  return (
    <ol className="mt-5 flex flex-col gap-2 rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
            {i + 1}
          </span>
          <span className="min-w-0 pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  )
}
