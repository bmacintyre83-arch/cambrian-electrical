'use client'

import { useState } from 'react'
import { EngInput, Formula, Panel, Readout } from '@/components/toolkit/primitives'
import { formatNumber, isUsable, parseNumber } from '@/lib/plumbing/format'
import { DataTable, Note } from '../ui'

const PSI_PER_FT = 0.433
const KPA_PER_PSI = 6.895

export function PressureHead() {
  const [psi, setPsi] = useState('60')
  const [supply, setSupply] = useState('65')
  const [height, setHeight] = useState('30')

  const p = parseNumber(psi)
  const s = parseNumber(supply)
  const h = parseNumber(height)
  const left = s - h * PSI_PER_FT
  const okLeft = isUsable(s, h)

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Convert pressure" description="Pressure in psi converted to kPa and to the height of water column it can lift.">
        <div className="grid gap-4 sm:grid-cols-3">
          <EngInput id="pr-psi" label="Pressure" unit="psi" value={psi} onChange={setPsi} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Readout label="kPa" value={formatNumber(p * KPA_PER_PSI, 1)} />
          <Readout label="Feet of head" value={`${formatNumber(p / PSI_PER_FT, 1)} ft`} emphasis />
          <Readout label="Metres of head" value={`${formatNumber((p * KPA_PER_PSI) / 9.81, 2)} m`} />
        </div>
      </Panel>

      <Panel title="Pressure at an upper floor" description="Static pressure only. Flowing pressure is lower once friction loss in pipe, meters and fittings is added.">
        <div className="grid gap-4 sm:grid-cols-2">
          <EngInput id="pr-supply" label="Pressure at the main" unit="psi" value={supply} onChange={setSupply} />
          <EngInput id="pr-height" label="Height of fixture above it" unit="ft" value={height} onChange={setHeight} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Readout label="Lost to elevation" value={okLeft ? `${formatNumber(h * PSI_PER_FT, 1)} psi` : '—'} />
          <Readout label="Static pressure left" value={okLeft ? `${formatNumber(left, 1)} psi` : '—'} emphasis />
          <Readout label="Static pressure left" value={okLeft ? `${formatNumber(left * KPA_PER_PSI, 0)} kPa` : '—'} />
        </div>
        {okLeft && left < 20 && (
          <div className="mt-4">
            <Note tone="warn">{'Under about 20 psi many fixtures and valves will not work well. A booster pump or larger piping may be needed.'}</Note>
          </div>
        )}
        {okLeft && s > 80 && (
          <div className="mt-4">
            <Note tone="warn">{'Supply pressure above 80 psi generally calls for a pressure-reducing valve on the building service.'}</Note>
          </div>
        )}
      </Panel>

      <Panel title="Quick numbers">
        <DataTable
          caption="Pressure and head conversion constants"
          head={['Relationship', 'Value']}
          rows={[
            ['1 ft of water', '0.433 psi'],
            ['1 psi', '2.31 ft of water'],
            ['1 m of water', '9.81 kPa'],
            ['1 psi', '6.895 kPa'],
            ['1 bar', '100 kPa · 14.5 psi'],
          ]}
        />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <Formula>{'psi = ft × 0.433'}</Formula> {'is the one every apprentice should know without looking it up.'}
        </p>
      </Panel>
    </div>
  )
}
