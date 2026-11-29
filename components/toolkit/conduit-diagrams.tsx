import type { ReactNode } from 'react'

const DEG = Math.PI / 180

function Diagram({ label, children, viewBox = '0 0 320 160' }: { label: string; children: ReactNode; viewBox?: string }) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className="h-auto w-full"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

function Pipe({ d }: { d: string }) {
  return (
    <g>
      <path d={d} className="stroke-primary" strokeWidth={9} />
      <path d={d} className="stroke-card" strokeWidth={3.5} />
    </g>
  )
}

function Floor({ y, x1 = 8, x2 = 312 }: { y: number; x1?: number; x2?: number }) {
  const hatches = []
  for (let x = x1 + 6; x < x2; x += 12) hatches.push(<line key={x} x1={x} y1={y} x2={x - 6} y2={y + 6} />)
  return (
    <g className="stroke-muted-foreground/50" strokeWidth={1}>
      <line x1={x1} y1={y} x2={x2} y2={y} strokeWidth={1.5} />
      {hatches}
    </g>
  )
}

function Text({ x, y, children, anchor = 'middle', muted }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; muted?: boolean }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={muted ? 'fill-muted-foreground' : 'fill-foreground'}
      stroke="none"
      fontSize={10.5}
      fontFamily="var(--font-mono), monospace"
    >
      {children}
    </text>
  )
}

/** A bend mark drawn across the pipe at (x, y), perpendicular to a pipe running at `angle` degrees. */
function Mark({ x, y, angle = 0, label, labelDy = -14 }: { x: number; y: number; angle?: number; label?: string; labelDy?: number }) {
  const nx = Math.sin(angle * DEG) * 10
  const ny = Math.cos(angle * DEG) * 10
  return (
    <g>
      <line x1={x - nx} y1={y - ny} x2={x + nx} y2={y + ny} className="stroke-accent" strokeWidth={3} />
      {label && <Text x={x} y={y + labelDy}>{label}</Text>}
    </g>
  )
}

function DimH({ x1, x2, y, label, below }: { x1: number; x2: number; y: number; label: string; below?: boolean }) {
  return (
    <g className="stroke-muted-foreground" strokeWidth={1}>
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} />
      <Text x={(x1 + x2) / 2} y={below ? y + 13 : y - 5} muted>
        {label}
      </Text>
    </g>
  )
}

function DimV({ x, y1, y2, label, left }: { x: number; y1: number; y2: number; label: string; left?: boolean }) {
  return (
    <g className="stroke-muted-foreground" strokeWidth={1}>
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} />
      <line x1={x - 4} y1={y2} x2={x + 4} y2={y2} />
      <Text x={left ? x - 7 : x + 7} y={(y1 + y2) / 2 + 4} anchor={left ? 'end' : 'start'} muted>
        {label}
      </Text>
    </g>
  )
}

function AngleArc({ cx, cy, r, to, label }: { cx: number; cy: number; r: number; to: number; label: string }) {
  const ex = cx + r * Math.cos(to * DEG)
  const ey = cy - r * Math.sin(to * DEG)
  const mid = (to / 2) * DEG
  return (
    <g>
      <line x1={cx} y1={cy} x2={cx + r + 14} y2={cy} className="stroke-muted-foreground/60" strokeWidth={1} strokeDasharray="3 3" />
      <path d={`M${cx + r} ${cy} A${r} ${r} 0 0 0 ${ex} ${ey}`} className="stroke-accent" strokeWidth={1.5} />
      <Text x={cx + (r + 16) * Math.cos(mid)} y={cy - (r + 8) * Math.sin(mid) + 4} anchor="start">
        {label}
      </Text>
    </g>
  )
}

type Labels = Record<string, string>

export function StubDiagram({ stub, mark, takeUp }: Labels) {
  return (
    <Diagram label={`90 degree stub-up. Mark at ${mark} from the end, take-up ${takeUp}, stub height ${stub}.`}>
      <Floor y={133} />
      <Pipe d="M20 128 H170 A55 55 0 0 0 225 73 V18" />
      <Mark x={225} y={73} angle={90} label="mark · arrow" labelDy={4} />
      <DimV x={262} y1={18} y2={73} label={mark} />
      <DimV x={262} y1={73} y2={133} label={takeUp} />
      <DimV x={296} y1={18} y2={133} label={stub} />
      <Text x={95} y={115} muted>
        hook / arrow faces the end
      </Text>
    </Diagram>
  )
}

export function BackToBackDiagram({ length, stubA, stubB }: Labels) {
  return (
    <Diagram label={`Back-to-back 90s, ${length} out-to-out.`}>
      <Floor y={135} />
      <Pipe d="M48 22 V85 A45 45 0 0 0 93 130 H227 A45 45 0 0 0 272 85 V22" />
      <Mark x={272} y={85} angle={90} label="star" labelDy={4} />
      <DimH x1={43.5} x2={276.5} y={150} label={length} below={false} />
      <DimV x={24} y1={22} y2={135} label={stubA} left />
      <DimV x={296} y1={22} y2={135} label={stubB} />
      <Text x={160} y={115} muted>
        first 90 → second 90 (star)
      </Text>
    </Diagram>
  )
}

export function OffsetDiagram({ angle, height, between, shrink }: { angle: number; height: string; between: string; shrink: string }) {
  const base = 118
  const x1 = 95
  const run = Math.min(150, 70 / Math.tan(angle * DEG))
  const h = Math.min(70, run * Math.tan(angle * DEG))
  const x2 = x1 + run
  const top = base - h
  return (
    <Diagram label={`Offset at ${angle} degrees, height ${height}, ${between} between marks, shrink ${shrink}.`}>
      <Floor y={base + 18} />
      <Pipe d={`M18 ${base} H${x1} L${x2} ${top} H305`} />
      <Mark x={x1} y={base} label="mark 2" labelDy={22} />
      <Mark x={x2} y={top} label="mark 1" />
      <AngleArc cx={x1} cy={base} r={26} to={angle} label={`${angle}°`} />
      <DimV x={Math.min(x2 + 40, 300)} y1={top} y2={base} label={height} />
      <DimH x1={x1} x2={x2} y={base + 30} label={`${between} between`} />
      <Text x={45} y={base - 14} muted>
        {`shrink ${shrink}`}
      </Text>
    </Diagram>
  )
}

export function ThreePointDiagram({ height, outer, center }: Labels) {
  return (
    <Diagram label={`Three-point saddle over a ${height} obstacle.`}>
      <Floor y={140} />
      <circle cx={160} cy={118} r={22} className="fill-muted stroke-muted-foreground" strokeWidth={1.5} />
      <Text x={160} y={122} muted>
        pipe
      </Text>
      <Pipe d="M18 126 H90 L160 84 L230 126 H302" />
      <Mark x={90} y={126} label="outer" labelDy={20} />
      <Mark x={160} y={84} label={`centre ${center}`} />
      <Mark x={230} y={126} label="outer" labelDy={20} />
      <DimH x1={90} x2={160} y={48} label={outer} />
      <DimH x1={160} x2={230} y={48} label={outer} />
      <DimV x={290} y1={96} y2={140} label={height} />
    </Diagram>
  )
}

export function FourPointDiagram({ height, width }: Labels) {
  return (
    <Diagram label={`Four-point saddle over a ${width} wide, ${height} high obstacle.`}>
      <Floor y={140} />
      <rect x={110} y={96} width={100} height={44} rx={3} className="fill-muted stroke-muted-foreground" strokeWidth={1.5} />
      <Pipe d="M18 126 H54 L104 82 H216 L266 126 H302" />
      <Mark x={54} y={126} label="1" labelDy={22} />
      <Mark x={104} y={82} angle={0} label="2" />
      <Mark x={216} y={82} label="3" />
      <Mark x={266} y={126} label="4" labelDy={22} />
      <DimH x1={110} x2={210} y={122} label={width} />
      <DimV x={290} y1={96} y2={140} label={height} />
    </Diagram>
  )
}

export function RollingOffsetDiagram({ rise, roll, offset }: Labels) {
  return (
    <Diagram label={`Rolling offset: rise ${rise}, roll ${roll}, true offset ${offset}.`}>
      <g className="stroke-muted-foreground/60" strokeWidth={1} strokeDasharray="4 3">
        <rect x={70} y={30} width={170} height={100} />
      </g>
      <line x1={70} y1={130} x2={240} y2={30} className="stroke-primary" strokeWidth={3} />
      <path d="M228 130 V118 H240" className="stroke-muted-foreground" strokeWidth={1} />
      <circle cx={70} cy={130} r={5} className="fill-primary" />
      <circle cx={240} cy={30} r={5} className="fill-primary" />
      <Text x={155} y={148} muted>
        {`roll ${roll}`}
      </Text>
      <Text x={248} y={84} anchor="start" muted>
        {`rise ${rise}`}
      </Text>
      <Text x={142} y={72} anchor="end">
        {`true offset ${offset}`}
      </Text>
      <Text x={66} y={146} anchor="end" muted>
        A
      </Text>
      <Text x={244} y={22} anchor="start" muted>
        B
      </Text>
    </Diagram>
  )
}

export function SegmentDiagram({ shots, radius, spacing }: { shots: number; radius: string; spacing: string }) {
  const n = Math.max(2, Math.min(shots, 24))
  const cx = 70
  const cy = 30
  const r = 100
  const step = 90 / n
  let d = `M18 ${cy + r} H${cx}`
  for (let i = 1; i <= n; i++) {
    const a = (270 + i * step) * DEG
    d += ` L${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}`
  }
  d += ` V18`
  const marks = Array.from({ length: n }, (_, i) => {
    const a = (270 + (i + 0.5) * step) * DEG
    return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a), angle: (i + 0.5) * step }
  })
  return (
    <Diagram label={`Segment bend: ${n} shots on a ${radius} radius, ${spacing} apart.`}>
      <line x1={cx} y1={cy} x2={cx} y2={cy + r} className="stroke-muted-foreground/60" strokeWidth={1} strokeDasharray="3 3" />
      <Text x={cx + 6} y={cy + r / 2} anchor="start" muted>
        {`R ${radius}`}
      </Text>
      <Pipe d={d} />
      {marks.map((m, i) => (
        <Mark key={i} x={m.x} y={m.y} angle={m.angle} />
      ))}
      <Text x={240} y={70} anchor="start" muted>
        {`${n} shots`}
      </Text>
      <Text x={240} y={86} anchor="start" muted>
        {`${spacing} apart`}
      </Text>
    </Diagram>
  )
}

export function KickDiagram() {
  return (
    <Diagram label="Kick: a single bend that moves the conduit away from the surface.">
      <Floor y={136} />
      <line x1={250} y1={20} x2={250} y2={136} className="stroke-muted-foreground/50" strokeWidth={1.5} />
      <Pipe d="M18 130 H130 L240 74" />
      <Mark x={130} y={130} label="mark" labelDy={-14} />
      <AngleArc cx={130} cy={130} r={30} to={27} label="θ" />
      <DimV x={276} y1={74} y2={130} label="kick" />
      <Text x={190} y={60} muted>
        travel = kick × csc θ
      </Text>
    </Diagram>
  )
}

export function BoxOffsetDiagram() {
  return (
    <Diagram label="Box offset: a small offset that lets the conduit enter a box knockout flush to the wall.">
      <line x1={14} y1={136} x2={306} y2={136} className="stroke-muted-foreground/50" strokeWidth={1.5} />
      <rect x={232} y={68} width={64} height={68} rx={3} className="fill-muted stroke-muted-foreground" strokeWidth={1.5} />
      <Text x={264} y={106} muted>
        box
      </Text>
      <Pipe d="M18 130 H150 L176 118 H236" />
      <Mark x={150} y={130} label="10°" labelDy={-12} />
      <Mark x={176} y={118} label="10°" labelDy={-12} />
      <DimV x={206} y1={118} y2={130} label="½″" left />
      <Text x={100} y={60} muted>
        two 10° bends, ~6″ apart
      </Text>
    </Diagram>
  )
}

export function BenderDiagram() {
  const cx = 150
  const cy = 30
  const r = 100
  const ticks = [10, 22.5, 30, 45, 60, 90]
  return (
    <Diagram label="Hand bender shoe on a length of conduit, showing the hook, arrow, rim notch, star and degree marks.">
      <Floor y={145} />
      <Pipe d="M18 139 H302" />
      <path
        d={`M62 130 H${cx} A${r} ${r} 0 0 0 ${cx + r} ${cy}`}
        className="stroke-muted-foreground"
        strokeWidth={8}
      />
      <path d="M62 130 V146" className="stroke-muted-foreground" strokeWidth={8} />
      <line x1={cx + 40} y1={cy + 52} x2={cx + 150} y2={-40} className="stroke-muted-foreground" strokeWidth={10} />
      {ticks.map((t) => {
        const a = (270 + t) * DEG
        const x1 = cx + (r - 6) * Math.cos(a)
        const y1 = cy - (r - 6) * Math.sin(a)
        const x2 = cx + (r - 16) * Math.cos(a)
        const y2 = cy - (r - 16) * Math.sin(a)
        return (
          <g key={t}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-accent" strokeWidth={2} />
            <Text x={cx + (r - 28) * Math.cos(a)} y={cy - (r - 28) * Math.sin(a) + 4}>
              {`${t}`}
            </Text>
          </g>
        )
      })}
      {[
        { x: 66, label: 'A' },
        { x: 92, label: 'B' },
        { x: 124, label: 'C' },
        { x: 150, label: 'D' },
      ].map((m) => (
        <g key={m.label}>
          <line x1={m.x} y1={112} x2={m.x} y2={126} className="stroke-foreground" strokeWidth={1.5} />
          <circle cx={m.x} cy={104} r={8} className="fill-primary" />
          <text x={m.x} y={108} textAnchor="middle" className="fill-primary-foreground" fontSize={10} fontWeight={600}>
            {m.label}
          </text>
        </g>
      ))}
    </Diagram>
  )
}
