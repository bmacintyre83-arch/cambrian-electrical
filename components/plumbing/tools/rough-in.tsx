'use client'

import { useState } from 'react'
import { Panel } from '@/components/toolkit/primitives'
import { DataTable, Note, Segmented } from '../ui'

type Fixture = 'toilet' | 'lav' | 'shower'

function ToiletPlan() {
  return (
    <svg viewBox="0 0 300 220" role="img" aria-labelledby="toilet-title" className="w-full rounded-lg border bg-background text-foreground">
      <title id="toilet-title">Toilet rough-in plan: 12 in from finished wall to flange centre, 15 in minimum to each side</title>
      <path d="M20 20h260" stroke="currentColor" strokeWidth="6" />
      <text x="24" y="14" fontSize="10" fill="currentColor">Finished back wall</text>
      <rect x="110" y="26" width="80" height="34" rx="4" fill="var(--muted)" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="150" cy="112" rx="38" ry="48" fill="var(--muted)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="150" cy="100" r="12" fill="var(--primary)" opacity="0.35" stroke="var(--primary)" strokeWidth="2" />
      <path d="M150 23v77" stroke="var(--accent)" strokeWidth="2" />
      <path d="M146 27l4-4 4 4M146 96l4 4 4-4" stroke="var(--accent)" strokeWidth="2" fill="none" />
      <text x="158" y="76" fontSize="11" fontWeight="600" fill="currentColor">12 in</text>
      <path d="M150 190H40M150 190h110" stroke="var(--accent)" strokeWidth="2" />
      <path d="M44 186l-4 4 4 4M256 186l4 4-4 4" stroke="var(--accent)" strokeWidth="2" fill="none" />
      <path d="M40 30v170M260 30v170" stroke="currentColor" strokeDasharray="4 3" />
      <text x="62" y="208" fontSize="10" fill="currentColor">15 in min</text>
      <text x="182" y="208" fontSize="10" fill="currentColor">15 in min</text>
      <text x="124" y="124" fontSize="9" fill="currentColor">Flange</text>
      <path d="M200 40h40" stroke="var(--primary)" strokeWidth="3" />
      <circle cx="226" cy="40" r="4" fill="var(--primary)" />
      <text x="204" y="56" fontSize="9" fill="currentColor">Supply 6 in left</text>
    </svg>
  )
}

function Elevation({ fixture }: { fixture: Exclude<Fixture, 'toilet'> }) {
  const marks =
    fixture === 'lav'
      ? [
          { y: 120, label: 'Drain 18 to 20 in', color: 'var(--primary)' },
          { y: 104, label: 'Supplies 21 in, 4 in apart', color: 'var(--accent)' },
          { y: 86, label: 'Rim 32 to 34 in', color: 'currentColor' },
        ]
      : [
          { y: 136, label: 'Valve 48 in', color: 'var(--accent)' },
          { y: 48, label: 'Head 78 to 80 in', color: 'var(--primary)' },
        ]
  const toY = (inches: number) => 196 - inches * 2
  return (
    <svg viewBox="0 0 300 220" role="img" aria-labelledby={`${fixture}-title`} className="w-full rounded-lg border bg-background text-foreground">
      <title id={`${fixture}-title`}>{fixture === 'lav' ? 'Lavatory rough-in heights above finished floor' : 'Shower rough-in heights above finished floor'}</title>
      <path d="M20 196h260" stroke="currentColor" strokeWidth="4" />
      <text x="24" y="212" fontSize="10" fill="currentColor">Finished floor</text>
      <path d="M40 20v176" stroke="currentColor" strokeWidth="1" />
      {[0, 12, 24, 36, 48, 60, 72, 84].map((i) => (
        <g key={i}>
          <path d={`M36 ${toY(i)}h8`} stroke="currentColor" />
          <text x="10" y={toY(i) + 3} fontSize="8" fill="currentColor">{`${i}"`}</text>
        </g>
      ))}
      {fixture === 'lav' ? (
        <>
          <path d="M120 86h90v10a30 30 0 0 1-30 24h-30a30 30 0 0 1-30-24z" fill="var(--muted)" stroke="currentColor" strokeWidth="1.5" />
          <path d="M165 120v6a10 10 0 0 1-20 0" stroke="var(--primary)" strokeWidth="3" fill="none" />
          <circle cx="150" cy="104" r="4" fill="var(--accent)" />
          <circle cx="180" cy="104" r="4" fill="var(--accent)" />
        </>
      ) : (
        <>
          <path d="M150 48v12" stroke="var(--primary)" strokeWidth="3" />
          <path d="M150 60l-14 10h28z" fill="var(--primary)" opacity="0.5" />
          <path d="M150 60v76" stroke="currentColor" strokeDasharray="3 3" />
          <circle cx="150" cy="100" r="8" fill="var(--accent)" opacity="0.6" />
          <rect x="138" y="128" width="24" height="16" rx="3" fill="var(--muted)" stroke="currentColor" />
          <path d="M100 196h100v-6H100z" fill="var(--muted)" stroke="currentColor" />
        </>
      )}
      {marks.map((m) => (
        <g key={m.label}>
          <path d={`M44 ${m.y}H120`} stroke={m.color} strokeDasharray="2 3" />
          <text x="216" y={m.y + 3} fontSize="10" fill="currentColor">{m.label}</text>
        </g>
      ))}
    </svg>
  )
}

export function RoughIn() {
  const [fixture, setFixture] = useState<Fixture>('toilet')
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Rough-in diagrams" description="Common residential dimensions, measured from finished wall and finished floor.">
        <div className="flex flex-col gap-4">
          <Segmented
            label="Fixture"
            value={fixture}
            onChange={setFixture}
            options={[
              { value: 'toilet', label: 'Water closet' },
              { value: 'lav', label: 'Lavatory' },
              { value: 'shower', label: 'Shower' },
            ]}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {fixture === 'toilet' ? <ToiletPlan /> : <Elevation fixture={fixture} />}
            <ul className="flex flex-col gap-2 text-sm leading-relaxed">
              {(fixture === 'toilet'
                ? [
                    'Standard rough is 12 in from finished wall. 10 in and 14 in bowls exist for tight or old work.',
                    'Keep at least 15 in from the flange centre to any side wall or fixture, and 21 in clear in front.',
                    'Set the flange on top of the finished floor and anchor it.',
                    'Supply stub is about 6 in left of centre and 6 to 8 in above the floor.',
                  ]
                : fixture === 'lav'
                  ? [
                      'Drain stub-out sits 18 to 20 in above the finished floor, centred on the bowl.',
                      'Hot on the left, cold on the right, roughly 4 in either side of centre.',
                      'Pedestal and wall-hung sinks need blocking in the wall before drywall.',
                      'Check the manufacturer sheet. Vessel sinks and vanities vary widely.',
                    ]
                  : [
                      'Mixing valve at about 48 in, or 28 to 34 in for a tub filler.',
                      'Shower head arm at 78 to 80 in for most adults.',
                      'Scald-guard valves are required: pressure-balance or thermostatic, limited to 49 °C (120 °F).',
                      'Use the valve plaster guard to set depth from the finished tile face.',
                    ]
              ).map((p) => (
                <li key={p} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      <Panel title="Rough-in heights at a glance" description="Typical heights above finished floor. Always confirm with the fixture spec sheet.">
        <DataTable
          caption="Typical residential rough-in heights"
          head={['Fixture', 'Drain', 'Supply', 'Notes']}
          rows={[
            ['Water closet', '12 in from wall', '6 to 8 in AFF', 'Flange on finished floor'],
            ['Lavatory', '18 to 20 in', '21 in', 'Rim at 32 to 34 in'],
            ['Kitchen sink', '16 to 18 in', '20 in', 'Lower for garburator'],
            ['Bathtub', 'Per tub', 'Valve 28 to 34 in', 'Spout about 4 in above rim'],
            ['Shower', 'Centre of base', 'Valve 48 in', 'Head 78 to 80 in'],
            ['Washer box', '42 in standpipe', '42 to 48 in', 'Standpipe 18 to 42 in above trap'],
            ['Dishwasher', 'To sink tailpiece', 'Under sink', 'High loop or air gap'],
            ['Hose bib', 'None', '18 to 24 in', 'Frost-free in cold climates'],
          ]}
        />
      </Panel>

      <Note>{'Nail plates are needed where pipe is closer than 32 mm (1 1/4 in) to the face of a stud or joist.'}</Note>
    </div>
  )
}
