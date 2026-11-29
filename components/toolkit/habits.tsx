'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Panel } from './primitives'

type Habit = { good: string; bad: string; why: string }
type Category = { id: string; label: string; habits: Habit[] }

const CATEGORIES: Category[] = [
  {
    id: 'safety',
    label: 'Safety',
    habits: [
      {
        good: 'Lock out, tag out, then test for absence of voltage before you touch anything.',
        bad: 'Trusting that the breaker is off because the label says so.',
        why: 'Panel labels are often wrong. A live-dead-live test is the only proof the circuit is de-energized.',
      },
      {
        good: 'Test your meter on a known live source before and after checking a circuit.',
        bad: 'Taking one reading with a meter you have not checked.',
        why: 'A blown meter fuse or dead battery reads 0 V. That looks exactly like a dead circuit.',
      },
      {
        good: 'Use the meter and leads rated for the job (CAT III/IV for panels).',
        bad: 'Using a cheap CAT II meter in a service panel.',
        why: 'Arc flash energy at a service is far higher than at a wall outlet. The rating protects your hands and face.',
      },
      {
        good: 'Remove rings and watches, and wear safety glasses on every job.',
        bad: 'Skipping PPE for "just a quick job".',
        why: 'Most injuries happen on short, routine tasks, when people are not paying attention.',
      },
    ],
  },
  {
    id: 'lab',
    label: 'Lab & Bench',
    habits: [
      {
        good: 'Build the circuit with the supply off, check it against the schematic, then power up.',
        bad: 'Wiring the breadboard with the supply on.',
        why: 'One stray jumper can short the supply or destroy a component before you notice.',
      },
      {
        good: 'Put the ammeter in series and the voltmeter in parallel. Set the range before connecting.',
        bad: 'Putting the meter across a source while it is on the current setting.',
        why: 'In current mode the meter is close to a dead short. Connecting it across a voltage blows the fuse or the meter.',
      },
      {
        good: 'Record readings with units and the meter range as you take them.',
        bad: 'Writing numbers on scrap paper to "clean up later".',
        why: 'Without units, 4.7 could mean mA or A. You will not remember which once the lab is over.',
      },
      {
        good: 'Predict the answer before you measure it.',
        bad: 'Accepting any number the meter shows.',
        why: 'If you have a prediction, a wrong connection shows up right away instead of ending up in your report.',
      },
    ],
  },
  {
    id: 'math',
    label: 'Calculations',
    habits: [
      {
        good: 'Write the formula, substitute values with units, then solve.',
        bad: 'Typing numbers straight into the calculator.',
        why: 'Showing your steps earns part marks and makes errors easy to trace.',
      },
      {
        good: 'Convert everything to base units (or engineering notation) before you calculate.',
        bad: 'Mixing kΩ and mA without converting.',
        why: 'Most "wrong answer" errors on tests come from a decimal that moved three places the wrong way.',
      },
      {
        good: 'Check the calculator is in DEG or RAD to match the question.',
        bad: 'Calculating phase angles in the wrong angle mode.',
        why: 'sin(30) is 0.5 in DEG and −0.988 in RAD. Every AC answer after that is wrong.',
      },
      {
        good: 'Ask "does this answer make sense?" Series R must be larger than any single resistor.',
        bad: 'Boxing the first number you get.',
        why: 'A quick check catches most mistakes in seconds.',
      },
    ],
  },
  {
    id: 'wiring',
    label: 'Wiring & Code',
    habits: [
      {
        good: 'Look up the CEC rule and table for each decision and note the rule number.',
        bad: 'Sizing conductors from memory or "what we always do".',
        why: 'Ampacity changes with temperature, insulation and bundling. The Code is the standard, not habit.',
      },
      {
        good: 'Torque terminals to the manufacturer spec and keep conductors neat.',
        bad: 'Over-stripping wire or leaving loose terminations.',
        why: 'Loose connections heat up and are a leading cause of electrical fires.',
      },
      {
        good: 'Leave enough free conductor in boxes and do a box-fill calculation.',
        bad: 'Cramming splices into an undersized box.',
        why: 'Overfilled boxes trap heat and damage insulation when the device is pushed in.',
      },
      {
        good: 'Keep the correct colour code: black/red hot, white neutral, green/bare bond.',
        bad: 'Using white as a hot without re-identifying it.',
        why: 'The next person will trust the colours. A hot white wire can kill them.',
      },
    ],
  },
  {
    id: 'study',
    label: 'Studying',
    habits: [
      {
        good: 'Do practice problems every week, without looking at the solution first.',
        bad: 'Re-reading notes the night before a test.',
        why: 'Recalling an answer yourself builds memory far better than reading it again.',
      },
      {
        good: 'Ask your professor or lab tech when you are stuck.',
        bad: 'Guessing and hoping it is covered later.',
        why: 'Each topic builds on the one before it. A gap in Ohm\u2019s law grows into a gap in AC circuits.',
      },
      {
        good: 'Keep one organized formula sheet that you add to through the term.',
        bad: 'Searching through scattered notes during homework.',
        why: 'Writing the sheet yourself is studying, and it is ready when exams come.',
      },
      {
        good: 'Check results from this kit against your course notes.',
        bad: 'Copying a tool\u2019s answer without understanding the steps.',
        why: 'Tools are for checking. On exams and job sites, you are the calculator.',
      },
    ],
  },
  {
    id: 'cad',
    label: 'AutoCAD',
    habits: [
      {
        good: 'Use the project manager and the correct drawing template from the start.',
        bad: 'Starting from a blank drawing and copying parts in.',
        why: 'Wire numbers, cross-references and reports only work when drawings belong to a project.',
      },
      {
        good: 'Insert components from the icon menu so they carry tags and catalog data.',
        bad: 'Drawing symbols with plain lines and circles.',
        why: 'Plain geometry is invisible to the BOM, wire-from/to and error reports.',
      },
      {
        good: 'Save often and run Audit / Drawing Audit before you submit.',
        bad: 'Working for hours without saving and handing in without checking.',
        why: 'Crashes happen, and the audit catches duplicate tags and unconnected wires that cost marks.',
      },
    ],
  },
]

export function Habits() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const category = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0]

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Habit categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {CATEGORIES.map((c) => {
          const selected = c.id === active
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`habit-tab-${c.id}`}
              aria-selected={selected}
              aria-controls="habit-panel"
              onClick={() => setActive(c.id)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                selected ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted',
              )}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <div id="habit-panel" role="tabpanel" aria-labelledby={`habit-tab-${category.id}`} className="flex flex-col gap-4">
        <div className="hidden grid-cols-2 gap-4 px-1 md:grid">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Check aria-hidden="true" className="size-4" />
            Good habit
          </span>
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-destructive">
            <X aria-hidden="true" className="size-4" />
            Bad habit
          </span>
        </div>

        {category.habits.map((h) => (
          <article key={h.good} className="overflow-hidden rounded-xl border bg-card">
            <div className="grid md:grid-cols-2">
              <div className="flex gap-3 p-4 md:p-5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">Good habit:</span>
                </span>
                <p className="text-pretty text-sm leading-relaxed text-foreground">{h.good}</p>
              </div>
              <div className="flex gap-3 border-t p-4 md:border-l md:border-t-0 md:p-5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-destructive text-primary-foreground">
                  <X aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">Bad habit:</span>
                </span>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{h.bad}</p>
              </div>
            </div>
            <p className="border-t bg-muted/50 px-4 py-3 text-sm leading-relaxed text-muted-foreground md:px-5">
              <span className="font-semibold text-foreground">Why it matters: </span>
              {h.why}
            </p>
          </article>
        ))}
      </div>

      <Panel title="The one habit that covers them all">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Slow down and verify. Test before you touch, check units before you calculate, and confirm with your professor
          when you are unsure. Being fast only counts if you are also right.
        </p>
      </Panel>
    </div>
  )
}
