'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { formatEng, parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'
import { ScientificCalculator } from './scientific-calculator'
import { ElectricalUnits } from './electrical-units'
import { DecimalMovement } from './decimal-movement'
import { PrefixLadder } from './prefix-ladder'
import { UsSiUnits } from './us-si-units'

const DEG = Math.PI / 180

function fmt(n: number | null, digits = 4) {
  if (n === null || !Number.isFinite(n)) return '—'
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs >= 1e6 || abs < 1e-3) return n.toExponential(digits - 1)
  return String(Number(n.toPrecision(digits)))
}

const prefixValueFormatter = new Intl.NumberFormat('en-CA', { maximumSignificantDigits: 5 })

function fmtPrefixValue(n: number) {
  if (!Number.isFinite(n)) return '—'
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs >= 1e9 || abs < 1e-6) {
    const [mantissa, exp] = n.toExponential(3).split('e')
    return `${Number(mantissa)} × 10^${Number(exp)}`
  }
  return prefixValueFormatter.format(n)
}

function Toggle<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className="mb-5 inline-flex rounded-lg border bg-muted/50 p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
            value === o.id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const PREFIX_ROWS = [
  { prefix: 'G', name: 'giga', exp: 9 },
  { prefix: 'M', name: 'mega', exp: 6 },
  { prefix: 'k', name: 'kilo', exp: 3 },
  { prefix: '', name: '(base)', exp: 0 },
  { prefix: 'm', name: 'milli', exp: -3 },
  { prefix: 'µ', name: 'micro', exp: -6 },
  { prefix: 'n', name: 'nano', exp: -9 },
  { prefix: 'p', name: 'pico', exp: -12 },
]

function NotationConverter() {
  const [raw, setRaw] = useState('4700')
  const value = parseEng(raw)
  const sci = value === null ? '—' : value.toExponential(3).replace('e', ' × 10^').replace('^+', '^')

  return (
    <Panel
      title="Metric prefixes & notation"
      description="Type any value, with or without a prefix (e.g. 4.7k, 220u, 0.0033), to see it in scientific notation, engineering notation and every common prefix."
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_1fr]">
        <EngInput id="nc-value" label="Value" unit="" value={raw} onChange={setRaw} placeholder="4.7k" />
        <Readout label="Scientific" value={sci} />
        <Readout label="Engineering" value={formatEng(value, '')} emphasis />
      </div>
      <div className="mt-5 overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">Value expressed with each metric prefix</caption>
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Prefix</th>
              <th scope="col" className="px-4 py-2 font-medium">Multiplier</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Value</th>
            </tr>
          </thead>
          <tbody>
            {PREFIX_ROWS.map((row) => (
              <tr key={row.name} className="border-t">
                <td className="px-4 py-2">
                  <span className="font-mono font-semibold">{row.prefix || '—'}</span>{' '}
                  <span className="text-muted-foreground">{row.name}</span>
                </td>
                <td className="px-4 py-2 font-mono text-muted-foreground">{`10^${row.exp}`}</td>
                <td className="px-4 py-2 text-right font-mono tabular-nums whitespace-nowrap">
                  {value === null ? '—' : `${fmtPrefixValue(value / 10 ** row.exp)} ${row.prefix}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

function RectPolar() {
  const [mode, setMode] = useState<'toPolar' | 'toRect'>('toPolar')
  const [a, setA] = useState('30')
  const [b, setB] = useState('40')
  const [mag, setMag] = useState('50')
  const [ang, setAng] = useState('53.13')

  const ra = parseEng(a)
  const rb = parseEng(b)
  const pm = parseEng(mag)
  const pa = Number.parseFloat(ang)

  const polar =
    ra !== null && rb !== null ? { m: Math.hypot(ra, rb), deg: Math.atan2(rb, ra) / DEG } : null
  const rect =
    pm !== null && Number.isFinite(pa) ? { x: pm * Math.cos(pa * DEG), y: pm * Math.sin(pa * DEG) } : null

  return (
    <Panel
      title="Rectangular ↔ polar"
      description="Convert impedances, phasors and power triangles. Real part = R or P, imaginary part = X or Q, magnitude = Z or S."
    >
      <Toggle
        label="Conversion direction"
        value={mode}
        onChange={setMode}
        options={[
          { id: 'toPolar', label: 'Rect → Polar' },
          { id: 'toRect', label: 'Polar → Rect' },
        ]}
      />
      {mode === 'toPolar' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <EngInput id="rp-a" label="Real (a)" unit="" value={a} onChange={setA} />
          <EngInput id="rp-b" label="Imaginary (jb)" unit="" value={b} onChange={setB} />
          <Readout label="Magnitude" value={fmt(polar?.m ?? null)} emphasis />
          <Readout label="Angle" value={polar ? `${fmt(polar.deg)}°` : '—'} emphasis />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <EngInput id="rp-m" label="Magnitude" unit="" value={mag} onChange={setMag} />
          <EngInput id="rp-ang" label="Angle" unit="°" value={ang} onChange={setAng} />
          <Readout label="Real (a)" value={fmt(rect?.x ?? null)} emphasis />
          <Readout label="Imaginary (jb)" value={fmt(rect?.y ?? null)} emphasis />
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Formula>{'|Z| = √(a² + b²)'}</Formula>
        <Formula>{'θ = arctan(b / a)'}</Formula>
        <Formula>{'a = |Z|cos θ'}</Formula>
        <Formula>{'b = |Z|sin θ'}</Formula>
      </div>
    </Panel>
  )
}

type Op = '+' | '−' | '×' | '÷'

function PhasorMath() {
  const [am, setAm] = useState('10')
  const [aa, setAa] = useState('30')
  const [bm, setBm] = useState('5')
  const [ba, setBa] = useState('-45')
  const [op, setOp] = useState<Op>('×')

  const Am = parseEng(am)
  const Aa = Number.parseFloat(aa)
  const Bm = parseEng(bm)
  const Ba = Number.parseFloat(ba)

  let result: { x: number; y: number } | null = null
  if (Am !== null && Bm !== null && Number.isFinite(Aa) && Number.isFinite(Ba)) {
    const ax = Am * Math.cos(Aa * DEG)
    const ay = Am * Math.sin(Aa * DEG)
    const bx = Bm * Math.cos(Ba * DEG)
    const by = Bm * Math.sin(Ba * DEG)
    if (op === '+') result = { x: ax + bx, y: ay + by }
    else if (op === '−') result = { x: ax - bx, y: ay - by }
    else {
      const m = op === '×' ? Am * Bm : Bm === 0 ? Number.NaN : Am / Bm
      const t = (op === '×' ? Aa + Ba : Aa - Ba) * DEG
      result = { x: m * Math.cos(t), y: m * Math.sin(t) }
    }
  }
  const rMag = result ? Math.hypot(result.x, result.y) : null
  const rAng = result ? Math.atan2(result.y, result.x) / DEG : null
  const sign = result && result.y < 0 ? '−' : '+'

  return (
    <Panel
      title="Phasor arithmetic"
      description="Add, subtract, multiply or divide two phasors in polar form. Add and subtract use rectangular form; multiply and divide use magnitudes and angles."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid grid-cols-2 gap-3 rounded-lg border p-3">
          <span className="col-span-2 text-sm font-semibold">Phasor A</span>
          <EngInput id="pa-m" label="Magnitude" unit="" value={am} onChange={setAm} />
          <EngInput id="pa-a" label="Angle" unit="°" value={aa} onChange={setAa} />
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-lg border p-3">
          <span className="col-span-2 text-sm font-semibold">Phasor B</span>
          <EngInput id="pb-m" label="Magnitude" unit="" value={bm} onChange={setBm} />
          <EngInput id="pb-a" label="Angle" unit="°" value={ba} onChange={setBa} />
        </div>
      </div>
      <div className="mt-4">
        <Toggle
          label="Operation"
          value={op}
          onChange={setOp}
          options={(['+', '−', '×', '÷'] as Op[]).map((o) => ({ id: o, label: `A ${o} B` }))}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Readout label="Result (polar)" value={rMag === null ? '—' : `${fmt(rMag)} ∠ ${fmt(rAng)}°`} emphasis />
        <Readout
          label="Result (rectangular)"
          value={result ? `${fmt(result.x)} ${sign} j${fmt(Math.abs(result.y))}` : '—'}
        />
      </div>
    </Panel>
  )
}

function Decibels() {
  const [kind, setKind] = useState<'power' | 'voltage'>('power')
  const [in1, setIn1] = useState('1')
  const [in2, setIn2] = useState('100')
  const [db, setDb] = useState('3')

  const k = kind === 'power' ? 10 : 20
  const unit = kind === 'power' ? 'W' : 'V'
  const v1 = parseEng(in1)
  const v2 = parseEng(in2)
  const gain = v1 && v2 && v1 > 0 && v2 > 0 ? k * Math.log10(v2 / v1) : null
  const dbValue = Number.parseFloat(db)
  const ratio = Number.isFinite(dbValue) ? 10 ** (dbValue / k) : null

  return (
    <Panel title="Decibels" description="Gain or loss between an input and an output, and the ratio a dB value represents.">
      <Toggle
        label="Quantity"
        value={kind}
        onChange={setKind}
        options={[
          { id: 'power', label: 'Power (10 log)' },
          { id: 'voltage', label: 'Voltage / current (20 log)' },
        ]}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <EngInput id="db-in" label="Input" unit={unit} value={in1} onChange={setIn1} />
        <EngInput id="db-out" label="Output" unit={unit} value={in2} onChange={setIn2} />
        <Readout label="Gain" value={gain === null ? '—' : `${fmt(gain)} dB`} emphasis />
      </div>
      <div className="mt-4 grid gap-4 border-t pt-4 sm:grid-cols-3">
        <EngInput id="db-val" label="Decibels" unit="dB" value={db} onChange={setDb} />
        <Readout label="Ratio (out / in)" value={ratio === null ? '—' : fmt(ratio)} />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Formula>{'dB = 10 log(P2 / P1)'}</Formula>
        <Formula>{'dB = 20 log(V2 / V1)'}</Formula>
        <Formula>{'ratio = 10^(dB / k)'}</Formula>
      </div>
    </Panel>
  )
}

function PercentTools() {
  const [measured, setMeasured] = useState('4.62k')
  const [theory, setTheory] = useState('4.7k')
  const [pout, setPout] = useState('850')
  const [pin, setPin] = useState('1000')

  const m = parseEng(measured)
  const t = parseEng(theory)
  const err = m !== null && t ? ((m - t) / t) * 100 : null
  const o = parseEng(pout)
  const i = parseEng(pin)
  const eff = o !== null && i ? (o / i) * 100 : null
  const loss = o !== null && i !== null ? i - o : null

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Percent error" description="Compare a lab measurement with the calculated (theoretical) value.">
        <div className="grid gap-4 sm:grid-cols-2">
          <EngInput id="pe-m" label="Measured" unit="" value={measured} onChange={setMeasured} />
          <EngInput id="pe-t" label="Theoretical" unit="" value={theory} onChange={setTheory} />
        </div>
        <div className="mt-4">
          <Readout label="Error" value={err === null ? '—' : `${fmt(err, 3)} %`} emphasis />
        </div>
        <div className="mt-4">
          <Formula>{'% error = (measured − theoretical) / theoretical × 100'}</Formula>
        </div>
      </Panel>
      <Panel title="Efficiency" description="Efficiency of a motor, transformer or power supply.">
        <div className="grid gap-4 sm:grid-cols-2">
          <EngInput id="ef-o" label="Power out" unit="W" value={pout} onChange={setPout} />
          <EngInput id="ef-i" label="Power in" unit="W" value={pin} onChange={setPin} />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Readout label="Efficiency" value={eff === null ? '—' : `${fmt(eff, 3)} %`} emphasis />
          <Readout label="Losses" value={formatEng(loss, 'W')} />
        </div>
        <div className="mt-4">
          <Formula>{'Eff = P_out / P_in × 100'}</Formula>
        </div>
      </Panel>
    </div>
  )
}

export function ElectricalMath() {
  return (
    <div className="flex flex-col gap-6">
      <ScientificCalculator />
      <NotationConverter />
      <DecimalMovement />
      <PrefixLadder />
      <ElectricalUnits />
      <UsSiUnits />
      <div className="grid gap-6 lg:grid-cols-2">
        <RectPolar />
        <Decibels />
      </div>
      <PhasorMath />
      <PercentTools />
    </div>
  )
}
