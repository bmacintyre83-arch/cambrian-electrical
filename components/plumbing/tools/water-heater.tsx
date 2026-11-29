'use client'

import { useState } from 'react'
import { EngInput, Formula, Panel, Readout } from '@/components/toolkit/primitives'
import { formatNumber, isUsable, parseNumber } from '@/lib/plumbing/format'
import { PIPE_ID_PRESETS, gallonsPerFoot } from '@/lib/plumbing/pipe-data'
import { Note, SelectField } from '../ui'

export function WaterHeater() {
  const [btu, setBtu] = useState('40000')
  const [efficiency, setEfficiency] = useState('80')
  const [inlet, setInlet] = useState('50')
  const [outlet, setOutlet] = useState('120')
  const [tank, setTank] = useState('50')

  const [pipe, setPipe] = useState('cu-l-3/4')
  const [length, setLength] = useState('60')

  const rise = parseNumber(outlet) - parseNumber(inlet)
  const gph = (parseNumber(btu) * (parseNumber(efficiency) / 100)) / (8.33 * rise)
  const okHeater = isUsable(gph) && rise > 0
  const firstHour = 0.7 * parseNumber(tank) + gph

  const pipeId = PIPE_ID_PRESETS.find((p) => p.value === pipe)?.id ?? Number.NaN
  const gallons = gallonsPerFoot(pipeId) * parseNumber(length)

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Recovery rate" description="Gallons per hour a heater can raise through the temperature rise you enter.">
        <div className="grid gap-4 sm:grid-cols-3">
          <EngInput id="wh-btu" label="Input" unit="BTU/h" value={btu} onChange={setBtu} />
          <EngInput id="wh-eff" label="Efficiency" unit="%" value={efficiency} onChange={setEfficiency} />
          <EngInput id="wh-tank" label="Tank size" unit="US gal" value={tank} onChange={setTank} />
          <EngInput id="wh-in" label="Incoming water" unit="°F" value={inlet} onChange={setInlet} />
          <EngInput id="wh-out" label="Set temperature" unit="°F" value={outlet} onChange={setOutlet} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Readout label="Temperature rise" value={Number.isFinite(rise) ? `${formatNumber(rise, 0)} °F` : '—'} />
          <Readout label="Recovery" value={okHeater ? `${formatNumber(gph, 1)} GPH` : '—'} emphasis />
          <Readout label="Est. first-hour rating" value={okHeater && Number.isFinite(firstHour) ? `${formatNumber(firstHour, 0)} gal` : '—'} />
        </div>
        <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <Formula>{'GPH = BTU/h × efficiency ÷ (8.33 × ΔT)'}</Formula>. One gallon of water weighs 8.33 lb and needs 1 BTU per pound
            for each °F.
          </p>
          <p>{'First-hour rating is estimated as 70% of the tank plus one hour of recovery. Use the rating on the heater label when you have it.'}</p>
        </div>
      </Panel>

      <Panel title="Water held in a pipe" description="Useful for estimating wait time for hot water and for sizing recirculation.">
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField id="vol-pipe" label="Pipe" value={pipe} onChange={setPipe} options={PIPE_ID_PRESETS.map((p) => ({ value: p.value, label: p.label }))} />
          <EngInput id="vol-length" label="Length" unit="ft" value={length} onChange={setLength} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Readout label="Per foot" value={`${formatNumber(gallonsPerFoot(pipeId), 4)} gal`} />
          <Readout label="Total" value={`${formatNumber(gallons, 2)} US gal`} emphasis />
          <Readout label="Total" value={`${formatNumber(gallons * 3.785, 2)} L`} />
        </div>
      </Panel>

      <Note tone="warn">
        {
          'Store hot water at 60 °C (140 °F) or higher to control Legionella, and deliver it to fixtures through a mixing valve at 49 °C (120 °F) or less to prevent scalds.'
        }
      </Note>
    </div>
  )
}
