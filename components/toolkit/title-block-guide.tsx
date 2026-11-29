'use client'

import { useRef, useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Line = { kind: 'prompt' | 'input' | 'result'; text: string }
type Focus = 'sheet' | 'grid' | 'labels' | 'attributes' | 'block' | 'mapping' | 'filled'
type TitleStep = { step: string; detail: string; command: string; example: Line[]; outcome: string; focus: Focus }

const STEPS: TitleStep[] = [
  {
    step: 'Set up the sheet',
    focus: 'sheet',
    detail:
      'Start a new drawing and draw the sheet edge and a border. This example uses an ANSI B (11 × 17 in) sheet with a 0.5 in border. Use the sheet size your professor asks for.',
    command: 'RECTANG / OFFSET',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'RECTANG' },
      { kind: 'prompt', text: 'First corner:' },
      { kind: 'input', text: '0,0' },
      { kind: 'prompt', text: 'Other corner:' },
      { kind: 'input', text: '17,11' },
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'OFFSET' },
      { kind: 'prompt', text: 'Offset distance:' },
      { kind: 'input', text: '0.5' },
      { kind: 'result', text: 'Pick the rectangle, then click inside it.' },
    ],
    outcome: 'You have the sheet edge with a border 0.5 in inside it.',
  },
  {
    step: 'Draw the title block grid',
    focus: 'grid',
    detail:
      'Draw the title block box in the bottom-right corner, inside the border. Split it into rows and columns with LINE, or OFFSET the edges and TRIM.',
    command: 'RECTANG / LINE / TRIM',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'RECTANG' },
      { kind: 'prompt', text: 'First corner:' },
      { kind: 'input', text: '10.5,0.5' },
      { kind: 'prompt', text: 'Other corner:' },
      { kind: 'input', text: '16.5,2.5' },
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'LINE' },
      { kind: 'result', text: 'Add row and column lines. Turn on OSNAP (F3) so lines snap to endpoints and midpoints.' },
    ],
    outcome: 'An empty 6 × 2 in grid sits in the bottom-right corner.',
  },
  {
    step: 'Add fixed labels',
    focus: 'labels',
    detail:
      'Add the text that is the same on every sheet: school name, and small labels such as TITLE, DWG NO, SHEET, DATE, DRAWN BY and REV. Keep labels small (about 0.08 in).',
    command: 'TEXT / MTEXT',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'TEXT' },
      { kind: 'prompt', text: 'Start point:' },
      { kind: 'result', text: 'Click the top-left corner of a cell.' },
      { kind: 'prompt', text: 'Height:' },
      { kind: 'input', text: '0.08' },
      { kind: 'prompt', text: 'Text:' },
      { kind: 'input', text: 'DRAWN BY' },
    ],
    outcome: 'Every cell has a label. The school name is in the top row.',
  },
  {
    step: 'Add attributes for changing info',
    focus: 'attributes',
    detail:
      'Anything that changes from sheet to sheet must be an attribute, not plain text. An attribute has a Tag (its ID name), a Prompt (the question you are asked) and a Default value.',
    command: 'ATTDEF',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'ATTDEF' },
      { kind: 'prompt', text: 'Tag:' },
      { kind: 'input', text: 'DWGTITLE' },
      { kind: 'prompt', text: 'Prompt:' },
      { kind: 'input', text: 'Drawing title' },
      { kind: 'prompt', text: 'Default:' },
      { kind: 'input', text: '(leave blank)' },
      { kind: 'result', text: 'Set height to 0.12, click OK and place it in the TITLE cell.' },
      { kind: 'result', text: 'Repeat for DWGNO, SHEET, DATE, DRAWNBY and REV.' },
    ],
    outcome: 'Each value cell shows its tag name, for example DWGTITLE. That is normal until the block is inserted.',
  },
  {
    step: 'Save it as a block',
    focus: 'block',
    detail:
      'Turn the border, grid, labels and attributes into one block saved as its own file. Use 0,0 as the base point so it always lines up when inserted.',
    command: 'WBLOCK',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'WBLOCK' },
      { kind: 'prompt', text: 'Source:' },
      { kind: 'input', text: 'Objects' },
      { kind: 'prompt', text: 'Base point:' },
      { kind: 'input', text: '0,0' },
      { kind: 'result', text: 'Select all objects.' },
      { kind: 'prompt', text: 'File name:' },
      { kind: 'input', text: 'CAMBRIAN_TB_B.dwg' },
    ],
    outcome: 'CAMBRIAN_TB_B.dwg is saved and can be inserted into any drawing.',
  },
  {
    step: 'Map it in AutoCAD Electrical',
    focus: 'mapping',
    detail:
      'Insert the block into your template, then tell AutoCAD Electrical which project or drawing value goes into each attribute. Open Project tab > Title Block Update drop-down > Title Block Setup.',
    command: 'INSERT / Title Block Setup',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'INSERT' },
      { kind: 'result', text: 'Pick CAMBRIAN_TB_B.dwg, insertion point 0,0, scale 1.' },
      { kind: 'result', text: 'Title Block Setup: choose "Embed mapping in title block drawing".' },
      { kind: 'prompt', text: 'DWGTITLE =' },
      { kind: 'input', text: 'Drawing Description 1' },
      { kind: 'prompt', text: 'SHEET =' },
      { kind: 'input', text: 'Sheet' },
      { kind: 'prompt', text: 'DRAWNBY =' },
      { kind: 'input', text: 'Project description line (your name)' },
    ],
    outcome: 'A hidden WD_TB attribute is added to the block. It stores the mapping.',
  },
  {
    step: 'Update and save as a template',
    focus: 'filled',
    detail:
      'Run Title Block Update so the values from Project Properties and Drawing Properties fill in. Then save the file as a .dwt template so every new drawing starts with it.',
    command: 'AEUPDATETITLEBLOCK / SAVEAS',
    example: [
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'AEUPDATETITLEBLOCK' },
      { kind: 'result', text: 'Tick the lines to update, then click "OK Project-wide".' },
      { kind: 'prompt', text: 'Command:' },
      { kind: 'input', text: 'SAVEAS' },
      { kind: 'prompt', text: 'File type:' },
      { kind: 'input', text: 'AutoCAD Drawing Template (*.dwt)' },
    ],
    outcome: 'The title block fills in on every drawing in the project. Change a property once and update again.',
  },
]

const FOCUS_ORDER: Focus[] = ['sheet', 'grid', 'labels', 'attributes', 'block', 'mapping', 'filled']

const CELLS = [
  { label: 'TITLE', tag: 'DWGTITLE', value: 'MOTOR START / STOP', span: 'col-span-4' },
  { label: 'DWG NO', tag: 'DWGNO', value: '001', span: 'col-span-2' },
  { label: 'DRAWN BY', tag: 'DRAWNBY', value: 'B. MACINTYRE', span: 'col-span-2' },
  { label: 'DATE', tag: 'DATE', value: '2026-10-31', span: 'col-span-2' },
  { label: 'SHEET', tag: 'SHEET', value: '1 OF 3', span: 'col-span-1' },
  { label: 'REV', tag: 'REV', value: 'A', span: 'col-span-1' },
]

function TitleBlockVisual({ focus }: { focus: Focus }) {
  const reached = (f: Focus) => FOCUS_ORDER.indexOf(focus) >= FOCUS_ORDER.indexOf(f)
  const hot = (f: Focus | Focus[]) => (Array.isArray(f) ? f.includes(focus) : f === focus)

  return (
    <figure className="flex flex-col gap-2">
      <div
        className={cn(
          'relative aspect-[17/11] w-full rounded-sm border-2 bg-background p-[3%] transition-colors',
          hot('sheet') ? 'border-primary' : 'border-foreground/40',
        )}
      >
        <div
          className={cn(
            'relative h-full w-full border transition-colors',
            hot('sheet') ? 'border-primary' : 'border-foreground/60',
            hot('block') && 'outline-2 outline-offset-4 outline-dashed outline-accent',
          )}
        >
          {reached('grid') && (
            <div
              className={cn(
                'absolute right-0 bottom-0 grid w-[58%] grid-cols-6 border-t border-l text-[clamp(6px,1.4vw,10px)] leading-tight transition-colors',
                hot('grid') ? 'border-primary' : 'border-foreground/60',
              )}
            >
              <div
                className={cn(
                  'col-span-6 flex items-center justify-center border-r border-b px-1 py-[3%] font-semibold tracking-wide',
                  hot('grid') ? 'border-primary' : 'border-foreground/60',
                  hot('labels') && 'bg-primary/10 text-primary',
                )}
              >
                {reached('labels') ? 'CAMBRIAN COLLEGE – EET' : '\u00a0'}
              </div>
              {CELLS.map((c) => (
                <div
                  key={c.tag}
                  className={cn(
                    'flex min-w-0 flex-col gap-0.5 border-r border-b px-1 py-[3%]',
                    c.span,
                    hot('grid') ? 'border-primary' : 'border-foreground/60',
                  )}
                >
                  <span
                    className={cn(
                      'truncate text-[0.75em] text-muted-foreground',
                      hot('labels') && 'rounded-sm bg-primary/10 text-primary',
                    )}
                  >
                    {reached('labels') ? c.label : '\u00a0'}
                  </span>
                  <span
                    className={cn(
                      'truncate font-mono font-semibold',
                      hot(['attributes', 'mapping']) && 'rounded-sm bg-accent/15 text-accent',
                      hot('filled') && 'text-primary',
                    )}
                  >
                    {reached('filled') ? c.value : reached('attributes') ? c.tag : '\u00a0'}
                  </span>
                </div>
              ))}
            </div>
          )}
          {hot('mapping') && (
            <span className="absolute top-2 left-2 rounded-sm bg-accent/15 px-1.5 py-0.5 font-mono text-[clamp(7px,1.4vw,11px)] text-accent">
              WD_TB (hidden) = mapping
            </span>
          )}
        </div>
      </div>
      <figcaption className="text-xs text-muted-foreground">
        Simplified view of the sheet. The highlighted part is what this step adds.
      </figcaption>
    </figure>
  )
}

export function TitleBlockGuide() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = STEPS[active]

  const go = (i: number) => {
    const next = (i + STEPS.length) % STEPS.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      go(active + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      go(active - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      go(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      go(STEPS.length - 1)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label="Title block steps"
        onKeyDown={onKeyDown}
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        {STEPS.map((s, i) => (
          <button
            key={s.step}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            id={`tb-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls="tb-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors',
              active === i ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
            )}
          >
            <span
              className={cn(
                'flex size-5 items-center justify-center rounded-full font-mono text-[11px]',
                active === i ? 'bg-primary-foreground/20' : 'bg-muted',
              )}
            >
              {i + 1}
            </span>
            {s.step}
          </button>
        ))}
      </div>

      <div id="tb-panel" role="tabpanel" aria-labelledby={`tb-tab-${active}`} className="grid gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-semibold text-balance">
              Step {active + 1}: {current.step}
            </h4>
            <code className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-semibold">{current.command}</code>
          </div>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{current.detail}</p>

          <div className="rounded-lg border bg-muted/40">
            <div className="border-b px-3 py-1.5 text-xs font-medium text-muted-foreground">Example</div>
            <pre className="flex flex-col gap-1 overflow-x-auto p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">
              {current.example.map((line, i) =>
                line.kind === 'prompt' ? (
                  <span key={i} className="text-muted-foreground">
                    {line.text}
                  </span>
                ) : line.kind === 'input' ? (
                  <span key={i} className="break-words pl-4 font-semibold text-primary">
                    <span aria-hidden="true">{'> '}</span>
                    {line.text}
                  </span>
                ) : (
                  <span key={i} className="break-words font-sans text-foreground/80 italic">
                    {line.text}
                  </span>
                ),
              )}
            </pre>
          </div>

          <p className="flex gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm leading-relaxed">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              <span className="font-semibold">Result: </span>
              {current.outcome}
            </span>
          </p>
        </div>

        <div className="min-w-0">
          <TitleBlockVisual focus={current.focus} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted disabled:opacity-40"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          Previous
        </button>
        <span className="text-xs text-muted-foreground">
          {active + 1} of {STEPS.length}
        </span>
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === STEPS.length - 1}
          className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted disabled:opacity-40"
        >
          Next
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
