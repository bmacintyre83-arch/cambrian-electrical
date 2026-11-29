'use client'

import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { analyze, DigitStrip } from './decimal-movement'
import { EngInput, Panel, Readout } from './primitives'

const RUNGS = [
  { exp: 12, symbol: 'T', name: 'Tera' },
  { exp: 9, symbol: 'G', name: 'Giga' },
  { exp: 6, symbol: 'M', name: 'Mega' },
  { exp: 3, symbol: 'k', name: 'kilo' },
  { exp: 0, symbol: '', name: 'Base unit' },
  { exp: -3, symbol: 'm', name: 'milli' },
  { exp: -6, symbol: 'µ', name: 'micro' },
  { exp: -9, symbol: 'n', name: 'nano' },
  { exp: -12, symbol: 'p', name: 'pico' },
] as const

const UNITS = ['Ω', 'A', 'V', 'W', 'F', 'H', 'Hz'] as const

type Rung = (typeof RUNGS)[number]

function expLabel(exp: number) {
  return exp === 0 ? '10^0' : `10^${exp > 0 ? exp : `−${-exp}`}`
}

function RungButton({
  rung,
  unit,
  role,
  onClick,
}: {
  rung: Rung
  unit: string
  role: 'from' | 'to' | 'between' | 'idle'
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={role === 'from' || role === 'to'}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left transition-colors',
        role === 'from' && 'border-primary bg-primary text-primary-foreground',
        role === 'to' && 'border-primary bg-primary/15 text-foreground',
        role === 'between' && 'border-dashed bg-muted/50',
        role === 'idle' && 'hover:bg-muted',
      )}
    >
      <span className="flex items-baseline gap-2">
        <span className="w-10 font-mono text-base font-semibold">{rung.symbol + unit}</span>
        <span className="text-sm">{rung.name}</span>
      </span>
      <span className="flex items-center gap-2">
        {role === 'from' && <span className="text-xs font-medium uppercase tracking-wider">From</span>}
        {role === 'to' && <span className="text-xs font-medium uppercase tracking-wider text-primary">To</span>}
        <span className={cn('font-mono text-xs', role === 'from' ? 'opacity-80' : 'text-muted-foreground')}>
          {expLabel(rung.exp)}
        </span>
      </span>
    </button>
  )
}

export function PrefixLadder() {
  const [raw, setRaw] = useState('4.7')
  const [unit, setUnit] = useState<string>('Ω')
  const [fromExp, setFromExp] = useState(3)
  const [toExp, setToExp] = useState(-3)
  const [picking, setPicking] = useState<'from' | 'to'>('to')

  const value = Number.parseFloat(raw)
  const valid = Number.isFinite(value) && value !== 0

  const shift = toExp - fromExp
  const places = Math.abs(shift)
  const direction = shift < 0 ? 'right' : 'left'
  const goingDown = toExp < fromExp
  const result = valid ? analyze(value, 'custom', shift) : null

  const fromRung = RUNGS.find((r) => r.exp === fromExp)!
  const toRung = RUNGS.find((r) => r.exp === toExp)!
  const lo = Math.min(fromExp, toExp)
  const hi = Math.max(fromExp, toExp)

  const path = RUNGS.filter((r) => r.exp >= lo && r.exp <= hi)
  if (!goingDown) path.reverse()
  const hops = valid
    ? path.map((r) => ({ rung: r, mantissa: analyze(value, 'custom', r.exp - fromExp).mantissa }))
    : []

  function handleRung(exp: number) {
    if (picking === 'from') {
      setFromExp(exp)
      setPicking('to')
    } else {
      setToExp(exp)
    }
  }

  return (
    <Panel
      title="Prefix ladder: Tera to pico"
      description="Each step on the ladder is 3 decimal places. Going down the ladder to a smaller prefix moves the decimal right. Going up to a bigger prefix moves it left."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div role="radiogroup" aria-label="Choose which end to set" className="grid grid-cols-2 rounded-lg border bg-muted/50 p-1">
            {(['from', 'to'] as const).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={picking === p}
                onClick={() => setPicking(p)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors',
                  picking === p ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Set {p}
              </button>
            ))}
          </div>

          <ol className="flex flex-col gap-1" aria-label="Metric prefix ladder">
            {RUNGS.map((r, i) => {
              const role =
                r.exp === fromExp ? 'from' : r.exp === toExp ? 'to' : r.exp > lo && r.exp < hi ? 'between' : 'idle'
              const next = RUNGS[i + 1]
              const hopActive = Boolean(next) && lo !== hi && r.exp <= hi && next.exp >= lo
              return (
                <li key={r.exp} className="flex flex-col gap-1">
                  <RungButton rung={r} unit={unit} role={role} onClick={() => handleRung(r.exp)} />
                  {next && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex items-center gap-1.5 pl-4 font-mono text-xs',
                        hopActive ? 'text-primary' : 'text-muted-foreground/60',
                      )}
                    >
                      {hopActive && !goingDown ? (
                        <ArrowUp className="size-3" />
                      ) : (
                        <ArrowDown className="size-3" />
                      )}
                      {hopActive ? `3 places ${direction}` : '3 places'}
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tap a rung to set the {picking === 'from' ? 'starting' : 'target'} prefix.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <EngInput
              id="pl-value"
              label={`Value in ${fromRung.symbol + unit}`}
              unit={fromRung.symbol + unit}
              value={raw}
              onChange={setRaw}
              placeholder="4.7"
            />
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">Unit</span>
              <div className="flex flex-wrap gap-1">
                {UNITS.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    aria-pressed={unit === u}
                    className={cn(
                      'h-9 min-w-9 rounded-md border px-2 font-mono text-sm transition-colors hover:bg-muted',
                      unit === u && 'border-primary text-primary',
                    )}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {result ? (
            <>
              <DigitStrip digits={result.digits} origIdx={result.origIdx} newIdx={result.newIdx} />

              <div className="grid gap-4 sm:grid-cols-2">
                <Readout
                  label="Decimal moved"
                  value={
                    places === 0
                      ? 'No move'
                      : `${places} places ${direction} (${places / 3} step${places === 3 ? '' : 's'})`
                  }
                />
                <Readout label="Answer" value={`${result.mantissa} ${toRung.symbol + unit}`} emphasis />
              </div>

              <p className="flex items-start gap-2 rounded-lg border bg-card p-3 text-sm leading-relaxed text-pretty">
                {direction === 'right' ? (
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                ) : (
                  <ArrowLeft className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                )}
                <span>
                  {places === 0
                    ? 'Same prefix, so the decimal stays where it is.'
                    : `${fromRung.name} to ${toRung.name.toLowerCase()} is ${places / 3} step${
                        places === 3 ? '' : 's'
                      } ${goingDown ? 'down' : 'up'} the ladder. ${places / 3} × 3 = ${places} places ${direction}. ${
                        goingDown
                          ? 'The prefix gets smaller, so you need more of them: the number gets bigger.'
                          : 'The prefix gets bigger, so you need fewer of them: the number gets smaller.'
                      }`}
                </span>
              </p>

              {hops.length > 1 && (
                <div className="overflow-hidden rounded-lg border">
                  <p className="border-b bg-muted/50 px-4 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Step by step
                  </p>
                  <ol className="divide-y">
                    {hops.map((h, i) => (
                      <li key={h.rung.exp} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
                        <span className="flex items-center gap-2 text-sm">
                          <span className="flex size-5 items-center justify-center rounded-full bg-muted font-mono text-xs">
                            {i}
                          </span>
                          {h.rung.name}
                          {i > 0 && (
                            <span className="text-xs text-muted-foreground">(3 places {direction})</span>
                          )}
                        </span>
                        <span className="min-w-0 break-all font-mono text-sm font-semibold">
                          {h.mantissa} {h.rung.symbol + unit}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </>
          ) : (
            <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              Enter a non-zero number to see the decimal move.
            </p>
          )}
        </div>
      </div>
    </Panel>
  )
}
