'use client'

import { useState } from 'react'
import { EngInput, Formula, Panel, Readout } from '@/components/toolkit/primitives'
import { formatInches, formatNumber, isUsable, parseNumber } from '@/lib/plumbing/format'
import { DataTable, Segmented } from '../ui'

const ANGLES = [
  { value: '45', label: '45°' },
  { value: '60', label: '60°' },
  { value: '30', label: '30°' },
  { value: '22.5', label: '22½°' },
  { value: '11.25', label: '11¼°' },
]

type Mode = 'simple' | 'rolling'

export function Offsets() {
  const [mode, setMode] = useState<Mode>('simple')
  const [angle, setAngle] = useState('45')
  const [offset, setOffset] = useState('12')
  const [rise, setRise] = useState('12')
  const [roll, setRoll] = useState('9')
  const [allowance, setAllowance] = useState('0')

  const theta = (parseNumber(angle) * Math.PI) / 180
  const trueOffset = mode === 'simple' ? parseNumber(offset) : Math.hypot(parseNumber(rise), parseNumber(roll))
  const travel = trueOffset / Math.sin(theta)
  const setback = trueOffset / Math.tan(theta)
  const cut = travel - 2 * (parseNumber(allowance) || 0)
  const ok = isUsable(trueOffset, travel) && trueOffset > 0

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Offset" description="Measure centre to centre. Enter fractions as 12 1/2.">
        <div className="flex flex-col gap-4">
          <Segmented
            label="Offset type"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'simple', label: 'Simple offset' },
              { value: 'rolling', label: 'Rolling offset' },
            ]}
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Fitting angle</span>
            <Segmented label="Fitting angle" value={angle} onChange={setAngle} options={ANGLES} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {mode === 'simple' ? (
              <EngInput id="off-offset" label="Offset" unit="in" value={offset} onChange={setOffset} />
            ) : (
              <>
                <EngInput id="off-rise" label="Rise" unit="in" value={rise} onChange={setRise} />
                <EngInput id="off-roll" label="Roll" unit="in" value={roll} onChange={setRoll} />
              </>
            )}
            <EngInput id="off-allow" label="Take-off per fitting" unit="in" value={allowance} onChange={setAllowance} />
          </div>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {mode === 'rolling' && <Readout label="True offset" value={ok ? formatInches(trueOffset) : '—'} />}
        <Readout label="Travel (centre to centre)" value={ok ? formatInches(travel) : '—'} emphasis />
        <Readout label="Setback (run)" value={ok ? formatInches(setback) : '—'} />
        <Readout label="Pipe cut length" value={ok && cut > 0 ? formatInches(cut) : '—'} />
      </div>

      <Panel title="Multipliers" description="Multiply the offset by these constants when you are on the job without a calculator.">
        <DataTable
          caption="Offset multipliers"
          head={['Fitting', 'Travel = offset ×', 'Setback = offset ×']}
          rows={ANGLES.map((a) => {
            const t = (Number(a.value) * Math.PI) / 180
            return [a.label, formatNumber(1 / Math.sin(t), 3), formatNumber(1 / Math.tan(t), 3)]
          })}
        />
        <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <Formula>{'Travel = offset ÷ sin θ'}</Formula>, <Formula>{'Setback = offset ÷ tan θ'}</Formula>, and for rolling
            offsets <Formula>{'true offset = √(rise² + roll²)'}</Formula>.
          </p>
          <p>{'Take-off is the distance from the fitting centre to the end of the pipe inside the hub. Subtract it once for each fitting to get the cut length.'}</p>
        </div>
      </Panel>
    </div>
  )
}
