'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'

type Mode = 'sci' | 'eng' | 'custom'

const PREFIX_BY_EXP: Record<number, { prefix: string; name: string }> = {
  12: { prefix: 'T', name: 'tera' },
  9: { prefix: 'G', name: 'giga' },
  6: { prefix: 'M', name: 'mega' },
  3: { prefix: 'k', name: 'kilo' },
  0: { prefix: '', name: 'base unit' },
  [-3]: { prefix: 'm', name: 'milli' },
  [-6]: { prefix: 'µ', name: 'micro' },
  [-9]: { prefix: 'n', name: 'nano' },
  [-12]: { prefix: 'p', name: 'pico' },
}

const EXAMPLES = ['4700', '0.0033', '0.000047', '125000000', '0.00000082', '2.2k']

const PREFIX_HOPS = [
  { from: 'MΩ', to: 'kΩ', places: 3, dir: 'right', example: '2.2 MΩ = 2200 kΩ' },
  { from: 'kΩ', to: 'Ω', places: 3, dir: 'right', example: '4.7 kΩ = 4700 Ω' },
  { from: 'A', to: 'mA', places: 3, dir: 'right', example: '0.25 A = 250 mA' },
  { from: 'mA', to: 'µA', places: 3, dir: 'right', example: '1.5 mA = 1500 µA' },
  { from: 'µF', to: 'mF', places: 3, dir: 'left', example: '470 µF = 0.47 mF' },
  { from: 'W', to: 'kW', places: 3, dir: 'left', example: '1500 W = 1.5 kW' },
] as const

const plainFormatter = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  maximumSignificantDigits: 6,
})

export function analyze(value: number, mode: Mode, customExp: number) {
  const abs = Number(Math.abs(value).toPrecision(6))
  const sciExp = Number(abs.toExponential(5).split('e')[1])
  const targetExp = mode === 'sci' ? sciExp : mode === 'eng' ? 3 * Math.floor(sciExp / 3) : customExp

  const plain = plainFormatter.format(abs)
  const pointAt = plain.indexOf('.')
  let digits = plain.replace('.', '').split('')
  let origIdx = pointAt === -1 ? plain.length : pointAt
  let newIdx = origIdx - targetExp

  if (newIdx < 1) {
    const pad = 1 - newIdx
    digits = [...Array(pad).fill('0'), ...digits]
    origIdx += pad
    newIdx += pad
  }
  if (newIdx > digits.length) digits = [...digits, ...Array(newIdx - digits.length).fill('0')]

  let whole = digits.slice(0, newIdx).join('').replace(/^0+(?=\d)/, '')
  const frac = digits.slice(newIdx).join('').replace(/0+$/, '')
  if (whole === '') whole = '0'
  const mantissa = `${value < 0 ? '−' : ''}${whole}${frac ? `.${frac}` : ''}`

  return { digits, origIdx, newIdx, moves: targetExp, mantissa, plain: `${value < 0 ? '−' : ''}${plain}` }
}

export function DigitStrip({ digits, origIdx, newIdx }: { digits: string[]; origIdx: number; newIdx: number }) {
  const lo = Math.min(origIdx, newIdx)
  const hi = Math.max(origIdx, newIdx)

  const slot = (i: number) => (
    <span
      key={`slot-${i}`}
      aria-hidden="true"
      className="relative flex w-3 items-end justify-center pb-1 font-mono text-2xl leading-none"
    >
      {i === newIdx ? (
        <span className="font-bold text-primary">.</span>
      ) : i === origIdx ? (
        <span className="text-muted-foreground/60">.</span>
      ) : null}
    </span>
  )

  return (
    <div className="overflow-x-auto rounded-lg border bg-muted/30 p-4">
      <div className="flex w-max items-stretch">
        {digits.map((d, i) => (
          <span key={`d-${i}`} className="flex">
            {slot(i)}
            <span
              className={cn(
                'flex h-11 w-8 items-center justify-center rounded-md font-mono text-lg tabular-nums',
                i >= lo && i < hi ? 'bg-primary/15 font-semibold text-foreground' : 'text-muted-foreground',
              )}
            >
              {d}
            </span>
          </span>
        ))}
        {slot(digits.length)}
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="font-mono text-base text-muted-foreground/60">.</span> original point
        </span>
        <span className="flex items-center gap-1.5">
          <span className="font-mono text-base font-bold text-primary">.</span> new point
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-3 rounded-sm bg-primary/15" /> places jumped
        </span>
      </p>
    </div>
  )
}

export function DecimalMovement() {
  const [raw, setRaw] = useState('0.000047')
  const [mode, setMode] = useState<Mode>('eng')
  const [customRaw, setCustomRaw] = useState('-3')

  const value = parseEng(raw)
  const customExp = Number.parseInt(customRaw, 10)
  const ready = value !== null && value !== 0 && (mode !== 'custom' || Number.isFinite(customExp))
  const result = ready ? analyze(value, mode, Number.isFinite(customExp) ? customExp : 0) : null

  const moves = result?.moves ?? 0
  const places = Math.abs(moves)
  const direction = moves > 0 ? 'left' : 'right'
  const prefix = PREFIX_BY_EXP[moves]

  return (
    <Panel
      title="Moving the decimal point"
      description="See exactly how many places the decimal jumps, and which way, when a number is rewritten in scientific or engineering notation."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <EngInput id="dm-value" label="Number" unit="" value={raw} onChange={setRaw} placeholder="0.000047" />
            {mode === 'custom' && (
              <EngInput id="dm-exp" label="Target power of 10" unit="" value={customRaw} onChange={setCustomRaw} />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Try</span>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setRaw(ex)}
                className={cn(
                  'rounded-md border px-2 py-1 font-mono text-xs transition-colors hover:bg-muted',
                  raw === ex && 'border-primary text-primary',
                )}
              >
                {ex}
              </button>
            ))}
          </div>

          <div role="radiogroup" aria-label="Target notation" className="inline-flex w-fit rounded-lg border bg-muted/50 p-1">
            {(
              [
                { id: 'sci', label: 'Scientific' },
                { id: 'eng', label: 'Engineering' },
                { id: 'custom', label: 'Any power of 10' },
              ] as const
            ).map((o) => (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={mode === o.id}
                onClick={() => setMode(o.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  mode === o.id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {o.label}
              </button>
            ))}
          </div>

          {result ? (
            <>
              <DigitStrip digits={result.digits} origIdx={result.origIdx} newIdx={result.newIdx} />

              <div className="grid gap-4 sm:grid-cols-2">
                <Readout
                  label="Decimal moved"
                  value={places === 0 ? 'No move' : `${places} place${places === 1 ? '' : 's'} ${direction}`}
                />
                <Readout
                  label="Result"
                  value={`${result.mantissa} × 10^${moves}`}
                  emphasis
                />
              </div>

              <p className="flex items-start gap-2 rounded-lg border bg-card p-3 text-sm leading-relaxed text-pretty">
                {moves > 0 ? (
                  <ArrowLeft className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                ) : (
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                )}
                <span>
                  {places === 0
                    ? `${result.plain} is already in the right form, so the exponent is 0.`
                    : `Moving the decimal ${places} place${places === 1 ? '' : 's'} to the ${direction} makes the number ${
                        moves > 0 ? 'smaller' : 'bigger'
                      }, so the exponent must ${moves > 0 ? 'go up' : 'go down'} by ${places} to keep the value the same: ${
                        result.plain
                      } = ${result.mantissa} × 10^${moves}.`}
                  {prefix && mode !== 'sci' && (
                    <>
                      {' '}
                      As a prefix that is{' '}
                      <span className="font-mono font-semibold">
                        {result.mantissa} {prefix.prefix || '(no prefix)'}
                      </span>{' '}
                      ({prefix.name}).
                    </>
                  )}
                </span>
              </p>
            </>
          ) : (
            <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              Enter a non-zero number to see the decimal move.
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold">The rules</h3>
            <ul className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">Move left, exponent goes up.</span> Each place left
                divides the number by 10, so add 1 to the exponent.
              </li>
              <li>
                <span className="font-medium text-foreground">Move right, exponent goes down.</span> Each place right
                multiplies by 10, so subtract 1 from the exponent.
              </li>
              <li>
                <span className="font-medium text-foreground">Scientific:</span> stop with exactly one non-zero digit
                in front of the point (1 to 9.99…). Any exponent is allowed.
              </li>
              <li>
                <span className="font-medium text-foreground">Engineering:</span> the exponent must be a multiple of 3
                (…, −6, −3, 0, 3, 6, …) so it lines up with a metric prefix. The front number lands between 1 and
                999.
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Formula>{'4700 = 4.7 × 10^3'}</Formula>
              <Formula>{'0.000047 = 47 × 10^−6'}</Formula>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <caption className="border-b bg-muted/50 px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Changing prefixes
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Conversion</th>
                  <th scope="col">Decimal move</th>
                  <th scope="col">Example</th>
                </tr>
              </thead>
              <tbody>
                {PREFIX_HOPS.map((hop) => (
                  <tr key={`${hop.from}-${hop.to}`} className="border-t first:border-t-0">
                    <td className="px-4 py-2 font-mono font-semibold whitespace-nowrap">
                      {hop.from} → {hop.to}
                    </td>
                    <td className="px-2 py-2 whitespace-nowrap text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        {hop.dir === 'left' ? (
                          <ArrowLeft className="size-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        )}
                        {hop.places} {hop.dir}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-xs text-muted-foreground">{hop.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t px-4 py-2 text-xs leading-relaxed text-muted-foreground">
              Going to a smaller prefix (k → base → m) moves the point right; going to a bigger prefix moves it left.
            </p>
          </div>
        </div>
      </div>
    </Panel>
  )
}
