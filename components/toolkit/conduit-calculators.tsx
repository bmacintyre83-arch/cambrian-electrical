'use client'

import { useId, useState, type ReactNode } from 'react'
import {
  BENDER_PRESETS,
  MIN_BEND_RADIUS,
  OFFSET_ANGLES,
  TRADE_SHRINK,
  TRADE_SIZES,
  csc,
  formatLength,
  fromInches,
  ninetyGeometry,
  shrinkPerUnit,
  toFraction,
  type LengthUnit,
  type TradeSize,
} from '@/lib/conduit'
import { EngInput, Formula, Panel, Readout } from './primitives'
import { SelectField, Status, Steps, useLength } from './conduit-ui'
import {
  BackToBackDiagram,
  FourPointDiagram,
  OffsetDiagram,
  RollingOffsetDiagram,
  SegmentDiagram,
  StubDiagram,
  ThreePointDiagram,
} from './conduit-diagrams'

type UnitProps = { unit: LengthUnit }

const pick = (unit: LengthUnit, inches: string, mm: string) => (unit === 'mm' ? mm : inches)
const short = (v: number, unit: LengthUnit) =>
  !Number.isFinite(v) ? '—' : unit === 'mm' ? `${Math.round(v)} mm` : toFraction(v)

function CalcLayout({ diagram, children }: { diagram: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <div className="flex min-w-0 flex-col">{children}</div>
      <figure className="flex items-center rounded-lg border bg-muted/30 p-3 lg:self-start">{diagram}</figure>
    </div>
  )
}

const ANGLE_OPTIONS = OFFSET_ANGLES.map((a) => ({ value: String(a), label: `${a}°  ·  × ${csc(a).toFixed(2)}  ·  shrink ${TRADE_SHRINK[a]}/in` }))

function useBender(unit: LengthUnit) {
  const id = useId()
  const [preset, setPreset] = useState<string>(BENDER_PRESETS[0].id)
  const custom = useLength(pick(unit, '5', '125'))
  const chosen = BENDER_PRESETS.find((b) => b.id === preset)
  const takeUp = chosen ? fromInches(chosen.takeUp, unit) : custom.value
  const od = chosen ? fromInches(chosen.od, unit) : 0
  const field = (
    <>
      <SelectField
        id={`${id}-bender`}
        label="Bender shoe"
        value={preset}
        onChange={setPreset}
        options={[...BENDER_PRESETS.map((b) => ({ value: b.id, label: b.label })), { value: 'custom', label: 'Custom take-up' }]}
      />
      {!chosen && (
        <EngInput id={`${id}-tu`} label="Take-up (deduct)" unit={unit} value={custom.raw} onChange={custom.setRaw} />
      )}
    </>
  )
  return { field, takeUp, od, geometry: chosen ? ninetyGeometry(takeUp, od) : null }
}

export function StubUp({ unit }: UnitProps) {
  const id = useId()
  const stub = useLength(pick(unit, '12', '300'))
  const bender = useBender(unit)
  const mark = stub.value - bender.takeUp
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="90° Stub-Up"
      description="Measure the stub height from the end of the conduit, subtract the bender take-up and bend with the arrow on the mark, hook toward the end."
    >
      <CalcLayout
        diagram={<StubDiagram stub={short(stub.value, unit)} mark={short(mark, unit)} takeUp={short(bender.takeUp, unit)} />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <EngInput id={`${id}-stub`} label="Stub height (to back of 90)" unit={unit} value={stub.raw} onChange={stub.setRaw} />
          {bender.field}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Readout label="Mark from end" value={f(mark)} emphasis />
          <Readout label="Take-up" value={f(bender.takeUp)} />
          <Readout label="Centreline radius" value={bender.geometry ? f(bender.geometry.radius) : '—'} />
          <Readout label="Gain" value={bender.geometry ? f(bender.geometry.gain) : '—'} />
        </div>
        {mark <= 0 && <Status ok={false}>Stub is shorter than the take-up — this shoe cannot make it. Cut after bending or use a smaller shoe.</Status>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Formula>{'Mark = stub − take-up'}</Formula>
          <Formula>{'Developed length = π × R ÷ 2'}</Formula>
          <Formula>{'Gain = 2 × take-up − developed length'}</Formula>
        </div>
      </CalcLayout>
    </Panel>
  )
}

export function BackToBack({ unit }: UnitProps) {
  const id = useId()
  const stubA = useLength(pick(unit, '12', '300'))
  const stubB = useLength(pick(unit, '12', '300'))
  const length = useLength(pick(unit, '36', '900'))
  const bender = useBender(unit)
  const gain = bender.geometry?.gain ?? 0
  const cut = stubA.value + stubB.value + length.value - 2 * gain
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="Back-to-Back 90s"
      description="Bend the first stub, then measure the out-to-out distance from the back of that stub and bend the second 90 with the star point on the mark."
    >
      <CalcLayout
        diagram={<BackToBackDiagram length={short(length.value, unit)} stubA={short(stubA.value, unit)} stubB={short(stubB.value, unit)} />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <EngInput id={`${id}-a`} label="First stub" unit={unit} value={stubA.raw} onChange={stubA.setRaw} />
          <EngInput id={`${id}-b`} label="Second stub" unit={unit} value={stubB.raw} onChange={stubB.setRaw} />
          <EngInput id={`${id}-l`} label="Out-to-out" unit={unit} value={length.raw} onChange={length.setRaw} />
          {bender.field}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Readout label="First mark (arrow)" value={f(stubA.value - bender.takeUp)} />
          <Readout label="Second mark (star)" value={`${f(length.value)} from back`} />
          <Readout label="Cut length" value={bender.geometry ? f(cut) : '—'} emphasis />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Formula>{'Cut length = stub 1 + out-to-out + stub 2 − 2 × gain'}</Formula>
        </div>
      </CalcLayout>
    </Panel>
  )
}

export function Offset({ unit }: UnitProps) {
  const id = useId()
  const height = useLength(pick(unit, '6', '150'))
  const distance = useLength(pick(unit, '30', '750'))
  const [angle, setAngle] = useState('30')
  const a = Number(angle)
  const between = height.value * csc(a)
  const shrink = height.value * shrinkPerUnit(a)
  const mark1 = distance.value + shrink
  const mark2 = mark1 - between
  const run = height.value / Math.tan((a * Math.PI) / 180)
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="Offset"
      description="Two equal bends in opposite directions. Measure to the obstacle, add the shrink for mark 1, then measure back toward the end for mark 2. Roll the conduit 180° between bends."
    >
      <CalcLayout
        diagram={
          <OffsetDiagram angle={a} height={short(height.value, unit)} between={short(between, unit)} shrink={short(shrink, unit)} />
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <EngInput id={`${id}-h`} label="Offset height" unit={unit} value={height.raw} onChange={height.setRaw} />
          <EngInput id={`${id}-d`} label="Distance to obstacle" unit={unit} value={distance.raw} onChange={distance.setRaw} />
          <SelectField id={`${id}-a`} label="Bend angle" value={angle} onChange={setAngle} options={ANGLE_OPTIONS} />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Readout label="Between marks" value={f(between)} emphasis />
          <Readout label="Shrink" value={f(shrink)} />
          <Readout label="Multiplier" value={`× ${csc(a).toFixed(3)}`} />
          <Readout label="Mark 1 (at obstacle)" value={f(mark1)} />
          <Readout label="Mark 2 (toward end)" value={f(mark2)} />
          <Readout label="Horizontal run" value={f(run)} />
        </div>
        {mark2 < 0 && <Status ok={false}>Mark 2 falls off the end of the conduit — use a steeper angle or start farther back.</Status>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Formula>{'Between marks = height × csc θ'}</Formula>
          <Formula>{'Shrink = height × tan(θ ÷ 2)'}</Formula>
        </div>
      </CalcLayout>
    </Panel>
  )
}

const SADDLE_STYLES = {
  '45': { center: 45, outer: 22.5, multiplier: 2.5, shrink: 3 / 16, label: '45° centre / 22.5° outers (× 2.5, 3/16" per inch)' },
  '60': { center: 60, outer: 30, multiplier: 2, shrink: 1 / 4, label: '60° centre / 30° outers (× 2, 1/4" per inch)' },
} as const

export function ThreePointSaddle({ unit }: UnitProps) {
  const id = useId()
  const height = useLength(pick(unit, '3', '75'))
  const distance = useLength(pick(unit, '24', '600'))
  const [style, setStyle] = useState<keyof typeof SADDLE_STYLES>('45')
  const s = SADDLE_STYLES[style]
  const shrink = height.value * s.shrink
  const center = distance.value + shrink
  const outer = height.value * s.multiplier
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="3-Point Saddle"
      description="Crosses a round obstacle such as another pipe. Centre the bender's rim notch (teardrop) on the centre mark, then bend the two outer marks the other way."
    >
      <CalcLayout
        diagram={<ThreePointDiagram height={short(height.value, unit)} outer={short(outer, unit)} center={`${s.center}°`} />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <EngInput id={`${id}-h`} label="Obstacle height" unit={unit} value={height.raw} onChange={height.setRaw} />
          <EngInput id={`${id}-d`} label="Distance to centre" unit={unit} value={distance.raw} onChange={distance.setRaw} />
          <SelectField
            id={`${id}-s`}
            label="Bend angles"
            value={style}
            onChange={(v) => setStyle(v as keyof typeof SADDLE_STYLES)}
            options={Object.entries(SADDLE_STYLES).map(([value, o]) => ({ value, label: o.label }))}
          />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Readout label="Centre mark" value={f(center)} emphasis />
          <Readout label="Outer marks" value={`± ${f(outer)}`} />
          <Readout label="First outer" value={f(center - outer)} />
          <Readout label="Shrink" value={f(shrink)} />
        </div>
        <Steps
          items={[
            `Mark the centre at ${short(center, unit)} and bend ${s.center}° on the rim notch.`,
            `Mark ${short(outer, unit)} each side of centre.`,
            `Roll the conduit 180° and bend ${s.outer}° on each outer mark with the arrow.`,
          ]}
        />
      </CalcLayout>
    </Panel>
  )
}

export function FourPointSaddle({ unit }: UnitProps) {
  const id = useId()
  const height = useLength(pick(unit, '4', '100'))
  const width = useLength(pick(unit, '8', '200'))
  const distance = useLength(pick(unit, '30', '750'))
  const [angle, setAngle] = useState('30')
  const a = Number(angle)
  const between = height.value * csc(a)
  const shrink = height.value * shrinkPerUnit(a)
  const mark2 = distance.value + shrink
  const marks = [mark2 - between, mark2, mark2 + width.value, mark2 + width.value + between]
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="4-Point Saddle"
      description="Two offsets back-to-back to clear a square obstacle such as a beam or duct. Bends 2 and 3 sit on the edges of the obstacle."
    >
      <CalcLayout diagram={<FourPointDiagram height={short(height.value, unit)} width={short(width.value, unit)} />}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <EngInput id={`${id}-h`} label="Obstacle height" unit={unit} value={height.raw} onChange={height.setRaw} />
          <EngInput id={`${id}-w`} label="Obstacle width" unit={unit} value={width.raw} onChange={width.setRaw} />
          <EngInput id={`${id}-d`} label="Distance to obstacle" unit={unit} value={distance.raw} onChange={distance.setRaw} />
          <SelectField id={`${id}-a`} label="Bend angle" value={angle} onChange={setAngle} options={ANGLE_OPTIONS} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {marks.map((m, i) => (
            <Readout key={i} label={`Mark ${i + 1}`} value={f(m)} emphasis={i === 1} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Readout label="Between bends" value={f(between)} />
          <Readout label="Total shrink" value={f(2 * shrink)} />
        </div>
        {marks[0] < 0 && <Status ok={false}>Mark 1 falls off the end — start farther back or use a steeper angle.</Status>}
      </CalcLayout>
    </Panel>
  )
}

export function RollingOffset({ unit }: UnitProps) {
  const id = useId()
  const rise = useLength(pick(unit, '6', '150'))
  const roll = useLength(pick(unit, '8', '200'))
  const [angle, setAngle] = useState('45')
  const a = Number(angle)
  const offset = Math.hypot(rise.value, roll.value)
  const rotation = (Math.atan2(roll.value, rise.value) * 180) / Math.PI
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="Rolling Offset"
      description="An offset that moves the conduit both up (rise) and sideways (roll). Bend it as a normal offset using the true offset, rotated in the bender."
    >
      <CalcLayout
        diagram={<RollingOffsetDiagram rise={short(rise.value, unit)} roll={short(roll.value, unit)} offset={short(offset, unit)} />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <EngInput id={`${id}-r`} label="Rise" unit={unit} value={rise.raw} onChange={rise.setRaw} />
          <EngInput id={`${id}-l`} label="Roll" unit={unit} value={roll.raw} onChange={roll.setRaw} />
          <SelectField id={`${id}-a`} label="Bend angle" value={angle} onChange={setAngle} options={ANGLE_OPTIONS} />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Readout label="True offset" value={f(offset)} emphasis />
          <Readout label="Between marks" value={f(offset * csc(a))} />
          <Readout label="Shrink" value={f(offset * shrinkPerUnit(a))} />
          <Readout label="Roll from vertical" value={`${rotation.toFixed(1)}°`} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Formula>{'True offset = √(rise² + roll²)'}</Formula>
          <Formula>{'Rotation = atan(roll ÷ rise)'}</Formula>
        </div>
      </CalcLayout>
    </Panel>
  )
}

export function SegmentBend({ unit }: UnitProps) {
  const id = useId()
  const radius = useLength(pick(unit, '24', '600'))
  const angleIn = useLength('90')
  const shotsIn = useLength('10')
  const [size, setSize] = useState<TradeSize>('2')
  const shots = Math.max(2, Math.floor(shotsIn.value))
  const total = Math.min(angleIn.value, 180)
  const developed = (Math.PI * radius.value * total) / 180
  const spacing = developed / (shots - 1)
  const minRadius = fromInches(MIN_BEND_RADIUS[size].other, unit)
  const ok = radius.value >= minRadius
  const f = (v: number) => formatLength(v, unit)

  return (
    <Panel
      title="Segment (Concentric) Bend"
      description="Large-radius bends built from many small shots — used for big conduit, concentric bends in a rack, or when no shoe matches the radius."
    >
      <CalcLayout diagram={<SegmentDiagram shots={shots} radius={short(radius.value, unit)} spacing={short(spacing, unit)} />}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <EngInput id={`${id}-r`} label="Centreline radius" unit={unit} value={radius.raw} onChange={radius.setRaw} />
          <EngInput id={`${id}-a`} label="Total angle" unit="°" value={angleIn.raw} onChange={angleIn.setRaw} />
          <EngInput id={`${id}-n`} label="Number of shots" unit="shots" value={shotsIn.raw} onChange={shotsIn.setRaw} />
          <SelectField
            id={`${id}-s`}
            label="Trade size"
            value={size}
            onChange={(v) => setSize(v as TradeSize)}
            options={TRADE_SIZES.map((t) => ({ value: t, label: `${t}"` }))}
          />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Readout label="Shot spacing" value={f(spacing)} emphasis />
          <Readout label="Degrees per shot" value={`${(total / shots).toFixed(1)}°`} />
          <Readout label="Developed length" value={f(developed)} />
          <Readout label="Min. radius" value={f(minRadius)} />
        </div>
        <Status ok={ok}>
          {ok
            ? `Radius is above the ${short(minRadius, unit)} minimum for ${size}" conduit.`
            : `Too tight — ${size}" conduit needs at least ${short(minRadius, unit)} to the centreline.`}
        </Status>
        <div className="mt-4 flex flex-wrap gap-2">
          <Formula>{'Developed length = 2πR × angle ÷ 360'}</Formula>
          <Formula>{'Spacing = developed length ÷ (shots − 1)'}</Formula>
        </div>
      </CalcLayout>
    </Panel>
  )
}
