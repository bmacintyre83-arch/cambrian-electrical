import { CheckCircle2, FileText, FolderOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

type LadderStage = 'properties' | 'ladder' | 'components' | 'wires' | 'numbers'

function AppWindow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-md border bg-background">
      <div className="flex items-center gap-2 border-b bg-muted/60 px-3 py-1.5">
        <span aria-hidden="true" className="flex gap-1">
          <span className="size-2 rounded-full bg-muted-foreground/40" />
          <span className="size-2 rounded-full bg-muted-foreground/40" />
          <span className="size-2 rounded-full bg-muted-foreground/40" />
        </span>
        <span className="truncate font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  )
}

function ProjectTree({ withDrawing }: { withDrawing: boolean }) {
  return (
    <AppWindow title="PROJECT MANAGER">
      <ul className="flex flex-col gap-1.5 font-mono text-xs sm:text-sm">
        <li className="text-muted-foreground">Projects</li>
        <li
          className={cn(
            'flex items-center gap-2 rounded px-2 py-1 font-bold',
            withDrawing ? 'text-foreground' : 'bg-primary/10 text-primary ring-1 ring-primary/40',
          )}
        >
          <FolderOpen aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">LAB3_MOTOR_START</span>
        </li>
        {withDrawing ? (
          <li className="ml-6 flex items-center gap-2 rounded bg-primary/10 px-2 py-1 text-primary ring-1 ring-primary/40">
            <FileText aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">001_CONTROL.dwg</span>
          </li>
        ) : (
          <li className="ml-6 px-2 py-1 italic text-muted-foreground">(no drawings yet)</li>
        )}
      </ul>
    </AppWindow>
  )
}

const L1 = 48
const L2 = 330
const rungY = (i: number) => 34 + i * 38

function Ladder({ stage }: { stage: LadderStage }) {
  const rungs = stage === 'properties' ? 3 : 5
  const showComponents = stage === 'components' || stage === 'wires' || stage === 'numbers'
  const showSeal = stage === 'wires' || stage === 'numbers'
  const showNumbers = stage === 'numbers'
  const y1 = rungY(1)
  const y2 = rungY(2)
  const bottom = rungY(rungs - 1) + 14

  const tone = (isNew: boolean) => (isNew ? 'stroke-primary' : 'stroke-muted-foreground')
  const textTone = (isNew: boolean) => (isNew ? 'fill-primary' : 'fill-muted-foreground')
  const railNew = stage === 'ladder'
  const compNew = stage === 'components'
  const sealNew = stage === 'wires'

  return (
    <AppWindow title="001_CONTROL.dwg">
      <svg
        viewBox={`0 0 360 ${bottom + 12}`}
        role="img"
        aria-label={LADDER_LABELS[stage]}
        className="h-auto w-full font-mono"
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
      >
        <text x={L1} y={14} textAnchor="middle" fontSize={11} className={textTone(railNew)}>
          L1
        </text>
        <text x={L2} y={14} textAnchor="middle" fontSize={11} className={textTone(railNew)}>
          L2
        </text>
        <line x1={L1} y1={20} x2={L1} y2={bottom} className={tone(railNew)} strokeWidth={2} />
        <line x1={L2} y1={20} x2={L2} y2={bottom} className={tone(railNew)} strokeWidth={2} />

        {Array.from({ length: rungs }, (_, i) => (
          <text key={i} x={L1 - 10} y={rungY(i) + 4} textAnchor="end" fontSize={10} className={textTone(railNew)}>
            {100 + i}
          </text>
        ))}

        {stage === 'properties' && (
          <g>
            <line x1={L1} y1={y2} x2={265} y2={y2} className="stroke-muted-foreground" strokeDasharray="3 4" />
            <circle cx={280} cy={y2} r={13} className="stroke-primary" />
            <text x={280} y={y2 + 4} textAnchor="middle" fontSize={10} className="fill-primary">
              CR
            </text>
            <line x1={293} y1={y2} x2={L2} y2={y2} className="stroke-muted-foreground" strokeDasharray="3 4" />
            <text x={280} y={y2 - 20} textAnchor="middle" fontSize={11} fontWeight={700} className="fill-primary">
              CR102
            </text>
            <text x={170} y={y1 + 4} textAnchor="middle" fontSize={10} className="fill-muted-foreground">
              {'%F%N → CR + rung 102'}
            </text>
          </g>
        )}

        {stage === 'ladder' &&
          Array.from({ length: rungs }, (_, i) => (
            <line
              key={i}
              x1={L1}
              y1={rungY(i)}
              x2={L2}
              y2={rungY(i)}
              className="stroke-primary/50"
              strokeDasharray="3 4"
            />
          ))}

        {showComponents && (
          <g>
            <line x1={L1} y1={y1} x2={82} y2={y1} className={tone(compNew)} />
            {/* STOP: normally closed push button */}
            <circle cx={86} cy={y1} r={3} className={tone(compNew)} />
            <circle cx={112} cy={y1} r={3} className={tone(compNew)} />
            <line x1={82} y1={y1 + 5} x2={116} y2={y1 + 5} className={tone(compNew)} />
            <line x1={99} y1={y1 + 5} x2={99} y2={y1 - 10} className={tone(compNew)} />
            <line x1={93} y1={y1 - 10} x2={105} y2={y1 - 10} className={tone(compNew)} />
            <text x={99} y={y1 - 15} textAnchor="middle" fontSize={10} className={textTone(compNew)}>
              PB101 STOP
            </text>

            <line x1={115} y1={y1} x2={152} y2={y1} className={tone(compNew)} />
            {/* START: normally open push button */}
            <circle cx={156} cy={y1} r={3} className={tone(compNew)} />
            <circle cx={182} cy={y1} r={3} className={tone(compNew)} />
            <line x1={152} y1={y1 - 7} x2={186} y2={y1 - 7} className={tone(compNew)} />
            <line x1={169} y1={y1 - 7} x2={169} y2={y1 - 14} className={tone(compNew)} />
            <line x1={163} y1={y1 - 14} x2={175} y2={y1 - 14} className={tone(compNew)} />
            <text x={169} y={y1 - 19} textAnchor="middle" fontSize={10} className={textTone(compNew)}>
              PB102 START
            </text>

            <line x1={185} y1={y1} x2={267} y2={y1} className={tone(compNew)} />
            <circle cx={280} cy={y1} r={13} className={tone(compNew)} />
            <text x={280} y={y1 + 4} textAnchor="middle" fontSize={11} className={textTone(compNew)}>
              M
            </text>
            <text x={280} y={y1 - 18} textAnchor="middle" fontSize={10} className={textTone(compNew)}>
              M101
            </text>
            <line x1={293} y1={y1} x2={L2} y2={y1} className={tone(compNew)} />
          </g>
        )}

        {showSeal && (
          <g>
            <polyline
              points={`140,${y1} 140,${y2} 160,${y2}`}
              className={tone(sealNew)}
            />
            <line x1={160} y1={y2 - 9} x2={160} y2={y2 + 9} className={tone(sealNew)} />
            <line x1={176} y1={y2 - 9} x2={176} y2={y2 + 9} className={tone(sealNew)} />
            <polyline points={`176,${y2} 198,${y2} 198,${y1}`} className={tone(sealNew)} />
            <text x={168} y={y2 + 24} textAnchor="middle" fontSize={10} className={textTone(sealNew)}>
              M seal-in
            </text>
            {[140, 198].map((x) => (
              <g key={x} className={tone(sealNew)}>
                <line x1={x - 4} y1={y1 - 4} x2={x + 4} y2={y1 + 4} />
                <line x1={x - 4} y1={y1 + 4} x2={x + 4} y2={y1 - 4} />
              </g>
            ))}
          </g>
        )}

        {showNumbers && (
          <g fontSize={10} fontWeight={700} className="fill-primary">
            <text x={130} y={y1 - 5} textAnchor="middle">
              101
            </text>
            <text x={232} y={y1 - 5} textAnchor="middle">
              101A
            </text>
            <text x={65} y={y1 - 5} textAnchor="middle">
              1
            </text>
            <text x={312} y={y1 - 5} textAnchor="middle">
              2
            </text>
          </g>
        )}
      </svg>
    </AppWindow>
  )
}

const LADDER_LABELS: Record<LadderStage, string> = {
  properties: 'Ladder with rungs 100 to 102. A coil on rung 102 is automatically tagged CR102.',
  ladder: 'Empty ladder between the L1 and L2 rails with rung reference numbers 100 to 104.',
  components: 'Rung 101: L1, STOP normally closed push button PB101, START normally open push button PB102, motor starter coil M101, L2.',
  wires: 'Seal-in branch: an M contact on rung 102 wired in parallel around the START button, with X marks at each connection.',
  numbers: 'Wire numbers added: 1 at L1, 101 between STOP and START, 101A between START and the coil, 2 at L2.',
}

function AuditReport() {
  const rows = [
    ['PB101', 'NC push button, STOP', '1'],
    ['PB102', 'NO push button, START', '1'],
    ['M101', 'Motor starter coil', '1'],
  ]
  return (
    <AppWindow title="ELECTRICAL AUDIT / BILL OF MATERIALS">
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-primary">
          <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
          Audit complete: 0 errors
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-64 font-mono text-xs">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th scope="col" className="py-1 pr-3 font-medium">
                  Tag
                </th>
                <th scope="col" className="py-1 pr-3 font-medium">
                  Description
                </th>
                <th scope="col" className="py-1 text-right font-medium">
                  Qty
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([tag, desc, qty]) => (
                <tr key={tag} className="border-b last:border-0">
                  <td className="py-1 pr-3 font-semibold text-foreground">{tag}</td>
                  <td className="py-1 pr-3 text-muted-foreground">{desc}</td>
                  <td className="py-1 text-right text-foreground">{qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppWindow>
  )
}

export function StepVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <ProjectTree withDrawing={false} />
    case 1:
      return <ProjectTree withDrawing />
    case 2:
      return <Ladder stage="properties" />
    case 3:
      return <Ladder stage="ladder" />
    case 4:
      return <Ladder stage="components" />
    case 5:
      return <Ladder stage="wires" />
    case 6:
      return <Ladder stage="numbers" />
    default:
      return <AuditReport />
  }
}
