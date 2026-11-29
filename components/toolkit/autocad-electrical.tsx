'use client'

import { useRef, useState } from 'react'
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Panel } from './primitives'
import { StepVisual } from './autocad-step-visual'
import { TitleBlockGuide } from './title-block-guide'

type ExampleLine = { kind: 'prompt' | 'input' | 'result'; text: string }
type WorkflowStep = {
  step: string
  detail: string
  command: string
  example: ExampleLine[]
  outcome: string
}

const WORKFLOW: WorkflowStep[] = [
  {
    step: 'Create a project',
    detail: 'Open Project Manager (AEPROJECT) and choose New Project. This creates a .wdp file that holds your drawing list and project settings.',
    command: 'AEPROJECT',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEPROJECT' },
      { kind: 'result', text: 'Project Manager opens. Click the New Project icon.' },
      { kind: 'prompt', text: 'Name:' },
      { kind: 'input', text: 'LAB3_MOTOR_START' },
      { kind: 'prompt', text: 'Location:' },
      { kind: 'input', text: 'Documents\\AcadE\\Projects' },
      { kind: 'result', text: 'Click OK.' },
    ],
    outcome: 'LAB3_MOTOR_START.wdp shows in bold in Project Manager. Bold means it is the active project.',
  },
  {
    step: 'Add a drawing',
    detail: 'Right-click the project and choose New Drawing. Pick the template your professor provides, then fill in the description and sheet number.',
    command: 'AEPROJECT',
    example: [
      { kind: 'result', text: 'Right-click LAB3_MOTOR_START, then choose New Drawing.' },
      { kind: 'prompt', text: 'Name:' },
      { kind: 'input', text: '001_CONTROL' },
      { kind: 'prompt', text: 'Template:' },
      { kind: 'input', text: 'ACAD_ELECTRICAL.dwt (or the course template)' },
      { kind: 'prompt', text: 'Description 1:' },
      { kind: 'input', text: 'Motor start / stop control' },
      { kind: 'prompt', text: 'Sheet:' },
      { kind: 'input', text: '1' },
    ],
    outcome: '001_CONTROL.dwg opens and appears under the project in the drawing list.',
  },
  {
    step: 'Set drawing properties',
    detail: 'Check the ladder reference numbers, wire-number format and component tag format before you start drawing.',
    command: 'AEPROPERTIES',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEPROPERTIES' },
      { kind: 'result', text: 'Open the Drawing Format tab.' },
      { kind: 'prompt', text: 'Ladder references:' },
      { kind: 'input', text: 'Reference numbers, start at 100' },
      { kind: 'result', text: 'Open the Components tab.' },
      { kind: 'prompt', text: 'Tag format:' },
      { kind: 'input', text: '%F%N' },
    ],
    outcome: 'A coil on rung 102 is tagged CR102. The tag tells you which rung it sits on.',
  },
  {
    step: 'Insert a ladder',
    detail: 'Set the rung spacing, the number of rungs and the starting reference number. Rails act as L1 and L2 for the control circuit.',
    command: 'AELADDER',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AELADDER' },
      { kind: 'prompt', text: 'Width:' },
      { kind: 'input', text: '6.000' },
      { kind: 'prompt', text: 'Spacing:' },
      { kind: 'input', text: '0.500' },
      { kind: 'prompt', text: '1st Reference:' },
      { kind: 'input', text: '100' },
      { kind: 'prompt', text: 'Rungs:' },
      { kind: 'input', text: '10' },
      { kind: 'result', text: 'Choose 1 Phase, click OK, then pick the start point.' },
    ],
    outcome: 'A ladder with rungs 100 to 109 between the L1 and L2 rails.',
  },
  {
    step: 'Place components',
    detail: 'Use the Icon Menu to insert push buttons, relays, coils, contacts and motors. Components break wires automatically and get tagged.',
    command: 'AECOMPONENT',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AECOMPONENT' },
      { kind: 'result', text: 'Icon Menu opens. Choose Push Buttons, then NC Push Button.' },
      { kind: 'prompt', text: 'Insertion point:' },
      { kind: 'input', text: 'Click on rung 101, near L1' },
      { kind: 'prompt', text: 'Description 1:' },
      { kind: 'input', text: 'STOP' },
      { kind: 'result', text: 'Repeat: NO push button "START", then Motor Starter coil M.' },
    ],
    outcome: 'Rung 101 reads L1, then PB101 (STOP), PB102 (START), M101 coil, then L2. The wire breaks around each symbol.',
  },
  {
    step: 'Draw wires',
    detail: 'Draw wires between component connection points. Use Multiple Bus when you need several parallel wires, for example three-phase power.',
    command: 'AEWIRE',
    example: [
      { kind: 'prompt', text: 'Toggle:' },
      { kind: 'input', text: 'F8 (Ortho ON)' },
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEWIRE' },
      { kind: 'prompt', text: 'Start wire at:' },
      { kind: 'input', text: 'Click the right side of the START button' },
      { kind: 'prompt', text: 'To point:' },
      { kind: 'input', text: 'Drop down to rung 102, click the M seal-in contact' },
      { kind: 'result', text: 'Press Enter to finish.' },
    ],
    outcome: 'A seal-in branch around the START button. Each end shows a small X where it connects.',
  },
  {
    step: 'Number the wires',
    detail: 'Run Wire Numbers on the drawing or the whole project so every conductor gets a unique number.',
    command: 'AEWIRENO',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEWIRENO' },
      { kind: 'prompt', text: 'Wire Tagging:' },
      { kind: 'input', text: 'Tag new / un-numbered only' },
      { kind: 'result', text: 'Click Drawing-wide.' },
    ],
    outcome: 'Wires are numbered by rung, for example 101, 101A, 102. Re-run the command after adding wires.',
  },
  {
    step: 'Audit and report',
    detail: 'Run Electrical Audit to catch unconnected wires and duplicate tags. Then generate a Bill of Materials or wire-list report.',
    command: 'AEAUDIT',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEAUDIT' },
      { kind: 'result', text: 'Choose Active drawing. Dangling wire found on rung 103.' },
      { kind: 'result', text: 'Fix the wire, then run AEAUDIT again until it finds 0 errors.' },
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEREPORT' },
      { kind: 'prompt', text: 'Report:' },
      { kind: 'input', text: 'Bill of Materials, Project' },
    ],
    outcome: 'A clean audit and a BOM listing PB101, PB102 and M101 with their catalog numbers.',
  },
]

type Shortcut = { keys: string; action: string; group: Group }
type Group = 'AutoCAD Electrical' | 'Drafting' | 'Modify' | 'View & Display' | 'Function Keys' | 'Keyboard'

const SHORTCUTS: Shortcut[] = [
  { keys: 'AEPROJECT', action: 'Open or close Project Manager', group: 'AutoCAD Electrical' },
  { keys: 'AELADDER', action: 'Insert a ladder', group: 'AutoCAD Electrical' },
  { keys: 'AECOMPONENT', action: 'Insert a component from the Icon Menu', group: 'AutoCAD Electrical' },
  { keys: 'AEWIRE', action: 'Insert a wire', group: 'AutoCAD Electrical' },
  { keys: 'AEMULTIBUS', action: 'Insert multiple parallel wires (bus)', group: 'AutoCAD Electrical' },
  { keys: 'AEWIRENO', action: 'Insert wire numbers', group: 'AutoCAD Electrical' },
  { keys: 'AETRIM', action: 'Trim a wire', group: 'AutoCAD Electrical' },
  { keys: 'AEEDITCOMPONENT', action: 'Edit a component (tag, catalog, description)', group: 'AutoCAD Electrical' },
  { keys: 'AESCOOT', action: 'Slide a component along its wire and keep it connected', group: 'AutoCAD Electrical' },
  { keys: 'AECOPYCOMP', action: 'Copy a component with a new tag', group: 'AutoCAD Electrical' },
  { keys: 'AEERASECOMP', action: 'Delete a component and heal the wire', group: 'AutoCAD Electrical' },
  { keys: 'AESOURCE', action: 'Insert a source signal arrow (goes to another sheet)', group: 'AutoCAD Electrical' },
  { keys: 'AEDESTINATION', action: 'Insert a destination signal arrow', group: 'AutoCAD Electrical' },
  { keys: 'AEPLC', action: 'Insert a parametric PLC I/O module', group: 'AutoCAD Electrical' },
  { keys: 'AEPROPERTIES', action: 'Drawing properties (ladder, tag and wire formats)', group: 'AutoCAD Electrical' },
  { keys: 'AEAUDIT', action: 'Electrical audit, finds wiring and tag errors', group: 'AutoCAD Electrical' },
  { keys: 'AEREPORT', action: 'Schematic reports (BOM, wire list, terminals)', group: 'AutoCAD Electrical' },
  { keys: 'AEUPDATETB', action: 'Update title blocks across the project', group: 'AutoCAD Electrical' },

  { keys: 'L', action: 'Line', group: 'Drafting' },
  { keys: 'PL', action: 'Polyline', group: 'Drafting' },
  { keys: 'C', action: 'Circle', group: 'Drafting' },
  { keys: 'REC', action: 'Rectangle', group: 'Drafting' },
  { keys: 'DT', action: 'Single-line text', group: 'Drafting' },
  { keys: 'MT', action: 'Multiline text', group: 'Drafting' },
  { keys: 'DIM', action: 'Smart dimension', group: 'Drafting' },
  { keys: 'H', action: 'Hatch', group: 'Drafting' },

  { keys: 'M', action: 'Move (use AESCOOT for components on wires)', group: 'Modify' },
  { keys: 'CO', action: 'Copy', group: 'Modify' },
  { keys: 'E', action: 'Erase', group: 'Modify' },
  { keys: 'TR', action: 'Trim', group: 'Modify' },
  { keys: 'EX', action: 'Extend', group: 'Modify' },
  { keys: 'O', action: 'Offset', group: 'Modify' },
  { keys: 'RO', action: 'Rotate', group: 'Modify' },
  { keys: 'MI', action: 'Mirror', group: 'Modify' },
  { keys: 'S', action: 'Stretch', group: 'Modify' },
  { keys: 'AR', action: 'Array', group: 'Modify' },
  { keys: 'MA', action: 'Match properties', group: 'Modify' },
  { keys: 'LA', action: 'Layer properties manager', group: 'Modify' },

  { keys: 'Z → E', action: 'Zoom extents to fit the whole drawing', group: 'View & Display' },
  { keys: 'Z → W', action: 'Zoom window', group: 'View & Display' },
  { keys: 'P', action: 'Pan (or hold the mouse wheel)', group: 'View & Display' },
  { keys: 'Double-click wheel', action: 'Zoom extents', group: 'View & Display' },
  { keys: 'RE', action: 'Regenerate the display', group: 'View & Display' },

  { keys: 'F2', action: 'Expand the command history', group: 'Function Keys' },
  { keys: 'F3', action: 'Object snap (OSNAP) on or off', group: 'Function Keys' },
  { keys: 'F7', action: 'Grid display on or off', group: 'Function Keys' },
  { keys: 'F8', action: 'Ortho mode on or off for straight wires', group: 'Function Keys' },
  { keys: 'F9', action: 'Snap mode on or off', group: 'Function Keys' },
  { keys: 'F10', action: 'Polar tracking on or off', group: 'Function Keys' },
  { keys: 'F12', action: 'Dynamic input on or off', group: 'Function Keys' },

  { keys: 'Esc', action: 'Cancel the current command', group: 'Keyboard' },
  { keys: 'Enter / Space', action: 'Finish a command, or repeat the last one', group: 'Keyboard' },
  { keys: 'Ctrl + Z', action: 'Undo', group: 'Keyboard' },
  { keys: 'Ctrl + Y', action: 'Redo', group: 'Keyboard' },
  { keys: 'Ctrl + S', action: 'Save', group: 'Keyboard' },
  { keys: 'Ctrl + 1', action: 'Properties palette', group: 'Keyboard' },
  { keys: 'Ctrl + 9', action: 'Show or hide the command line', group: 'Keyboard' },
  { keys: 'Ctrl + Tab', action: 'Switch between open drawings', group: 'Keyboard' },
  { keys: 'Shift + Right-click', action: 'Object snap override menu', group: 'Keyboard' },
]

const GROUPS: Group[] = ['AutoCAD Electrical', 'Drafting', 'Modify', 'View & Display', 'Function Keys', 'Keyboard']

const TIPS = [
  'Do not EXPLODE AutoCAD Electrical components. They lose their tags and attributes and stop showing in reports.',
  'Use AESCOOT or AEERASECOMP instead of plain Move or Erase on schematic components, so wires stay connected.',
  'Keep F8 (Ortho) on when drawing ladder wires so they stay perfectly horizontal or vertical.',
  'Run AEAUDIT before you submit. It finds wires that look connected but are not.',
  'Save often with Ctrl + S. Keep project drawings in the project folder so Project Manager can find them.',
]

function QuickStartTabs() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = WORKFLOW[active]
  const last = WORKFLOW.length - 1

  const select = (index: number, focus = false) => {
    setActive(index)
    if (focus) tabRefs.current[index]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const keyMap: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }
    if (e.key in keyMap) {
      e.preventDefault()
      select(keyMap[e.key], true)
    }
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <div
        role="tablist"
        aria-label="Quick start steps"
        aria-orientation="vertical"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:w-60 lg:shrink-0 lg:flex-col"
      >
        {WORKFLOW.map((w, i) => {
          const selected = i === active
          return (
            <button
              key={w.step}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`qs-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="qs-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={onKeyDown}
              className={cn(
                'flex min-w-0 items-center gap-2 rounded-lg border p-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:text-sm',
                selected ? 'border-primary bg-primary/10 text-foreground' : 'bg-muted/30 text-muted-foreground hover:bg-muted',
              )}
            >
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold',
                  selected ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground',
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 leading-tight text-pretty">{w.step}</span>
            </button>
          )
        })}
      </div>

      <div
        id="qs-panel"
        role="tabpanel"
        aria-labelledby={`qs-tab-${active}`}
        tabIndex={0}
        className="flex min-w-0 flex-1 flex-col gap-4 rounded-lg border bg-muted/20 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-base font-semibold">
              Step {active + 1}: {current.step}
            </h3>
            <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              {current.command}
            </kbd>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{current.detail}</p>
        </div>

        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          <figure className="flex min-w-0 flex-col gap-2">
            <figcaption className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Visual example
            </figcaption>
            <StepVisual index={active} />
          </figure>

          <figure className="flex min-w-0 flex-col gap-2">
            <figcaption className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Command line
            </figcaption>
            <div className="flex flex-1 flex-col gap-1 rounded-md border bg-background p-3 font-mono text-xs leading-relaxed sm:text-sm">
              {current.example.map((line, i) => (
                <ExampleRow key={i} line={line} />
              ))}
            </div>
          </figure>
        </div>

        <div className="flex gap-2 rounded-md border border-primary/30 bg-primary/5 p-3 text-sm leading-relaxed">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            <span className="font-semibold">Result: </span>
            {current.outcome}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => select(active - 1)}
            disabled={active === 0}
            className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            Previous
          </button>
          <span className="font-mono text-xs text-muted-foreground">
            {active + 1} / {WORKFLOW.length}
          </span>
          <button
            type="button"
            onClick={() => select(active + 1)}
            disabled={active === last}
            className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
          >
            Next
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

function ExampleRow({ line }: { line: ExampleLine }) {
  if (line.kind === 'prompt') {
    return <span className="text-muted-foreground">{line.text}</span>
  }
  if (line.kind === 'input') {
    return (
      <span className="break-words pl-4 font-semibold text-primary">
        <span aria-hidden="true">{'> '}</span>
        {line.text}
      </span>
    )
  }
  return <span className="break-words font-sans text-foreground/80 italic">{line.text}</span>
}

export function AutocadElectrical() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<Group | 'All'>('All')
  const q = query.trim().toLowerCase()

  const visible = SHORTCUTS.filter(
    (s) =>
      (group === 'All' || s.group === group) &&
      (!q || s.keys.toLowerCase().includes(q) || s.action.toLowerCase().includes(q)),
  )

  return (
    <div className="flex flex-col gap-6">
      <Panel
        title="Quick start: your first schematic"
        description="The basic order of work for a control schematic in AutoCAD Electrical 2027. Type a command at the command line and press Enter."
      >
        <QuickStartTabs />
      </Panel>

      <Panel
        title="How to create a title block"
        description="Build a reusable title block with attributes, then let AutoCAD Electrical 2027 fill it in from your project and drawing properties."
      >
        <TitleBlockGuide />
      </Panel>

      <Panel title="Important quick keys and commands" description="Search by key or by what you want to do, for example “wire” or “zoom”.">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <label htmlFor="acad-search" className="sr-only">
              Search shortcuts
            </label>
            <input
              id="acad-search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands…"
              className="w-full min-w-0 bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground/60"
            />
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {(['All', ...GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  group === g ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
                )}
              >
                {g}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              No matching commands.
            </p>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {visible.map((s) => (
                <li key={s.keys + s.group} className="flex items-center gap-3 rounded-lg border p-3">
                  <kbd className="shrink-0 rounded-md border border-b-2 bg-muted px-2 py-1 font-mono text-xs font-semibold">
                    {s.keys}
                  </kbd>
                  <span className="min-w-0 text-sm leading-snug text-pretty">{s.action}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Panel>

      <Panel title="Habits that save marks">
        <ul className="flex flex-col gap-3">
          {TIPS.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-relaxed">
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
