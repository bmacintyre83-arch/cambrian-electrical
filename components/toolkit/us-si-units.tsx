'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Formula, Panel, Readout } from './primitives'

type Conversion = {
  id: string
  quantity: string
  usUnit: string
  usSymbol: string
  siSymbol: string
  factorText: string
  toUs: (si: number) => number
  toSi: (us: number) => number
}

function linear(siPerUs: number) {
  return {
    toUs: (si: number) => si * siPerUs,
    toSi: (us: number) => us / siPerUs,
  }
}

const CONVERSIONS: Conversion[] = [
  { id: 'ft', quantity: 'Length', usUnit: 'foot', usSymbol: 'ft', siSymbol: 'm', factorText: '1 m = 3.281 ft', ...linear(3.281) },
  { id: 'in', quantity: 'Length', usUnit: 'inch', usSymbol: 'in', siSymbol: 'cm', factorText: '1 cm = 0.3937 in', ...linear(0.3937) },
  { id: 'mi', quantity: 'Length', usUnit: 'mile', usSymbol: 'mi', siSymbol: 'km', factorText: '1 km = 0.6214 mi', ...linear(0.6214) },
  { id: 'lb', quantity: 'Mass', usUnit: 'pound', usSymbol: 'lb', siSymbol: 'kg', factorText: '1 kg = 2.205 lb', ...linear(2.205) },
  { id: 'lbf', quantity: 'Force', usUnit: 'pound force', usSymbol: 'lbf', siSymbol: 'N', factorText: '1 N = 0.2248 lbf', ...linear(0.2248) },
  {
    id: 'degF',
    quantity: 'Temperature',
    usUnit: 'degree Fahrenheit',
    usSymbol: '°F',
    siSymbol: '°C',
    factorText: '°C = (5/9)(°F − 32°)',
    toUs: (c) => (c * 9) / 5 + 32,
    toSi: (f) => ((f - 32) * 5) / 9,
  },
  { id: 'fts', quantity: 'Velocity', usUnit: 'feet per second', usSymbol: 'ft/s', siSymbol: 'm/s', factorText: '1 m/s = 3.281 ft/s', ...linear(3.281) },
  { id: 'psf', quantity: 'Pressure', usUnit: 'pounds per square foot', usSymbol: 'lb/ft²', siSymbol: 'kPa', factorText: '1 kPa = 20.89 lb/ft²', ...linear(20.89) },
  { id: 'hp', quantity: 'Mechanical power', usUnit: 'horsepower', usSymbol: 'hp', siSymbol: 'W', factorText: '1 W = 1.341 × 10^-3 hp', ...linear(1.341e-3) },
  { id: 'ftlb', quantity: 'Work energy', usUnit: 'foot-pound', usSymbol: 'ft·lb', siSymbol: 'J', factorText: '1 J = 0.7376 ft·lb', ...linear(0.7376) },
  { id: 'btu', quantity: 'Heat energy', usUnit: 'British thermal unit', usSymbol: 'Btu', siSymbol: 'J', factorText: '1 J = 9.485 × 10^-4 Btu', ...linear(9.485e-4) },
  { id: 'ft2', quantity: 'Area', usUnit: 'square foot', usSymbol: 'ft²', siSymbol: 'm²', factorText: '1 m² = 10.76 ft²', ...linear(10.76) },
  { id: 'in2', quantity: 'Area', usUnit: 'square inch', usSymbol: 'in²', siSymbol: 'mm²', factorText: '1 mm² = 1.550 × 10^-3 in²', ...linear(1.55e-3) },
]

const selectClass =
  'h-10 w-full rounded-md border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function formatNumber(n: number) {
  if (!Number.isFinite(n)) return '—'
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs >= 1e6 || abs < 1e-3) {
    const [mantissa, exp] = n.toExponential(4).split('e')
    return `${Number(mantissa)} × 10^${Number(exp)}`
  }
  return Number(n.toPrecision(5)).toString()
}

function FactorText({ text }: { text: string }) {
  const parts = text.split(/10\^(-?\d+)/)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i}>
            10<sup>{part.replace('-', '−')}</sup>
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

export function UsSiUnits() {
  const [conversionId, setConversionId] = useState('ft')
  const [direction, setDirection] = useState<'siToUs' | 'usToSi'>('usToSi')
  const [value, setValue] = useState('10')

  const conversion = CONVERSIONS.find((c) => c.id === conversionId) ?? CONVERSIONS[0]
  const fromSymbol = direction === 'siToUs' ? conversion.siSymbol : conversion.usSymbol
  const toSymbol = direction === 'siToUs' ? conversion.usSymbol : conversion.siSymbol
  const parsed = value.trim() === '' ? null : Number(value)
  const result =
    parsed === null || Number.isNaN(parsed)
      ? null
      : direction === 'siToUs'
        ? conversion.toUs(parsed)
        : conversion.toSi(parsed)

  return (
    <Panel
      title="U.S. Customary system and SI units"
      description="Table 4-3. Each factor shows how many U.S. units equal one SI unit. Multiply by the factor to go from SI to U.S.; divide by it to go from U.S. to SI."
    >
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">U.S. Customary units with their SI conversion factors</caption>
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">Quantity</th>
              <th scope="col" className="px-3 py-2 font-medium">U.S. unit</th>
              <th scope="col" className="px-3 py-2 font-medium">Symbol</th>
              <th scope="col" className="px-3 py-2 font-medium">SI conversion factor</th>
            </tr>
          </thead>
          <tbody>
            {CONVERSIONS.map((c, i) => {
              const firstOfQuantity = i === 0 || CONVERSIONS[i - 1].quantity !== c.quantity
              return (
                <tr
                  key={c.id}
                  className={cn('border-t', c.id === conversionId && 'bg-primary/10')}
                >
                  <th scope="row" className="whitespace-nowrap px-3 py-2 text-left font-medium">
                    {firstOfQuantity ? c.quantity : <span className="sr-only">{c.quantity}</span>}
                  </th>
                  <td className="px-3 py-2">{c.usUnit}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">{c.usSymbol}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    <FactorText text={c.factorText} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-lg border bg-background/40 p-4">
        <h4 className="text-sm font-semibold">Try a conversion</h4>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ussi-unit" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Unit
            </label>
            <select
              id="ussi-unit"
              className={selectClass}
              value={conversionId}
              onChange={(e) => setConversionId(e.target.value)}
            >
              {CONVERSIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {`${c.quantity}: ${c.usSymbol} ↔ ${c.siSymbol}`}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ussi-direction" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Direction
            </label>
            <select
              id="ussi-direction"
              className={selectClass}
              value={direction}
              onChange={(e) => setDirection(e.target.value as 'siToUs' | 'usToSi')}
            >
              <option value="usToSi">{`${conversion.usSymbol} → ${conversion.siSymbol}`}</option>
              <option value="siToUs">{`${conversion.siSymbol} → ${conversion.usSymbol}`}</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ussi-value" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Value
            </label>
            <div className="flex h-10 items-center rounded-md border bg-background focus-within:ring-2 focus-within:ring-ring">
              <input
                id="ussi-value"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full min-w-0 bg-transparent px-3 font-mono text-sm outline-none"
              />
              <span className="shrink-0 pr-3 font-mono text-sm text-muted-foreground">{fromSymbol}</span>
            </div>
          </div>
        </div>
        <Readout
          label="Result"
          value={result === null ? '—' : `${formatNumber(result)} ${toSymbol}`}
          emphasis
        />
        <Formula>
          {conversion.id === 'degF' ? (
            direction === 'usToSi' ? '°C = (5/9)(°F − 32)' : '°F = (9/5)(°C) + 32'
          ) : (
            <>
              {direction === 'siToUs'
                ? `${conversion.usSymbol} = ${conversion.siSymbol} × factor (`
                : `${conversion.siSymbol} = ${conversion.usSymbol} ÷ factor (`}
              <FactorText text={conversion.factorText} />)
            </>
          )}
        </Formula>
      </div>
    </Panel>
  )
}
