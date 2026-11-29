'use client'

import { useId, useState } from 'react'
import { AlertTriangle, Check, RotateCcw } from 'lucide-react'
import type { TradeCalc } from '@/lib/trade-calcs'
import { cn } from '@/lib/utils'

export function CalcTool({ calc }: { calc: TradeCalc }) {
  const baseId = useId()
  const defaults = () => Object.fromEntries(calc.inputs.map((i) => [i.id, String(i.default)]))
  const [raw, setRaw] = useState<Record<string, string>>(defaults)

  const values: Record<string, number> = {}
  const invalid = new Set<string>()
  for (const input of calc.inputs) {
    const n = Number(raw[input.id])
    const empty = raw[input.id]?.trim() === ''
    if (empty || !Number.isFinite(n) || (input.min !== undefined && n < input.min) || (input.max !== undefined && n > input.max)) {
      invalid.add(input.id)
    }
    values[input.id] = n
  }
  const results = invalid.size ? [] : calc.compute(values)

  return (
    <section aria-label="Calculator" className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form
        className="flex flex-col gap-4 rounded-xl border bg-card p-5 md:p-6"
        onSubmit={(e) => e.preventDefault()}
        noValidate
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Inputs</h2>
          <button
            type="button"
            onClick={() => setRaw(defaults())}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset
          </button>
        </div>
        {calc.inputs.map((input) => {
          const id = `${baseId}-${input.id}`
          const bad = invalid.has(input.id)
          const fieldClass = cn(
            'h-11 w-full rounded-md border bg-background px-3 text-base tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            bad && 'border-destructive',
          )
          return (
            <div key={input.id} className="flex flex-col gap-1.5">
              <label htmlFor={id} className="text-sm font-medium">
                {input.label}
                {input.unit ? <span className="ml-1 font-normal text-muted-foreground">{`(${input.unit})`}</span> : null}
              </label>
              {input.options ? (
                <select
                  id={id}
                  value={raw[input.id]}
                  onChange={(e) => setRaw((r) => ({ ...r, [input.id]: e.target.value }))}
                  className={fieldClass}
                >
                  {input.options.map((o) => (
                    <option key={o.label} value={String(o.value)}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  type="number"
                  inputMode="decimal"
                  step={input.step ?? 'any'}
                  min={input.min}
                  max={input.max}
                  value={raw[input.id]}
                  aria-invalid={bad || undefined}
                  onChange={(e) => setRaw((r) => ({ ...r, [input.id]: e.target.value }))}
                  className={fieldClass}
                />
              )}
            </div>
          )
        })}
      </form>

      <div className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-5 md:p-6" aria-live="polite">
          <h2 className="text-lg font-semibold tracking-tight">Results</h2>
          {invalid.size ? (
            <p className="leading-relaxed text-muted-foreground">Enter a valid number in every highlighted field.</p>
          ) : (
            <dl className="flex flex-col divide-y">
              {results.map((r) => (
                <div key={r.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
                  <dt className="text-sm text-muted-foreground">{r.label}</dt>
                  <dd className="flex items-center gap-2 text-xl font-semibold tabular-nums tracking-tight">
                    {r.tone === 'warn' ? (
                      <AlertTriangle aria-label="Check" className="size-4 shrink-0 text-destructive" />
                    ) : r.tone === 'ok' ? (
                      <Check aria-label="OK" className="size-4 shrink-0 text-primary" />
                    ) : null}
                    {r.value}
                  </dd>
                  {r.detail ? <dd className="text-sm leading-relaxed text-muted-foreground">{r.detail}</dd> : null}
                </div>
              ))}
            </dl>
          )}
        </div>
        {calc.notes?.length ? (
          <ul className="flex flex-col gap-2 rounded-xl border border-dashed p-4 text-sm leading-relaxed text-muted-foreground">
            {calc.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
