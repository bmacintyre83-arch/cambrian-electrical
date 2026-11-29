'use client'

import { useState } from 'react'
import { formatEng, parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'

function useEng(initial: string) {
  const [raw, setRaw] = useState(initial)
  return { raw, setRaw, value: parseEng(raw) }
}

function positive(...values: (number | null)[]): boolean {
  return values.every((v) => v !== null && v > 0)
}

function Reactance() {
  const f = useEng('60')
  const l = useEng('100m')
  const c = useEng('10u')
  const ok = positive(f.value, l.value, c.value)
  const xl = ok ? 2 * Math.PI * f.value! * l.value! : null
  const xc = ok ? 1 / (2 * Math.PI * f.value! * c.value!) : null
  const f0 = positive(l.value, c.value) ? 1 / (2 * Math.PI * Math.sqrt(l.value! * c.value!)) : null

  return (
    <Panel title="Reactance & Resonance" description="Inductive and capacitive reactance at a given frequency, plus LC resonant frequency.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <EngInput id="x-f" label="Frequency" unit="Hz" value={f.raw} onChange={f.setRaw} />
        <EngInput id="x-l" label="Inductance" unit="H" value={l.raw} onChange={l.setRaw} />
        <EngInput id="x-c" label="Capacitance" unit="F" value={c.raw} onChange={c.setRaw} />
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Readout label="XL" value={formatEng(xl, 'Ω')} />
        <Readout label="XC" value={formatEng(xc, 'Ω')} />
        <Readout label="Resonant f₀" value={formatEng(f0, 'Hz')} emphasis />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>XL = 2πfL</Formula>
        <Formula>XC = 1 / (2πfC)</Formula>
        <Formula>f₀ = 1 / (2π√LC)</Formula>
      </div>
    </Panel>
  )
}

function TimeConstant() {
  const r = useEng('10k')
  const c = useEng('100u')
  const tau = positive(r.value, c.value) ? r.value! * c.value! : null

  return (
    <Panel title="RC Time Constant" description="Charge reaches ~63.2% at 1τ and is considered complete at 5τ.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <EngInput id="tau-r" label="Resistance" unit="Ω" value={r.raw} onChange={r.setRaw} />
        <EngInput id="tau-c" label="Capacitance" unit="F" value={c.raw} onChange={c.setRaw} />
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Readout label="τ (1 time constant)" value={formatEng(tau, 's')} emphasis />
        <Readout label="5τ (fully charged)" value={formatEng(tau !== null ? tau * 5 : null, 's')} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>τ = R × C</Formula>
        <Formula>{'vC(t) = Vs(1 − e^(−t/τ))'}</Formula>
      </div>
    </Panel>
  )
}

function ThreePhase() {
  const vl = useEng('600')
  const il = useEng('40')
  const pf = useEng('0.85')
  const pfValid = pf.value !== null && pf.value > 0 && pf.value <= 1
  const ok = positive(vl.value, il.value) && pfValid
  const s = ok ? Math.sqrt(3) * vl.value! * il.value! : null
  const p = s !== null ? s * pf.value! : null
  const q = s !== null ? s * Math.sin(Math.acos(pf.value!)) : null

  return (
    <Panel title="Three-Phase Power" description="Balanced three-phase load using line voltage, line current, and power factor.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <EngInput id="tp-v" label="Line voltage" unit="V" value={vl.raw} onChange={vl.setRaw} />
        <EngInput id="tp-i" label="Line current" unit="A" value={il.raw} onChange={il.setRaw} />
        <EngInput id="tp-pf" label="Power factor" unit="cos θ" value={pf.raw} onChange={pf.setRaw} />
      </div>
      {!pfValid && pf.raw !== '' && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          Power factor must be between 0 and 1.
        </p>
      )}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Readout label="Real power P" value={formatEng(p, 'W')} emphasis />
        <Readout label="Reactive power Q" value={formatEng(q, 'VAR')} />
        <Readout label="Apparent power S" value={formatEng(s, 'VA')} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>S = √3 × VL × IL</Formula>
        <Formula>P = S × PF</Formula>
        <Formula>Q = S × sin θ</Formula>
      </div>
    </Panel>
  )
}

export function AcCircuits() {
  return (
    <div className="flex flex-col gap-6">
      <Reactance />
      <TimeConstant />
      <ThreePhase />
    </div>
  )
}
