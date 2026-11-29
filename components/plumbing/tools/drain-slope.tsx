'use client'

import { useState } from 'react'
import { EngInput, Formula, Panel, Readout } from '@/components/toolkit/primitives'
import { formatInches, formatNumber, isUsable, parseNumber } from '@/lib/plumbing/format'
import { DataTable, Note, Segmented } from '../ui'

type Mode = 'fall' | 'grade'

const GRADES = [
  { value: '0.0625', label: '1/16" per ft' },
  { value: '0.125', label: '1/8" per ft' },
  { value: '0.25', label: '1/4" per ft' },
  { value: '0.5', label: '1/2" per ft' },
]

export function DrainSlope() {
  const [mode, setMode] = useState<Mode>('fall')
  const [run, setRun] = useState('24')
  const [grade, setGrade] = useState('0.25')
  const [fall, setFall] = useState('6')

  const runFt = parseNumber(run)
  const gradeIn = mode === 'fall' ? parseNumber(grade) : parseNumber(fall) / runFt
  const fallIn = mode === 'fall' ? runFt * gradeIn : parseNumber(fall)
  const ok = isUsable(runFt, gradeIn, fallIn) && runFt > 0
  const percent = (gradeIn / 12) * 100

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Run and grade" description="Fractions such as 1/4 or 2 1/2 work in every field.">
        <div className="flex flex-col gap-4">
          <Segmented
            label="Solve for"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'fall', label: 'Find total fall' },
              { value: 'grade', label: 'Find grade' },
            ]}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <EngInput id="slope-run" label="Horizontal run" unit="ft" value={run} onChange={setRun} />
            {mode === 'fall' ? (
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Grade</span>
                <Segmented label="Grade" value={grade} onChange={setGrade} options={GRADES} />
              </div>
            ) : (
              <EngInput id="slope-fall" label="Measured fall" unit="in" value={fall} onChange={setFall} />
            )}
          </div>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-3">
        <Readout label="Total fall" value={ok ? `${formatInches(fallIn)} (${formatNumber(fallIn * 25.4, 0)} mm)` : '—'} emphasis={mode === 'fall'} />
        <Readout label="Grade" value={ok ? `${formatInches(gradeIn)} per ft` : '—'} emphasis={mode === 'grade'} />
        <Readout label="Percent / ratio" value={ok ? `${formatNumber(percent)}% · 1 in ${formatNumber(100 / percent, 0)}` : '—'} />
      </div>

      {ok && mode === 'grade' && gradeIn < 0.125 && (
        <Note tone="warn">{'Less than 1/8" per foot is below the minimum for most building drains. Check the size and code minimum for this pipe.'}</Note>
      )}

      <Panel title="Common minimum grades" description="Typical minimums for horizontal drainage. Confirm against the code adopted where you work.">
        <DataTable
          caption="Common minimum drainage grades"
          head={['Pipe size', 'IPC minimum', 'Metric equivalent']}
          rows={[
            ['2 1/2" and smaller', '1/4" per ft', '2% (1 in 50)'],
            ['3" to 6"', '1/8" per ft', '1% (1 in 100)'],
            ['8" and larger', '1/16" per ft', '0.5% (1 in 200)'],
          ]}
        />
        <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <Formula>{'Fall = run × grade'}</Formula> and <Formula>{'% grade = (in per ft ÷ 12) × 100'}</Formula>.
          </p>
          <p>
            {
              'In Canada, the National Plumbing Code and provincial codes state grades as ratios such as 1 in 50. Too much grade is a problem too: water outruns the solids and leaves them behind.'
            }
          </p>
        </div>
      </Panel>
    </div>
  )
}
