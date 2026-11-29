'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  type BandColor,
  DIGIT_COLORS,
  MULTIPLIER_COLORS,
  TOLERANCE_COLORS,
  colorByName,
  formatEng,
} from '@/lib/electrical'
import { Panel, Readout } from './primitives'

function BandSelect({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string
  label: string
  options: BandColor[]
  value: string
  onChange: (v: string) => void
}) {
  const current = colorByName(value)
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-lg border bg-background pl-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-full border border-foreground/20"
          style={{ backgroundColor: current.hex }}
        />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent py-2.5 pr-3 text-sm outline-none"
        >
          {options.map((o) => (
            <option key={o.name} value={o.name}>
              {o.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export function ResistorCode() {
  const [bandCount, setBandCount] = useState<4 | 5>(4)
  const [digits, setDigits] = useState(['Yellow', 'Violet', 'Black'])
  const [multiplier, setMultiplier] = useState('Red')
  const [tolerance, setTolerance] = useState('Gold')

  const activeDigits = digits.slice(0, bandCount === 4 ? 2 : 3)
  const significand = Number(activeDigits.map((d) => colorByName(d).digit).join(''))
  const resistance = significand * (colorByName(multiplier).multiplier ?? 1)
  const tol = colorByName(tolerance).tolerance ?? 0
  const min = resistance * (1 - tol / 100)
  const max = resistance * (1 + tol / 100)

  const bands = [...activeDigits, multiplier, tolerance].map(colorByName)
  const ordinal = ['1st', '2nd', '3rd']

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Resistor Colour Code" description="Choose each band colour to decode the resistance and tolerance.">
        <div role="radiogroup" aria-label="Number of bands" className="mb-6 inline-flex rounded-lg border bg-muted p-1">
          {([4, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={bandCount === n}
              onClick={() => setBandCount(n)}
              className={cn(
                'rounded-md px-4 py-1.5 text-sm font-medium transition-colors',
                bandCount === n ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {n}-band
            </button>
          ))}
        </div>

        <figure className="mb-8 flex items-center justify-center py-4" aria-label="Resistor preview">
          <div aria-hidden="true" className="h-1 w-10 bg-muted-foreground/50 sm:w-20" />
          <div className="relative flex h-16 w-56 items-center gap-3 rounded-[2rem] bg-[#e8d3a8] px-8 shadow-inner sm:w-72">
            {bands.slice(0, -1).map((b, i) => (
              <span key={i} className="h-full w-3 sm:w-4" style={{ backgroundColor: b.hex }} />
            ))}
            <span className="ml-auto h-full w-3 sm:w-4" style={{ backgroundColor: bands[bands.length - 1].hex }} />
          </div>
          <div aria-hidden="true" className="h-1 w-10 bg-muted-foreground/50 sm:w-20" />
          <figcaption className="sr-only">
            {bands.map((b) => b.name).join(', ')}
          </figcaption>
        </figure>

        <div className={cn('grid grid-cols-2 gap-4', bandCount === 4 ? 'md:grid-cols-4' : 'md:grid-cols-5')}>
          {activeDigits.map((d, i) => (
            <BandSelect
              key={i}
              id={`band-${i}`}
              label={`${ordinal[i]} digit`}
              options={DIGIT_COLORS}
              value={d}
              onChange={(v) => setDigits((prev) => prev.map((p, j) => (j === i ? v : p)))}
            />
          ))}
          <BandSelect id="band-mult" label="Multiplier" options={MULTIPLIER_COLORS} value={multiplier} onChange={setMultiplier} />
          <BandSelect id="band-tol" label="Tolerance" options={TOLERANCE_COLORS} value={tolerance} onChange={setTolerance} />
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Readout label="Resistance" value={`${formatEng(resistance, 'Ω')} ±${tol}%`} emphasis />
        <Readout label="Minimum" value={formatEng(min, 'Ω')} />
        <Readout label="Maximum" value={formatEng(max, 'Ω')} />
      </div>
    </div>
  )
}
