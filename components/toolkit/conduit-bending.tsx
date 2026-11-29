'use client'

import { useState, type ReactNode } from 'react'
import { METRIC_DESIGNATOR, MIN_BEND_RADIUS, TRADE_SIZES, formatLength, fromInches, type LengthUnit } from '@/lib/conduit'
import { Formula, Panel } from './primitives'
import { Segmented } from './conduit-ui'
import { BenderDiagram, BoxOffsetDiagram, KickDiagram } from './conduit-diagrams'
import {
  BackToBack,
  FourPointSaddle,
  Offset,
  RollingOffset,
  SegmentBend,
  StubUp,
  ThreePointSaddle,
} from './conduit-calculators'
import { ConduitFill } from './conduit-fill'

const BENDER_PARTS = [
  { key: 'A', name: 'Hook', use: 'Grips the conduit. Face it toward the end for a stub-up.' },
  { key: 'B', name: 'Arrow', use: 'Line up with the mark for stub-ups and offsets.' },
  { key: 'C', name: 'Rim notch / teardrop', use: 'Centre of the 45° bend in a 3-point saddle.' },
  { key: 'D', name: 'Star', use: 'Back of a 90°. Used for the second bend of back-to-back 90s.' },
] as const

function BenderAnatomy() {
  return (
    <Panel title="Reading a Hand Bender" description="Every mark on the shoe has a job. Learn these four before trusting any calculation.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <figure className="flex items-center rounded-lg border bg-muted/30 p-3">
          <BenderDiagram />
        </figure>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BENDER_PARTS.map((p) => (
            <div key={p.key} className="flex gap-3 rounded-lg border bg-muted/30 p-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
                {p.key}
              </span>
              <div className="min-w-0">
                <dt className="text-sm font-semibold">{p.name}</dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{p.use}</dd>
              </div>
            </div>
          ))}
          <div className="rounded-lg border bg-muted/30 p-3 sm:col-span-2">
            <p className="text-sm font-semibold">Degree marks</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Sight down the handle side: the bend is complete when the conduit lines up with the 10°, 22.5°, 30°, 45° or 60° mark. Over-bend slightly — conduit springs back a few degrees.
            </p>
          </div>
        </dl>
      </div>
    </Panel>
  )
}

function Technique({ title, diagram, steps, formula }: { title: string; diagram: ReactNode; steps: readonly string[]; formula?: string }) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-lg border bg-muted/30 p-4">
      <h4 className="text-sm font-semibold">{title}</h4>
      <figure className="rounded-md border bg-card p-2">{diagram}</figure>
      <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
        {steps.map((s) => (
          <li key={s} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      {formula && <Formula>{formula}</Formula>}
    </article>
  )
}

function BendingTechniques() {
  return (
    <Panel title="Bending Techniques" description="Shop-floor methods that don't need a calculator — and the habits that keep runs straight.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Technique
          title="Kick"
          diagram={<KickDiagram />}
          steps={[
            'A single bend that moves the run away from the wall or floor, usually after a 90.',
            'Put the bender on the floor, conduit in the shoe, and step on the foot pedal for control.',
            'Sight across the pipe to keep the kick in the same plane as the 90.',
          ]}
          formula="Travel = kick height × csc θ"
        />
        <Technique
          title="Box Offset"
          diagram={<BoxOffsetDiagram />}
          steps={[
            'About a ½″ offset so the conduit enters a surface box straight through the knockout.',
            'Make two shallow 10° bends roughly 6″ apart, rolling 180° between them.',
            'Many benders have a box-offset groove — check it against the box before strapping.',
          ]}
          formula="½″ offset at 10° ≈ 2.9″ between bends"
        />
        <article className="flex min-w-0 flex-col gap-3 rounded-lg border bg-muted/30 p-4">
          <h4 className="text-sm font-semibold">Good bending habits</h4>
          <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
            {[
              'Keep heavy foot pressure on the pedal — it stops the conduit from kinking.',
              'Prevent dog-legs: use a torpedo level on the conduit between bends of an offset or saddle.',
              'Make all marks on the same side and roll exactly 180° — a line down the pipe helps.',
              'Measure, mark and bend from the same end of the conduit.',
              'Check the bend against a framing square or the floor before moving on.',
              'Never exceed 360° of bends between pull points (CEC 12-942 / NEC 358.26).',
              'Ream and deburr cut ends so pulling doesn’t strip insulation.',
            ].map((tip) => (
              <li key={tip} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Panel>
  )
}

function BendRadiusTable({ unit }: { unit: LengthUnit }) {
  const f = (inches: number) => formatLength(fromInches(inches, unit), unit)
  return (
    <Panel
      title="Minimum Bend Radius"
      description="Radius to the centreline of a field bend (NEC Ch. 9 Table 2; CEC Table 7 is equivalent). One-shot and full-shoe benders may use the tighter radius."
    >
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[32rem] text-sm">
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">Trade size</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Metric</th>
              <th scope="col" className="px-4 py-2.5 font-medium">One-shot / full shoe</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Other bends</th>
            </tr>
          </thead>
          <tbody className="divide-y font-mono">
            {TRADE_SIZES.map((s) => (
              <tr key={s}>
                <th scope="row" className="px-4 py-2 text-left font-semibold">{`${s}"`}</th>
                <td className="px-4 py-2 text-muted-foreground">{`${METRIC_DESIGNATOR[s]} mm`}</td>
                <td className="px-4 py-2">{f(MIN_BEND_RADIUS[s].oneShot)}</td>
                <td className="px-4 py-2">{f(MIN_BEND_RADIUS[s].other)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

export function ConduitBending() {
  const [unit, setUnit] = useState<LengthUnit>('in')
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-xl border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          Enter lengths as decimals or fractions such as <span className="font-mono text-foreground">12-3/8</span>. Take-ups are typical for common hand benders — always check the deduct stamped on your shoe.
        </p>
        <Segmented
          label="Units"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'in', label: 'Inches' },
            { value: 'mm', label: 'mm' },
          ]}
        />
      </div>
      <BenderAnatomy />
      <div key={unit} className="flex flex-col gap-6">
        <StubUp unit={unit} />
        <BackToBack unit={unit} />
        <Offset unit={unit} />
        <ThreePointSaddle unit={unit} />
        <FourPointSaddle unit={unit} />
        <RollingOffset unit={unit} />
        <SegmentBend unit={unit} />
      </div>
      <BendingTechniques />
      <BendRadiusTable unit={unit} />
      <ConduitFill unit={unit} />
    </div>
  )
}
