'use client'

import { useState } from 'react'
import { EngInput, Formula, Panel, Readout } from '@/components/toolkit/primitives'
import { formatNumber, isUsable, parseNumber } from '@/lib/plumbing/format'
import { PIPE_ID_PRESETS } from '@/lib/plumbing/pipe-data'
import { Note, Segmented, SelectField } from '../ui'

type Mode = 'velocity' | 'flow'

export function FlowVelocity() {
  const [mode, setMode] = useState<Mode>('velocity')
  const [preset, setPreset] = useState('cu-l-3/4')
  const [diameter, setDiameter] = useState('0.785')
  const [gpm, setGpm] = useState('8')
  const [velocity, setVelocity] = useState('5')

  const d = parseNumber(diameter)
  const area = (Math.PI / 4) * d * d
  const flowIn = parseNumber(gpm)
  const velIn = parseNumber(velocity)

  const velocityOut = mode === 'velocity' && isUsable(d, flowIn) && d > 0 ? (0.4085 * flowIn) / (d * d) : Number.NaN
  const flowOut = mode === 'flow' && isUsable(d, velIn) && d > 0 ? (velIn * d * d) / 0.4085 : Number.NaN
  const gpmValue = mode === 'velocity' ? flowIn : flowOut
  const fps = mode === 'velocity' ? velocityOut : velIn

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Pipe and flow" description="Choose a pipe or type its inside diameter, then solve for velocity or flow.">
        <div className="flex flex-col gap-4">
          <Segmented
            label="Solve for"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'velocity', label: 'Find velocity' },
              { value: 'flow', label: 'Find flow' },
            ]}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              id="flow-pipe"
              label="Pipe"
              value={preset}
              onChange={(value) => {
                setPreset(value)
                const match = PIPE_ID_PRESETS.find((p) => p.value === value)
                if (match) setDiameter(String(match.id))
              }}
              options={[...PIPE_ID_PRESETS.map((p) => ({ value: p.value, label: p.label })), { value: 'custom', label: 'Custom inside diameter' }]}
            />
            <EngInput
              id="flow-id"
              label="Inside diameter"
              unit="in"
              value={diameter}
              onChange={(value) => {
                setDiameter(value)
                setPreset('custom')
              }}
            />
            {mode === 'velocity' ? (
              <EngInput id="flow-gpm" label="Flow" unit="US gpm" value={gpm} onChange={setGpm} />
            ) : (
              <EngInput id="flow-fps" label="Velocity" unit="ft/s" value={velocity} onChange={setVelocity} />
            )}
          </div>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Readout label="Velocity" value={`${formatNumber(fps)} ft/s`} emphasis={mode === 'velocity'} />
        <Readout label="Velocity" value={`${formatNumber(fps * 0.3048)} m/s`} />
        <Readout label="Flow" value={`${formatNumber(gpmValue)} US gpm`} emphasis={mode === 'flow'} />
        <Readout label="Flow" value={`${formatNumber(gpmValue * 0.06309, 3)} L/s`} />
      </div>

      {Number.isFinite(fps) && fps > 8 && (
        <Note tone="warn">
          {`At ${formatNumber(fps)} ft/s this run is fast enough to cause noise, water hammer and erosion of copper. Consider the next pipe size up.`}
        </Note>
      )}

      <Panel title="How it works">
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <Formula>{'V (ft/s) = 0.4085 × gpm ÷ d²'}</Formula> where <Formula>{'d'}</Formula> is the inside diameter in inches. Flow area
            for this pipe is <span className="font-mono text-foreground">{formatNumber(area, 3)} in²</span>.
          </p>
          <p>
            {
              'Common design guidance for copper water tube keeps cold water at or below about 8 ft/s and hot water at or below about 5 ft/s. Recirculating hot water is often kept lower still. Your design standard or engineer may set different limits.'
            }
          </p>
          <p>{'Apprentice tip: velocity depends on inside diameter, so Type K, L and M tube of the same nominal size give different answers.'}</p>
        </div>
      </Panel>
    </div>
  )
}
