'use client'

import { useState } from 'react'
import {
  BOX_VOLUME_PER_CONDUCTOR,
  COMMON_BOXES,
  CONDUCTOR_SIZES,
  COPPER_RESISTANCE,
  dwellingLoad,
  type BoxConductorSize,
  type ConductorSize,
} from '@/lib/cec'
import { parseEng } from '@/lib/electrical'
import { cn } from '@/lib/utils'
import { EngInput, Formula, Panel, Readout } from './primitives'

function useNum(initial: string) {
  const [raw, setRaw] = useState(initial)
  const parsed = parseEng(raw)
  return { raw, setRaw, value: parsed !== null && parsed >= 0 ? parsed : 0, valid: parsed !== null && parsed >= 0 }
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly { value: string; label: string }[]
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

function Toggle({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2 text-sm">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-primary"
      />
      {label}
    </label>
  )
}

function Status({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <p
      role="status"
      className={cn(
        'mt-4 rounded-lg border px-4 py-3 text-sm font-medium',
        ok ? 'border-primary/30 bg-primary/10 text-foreground' : 'border-destructive/40 bg-destructive/10 text-destructive',
      )}
    >
      {children}
    </p>
  )
}

const watts = (w: number) => `${Math.round(w).toLocaleString('en-CA')} W`

function ServiceLoad() {
  const ground = useNum('100')
  const upper = useNum('0')
  const basement = useNum('80')
  const heating = useNum('0')
  const airCon = useNum('3500')
  const range = useNum('12000')
  const tankless = useNum('0')
  const ev = useNum('7200')
  const other = useNum('5000')
  const [hasRange, setHasRange] = useState(true)
  const [interlocked, setInterlocked] = useState(false)

  const r = dwellingLoad({
    groundFloorM2: ground.value,
    upperFloorsM2: upper.value,
    basementM2: basement.value,
    heatingW: heating.value,
    airConW: airCon.value,
    interlocked,
    rangeW: range.value,
    hasRange,
    continuous100W: tankless.value,
    evW: ev.value,
    otherLoadsW: other.value,
  })

  return (
    <Panel
      title="Single Dwelling Service — Rule 8-200"
      description="Calculated load for a single dwelling at 120/240 V. Basement area counts at 75 % (8-110). Enter loads in watts."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <EngInput id="sl-g" label="Ground floor" unit="m²" value={ground.raw} onChange={ground.setRaw} />
        <EngInput id="sl-u" label="Upper floors" unit="m²" value={upper.raw} onChange={upper.setRaw} />
        <EngInput id="sl-b" label="Basement (> 1.8 m)" unit="m²" value={basement.raw} onChange={basement.setRaw} />
        <EngInput id="sl-h" label="Electric heating" unit="W" value={heating.raw} onChange={heating.setRaw} />
        <EngInput id="sl-ac" label="Air conditioning" unit="W" value={airCon.raw} onChange={airCon.setRaw} />
        <EngInput id="sl-r" label="Range rating" unit="W" value={range.raw} onChange={range.setRaw} />
        <EngInput id="sl-t" label="Tankless / pool / spa" unit="W" value={tankless.raw} onChange={tankless.setRaw} />
        <EngInput id="sl-ev" label="EV charger" unit="W" value={ev.raw} onChange={ev.setRaw} />
        <EngInput id="sl-o" label="Other loads > 1500 W" unit="W" value={other.raw} onChange={other.setRaw} />
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <Toggle id="sl-has-range" label="Electric range provided" checked={hasRange} onChange={setHasRange} />
        <Toggle id="sl-interlock" label="Heating and A/C interlocked" checked={interlocked} onChange={setInterlocked} />
      </div>

      <div className="mt-5 overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">Calculated load breakdown</caption>
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Load</th>
              <th scope="col" className="px-4 py-2 font-medium">Demand basis</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Watts</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {r.lines.map((l) => (
              <tr key={l.label}>
                <td className="px-4 py-2 font-medium">{l.label}</td>
                <td className="px-4 py-2 text-muted-foreground">{l.note}</td>
                <td className="px-4 py-2 text-right font-mono tabular-nums">{watts(l.watts)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
        <Readout label="Living area" value={`${r.livingArea.toFixed(1)} m²`} />
        <Readout label="Calculated load" value={watts(r.calculatedW)} />
        <Readout label="Current at 240 V" value={`${r.amps.toFixed(1)} A`} />
        <Readout label="Min. service" value={r.service ? `${r.service} A` : '> 400 A'} emphasis />
      </div>
      {r.governingW === r.minimumW && (
        <p className="mt-3 text-sm text-muted-foreground">
          {`The 8-200(1)(b) minimum of ${r.minimumW / 240} A governs (${r.minimumW === 24000 ? '80 m² or more' : 'less than 80 m²'} above grade).`}
        </p>
      )}
    </Panel>
  )
}

function BoxFill() {
  const [boxId, setBoxId] = useState<string>(COMMON_BOXES[0].id)
  const custom = useNum('')
  const [size, setSize] = useState<BoxConductorSize>('14')
  const conductors = useNum('4')
  const devices = useNum('1')

  const preset = COMMON_BOXES.find((b) => b.id === boxId)
  const volume = boxId === 'custom' ? custom.value : (preset?.volume ?? 0)
  const perConductor = BOX_VOLUME_PER_CONDUCTOR[size]
  const equivalent = Math.round(conductors.value) + Math.round(devices.value) * 2
  const allowed = Math.floor(volume / perConductor)
  const required = equivalent * perConductor
  const ok = volume > 0 && equivalent <= allowed

  return (
    <Panel
      title="Box Fill — Rule 12-3034 & Table 23"
      description="Count each insulated conductor that enters the box. Each device takes the space of two conductors. Use the volume stamped on the box when known."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          id="bf-box"
          label="Box"
          value={boxId}
          onChange={setBoxId}
          options={[
            ...COMMON_BOXES.map((b) => ({ value: b.id, label: `${b.label} (${b.volume} cm³)` })),
            { value: 'custom', label: 'Custom volume' },
          ]}
        />
        {boxId === 'custom' ? (
          <EngInput id="bf-vol" label="Box volume" unit="cm³" value={custom.raw} onChange={custom.setRaw} />
        ) : (
          <SelectField
            id="bf-size"
            label="Largest conductor"
            value={size}
            onChange={(v) => setSize(v as BoxConductorSize)}
            options={Object.keys(BOX_VOLUME_PER_CONDUCTOR).map((s) => ({ value: s, label: `${s} AWG` }))}
          />
        )}
        <EngInput id="bf-n" label="Insulated conductors" unit="qty" value={conductors.raw} onChange={conductors.setRaw} />
        <EngInput id="bf-d" label="Devices" unit="qty" value={devices.raw} onChange={devices.setRaw} />
      </div>
      {boxId === 'custom' && (
        <div className="mt-4 max-w-xs">
          <SelectField
            id="bf-size-custom"
            label="Largest conductor"
            value={size}
            onChange={(v) => setSize(v as BoxConductorSize)}
            options={Object.keys(BOX_VOLUME_PER_CONDUCTOR).map((s) => ({ value: s, label: `${s} AWG` }))}
          />
        </div>
      )}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
        <Readout label="Per conductor" value={`${perConductor} cm³`} />
        <Readout label="Conductor equivalents" value={`${equivalent}`} />
        <Readout label="Volume required" value={`${required.toFixed(1)} cm³`} />
        <Readout label="Max. allowed" value={`${allowed}`} emphasis />
      </div>
      {volume > 0 && (
        <Status ok={ok}>
          {ok
            ? `OK — ${equivalent} of ${allowed} conductor spaces used.`
            : `Overfilled — ${equivalent} conductor equivalents exceeds ${allowed}. Use a larger box or add an extension ring.`}
        </Status>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>Max conductors = box volume ÷ Table 23 volume</Formula>
      </div>
    </Panel>
  )
}

function VoltageDrop() {
  const [size, setSize] = useState<ConductorSize>('14')
  const [phase, setPhase] = useState<'1' | '3'>('1')
  const voltage = useNum('120')
  const current = useNum('12')
  const length = useNum('25')
  const [limit, setLimit] = useState<'3' | '5'>('3')

  const resistance = COPPER_RESISTANCE[size]
  const factor = phase === '1' ? 2 : Math.sqrt(3)
  const drop = (factor * current.value * resistance * length.value) / 1000
  const percent = voltage.value > 0 ? (drop / voltage.value) * 100 : 0
  const ok = percent <= Number(limit)
  const ready = voltage.value > 0 && current.value > 0 && length.value > 0

  return (
    <Panel
      title="Voltage Drop — Rule 8-102"
      description="Copper conductors at 75 °C. Rule 8-102 limits drop to 3 % in a feeder or branch circuit and 5 % from the supply side of the consumer's service to the point of use."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SelectField
          id="vd-size"
          label="Copper size"
          value={size}
          onChange={(v) => setSize(v as ConductorSize)}
          options={CONDUCTOR_SIZES.map((s) => ({ value: s, label: `${s} AWG (${COPPER_RESISTANCE[s]} Ω/km)` }))}
        />
        <SelectField
          id="vd-phase"
          label="System"
          value={phase}
          onChange={(v) => setPhase(v as '1' | '3')}
          options={[
            { value: '1', label: 'Single-phase (2-wire)' },
            { value: '3', label: 'Three-phase' },
          ]}
        />
        <SelectField
          id="vd-limit"
          label="Limit"
          value={limit}
          onChange={(v) => setLimit(v as '3' | '5')}
          options={[
            { value: '3', label: '3 % — branch or feeder' },
            { value: '5', label: '5 % — service to point of use' },
          ]}
        />
        <EngInput id="vd-v" label="Supply voltage" unit="V" value={voltage.raw} onChange={voltage.setRaw} />
        <EngInput id="vd-i" label="Load current" unit="A" value={current.raw} onChange={current.setRaw} />
        <EngInput id="vd-l" label="One-way length" unit="m" value={length.raw} onChange={length.setRaw} />
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Readout label="Voltage drop" value={ready ? `${drop.toFixed(2)} V` : '—'} />
        <Readout label="Percent drop" value={ready ? `${percent.toFixed(2)} %` : '—'} emphasis />
        <Readout label="Voltage at load" value={ready ? `${(voltage.value - drop).toFixed(1)} V` : '—'} />
      </div>
      {ready && (
        <Status ok={ok}>
          {ok ? `Within the ${limit} % limit.` : `Exceeds the ${limit} % limit — increase the conductor size or shorten the run.`}
        </Status>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>1φ: Vd = 2 × I × R × L / 1000</Formula>
        <Formula>3φ: Vd = √3 × I × R × L / 1000</Formula>
      </div>
    </Panel>
  )
}

export function ResidentialWiring() {
  return (
    <div className="flex flex-col gap-6">
      <ServiceLoad />
      <BoxFill />
      <VoltageDrop />
    </div>
  )
}
