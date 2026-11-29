import type { ReactNode, SVGProps } from 'react'

export type SymbolProps = SVGProps<SVGSVGElement>
export type SymbolComponent = (props: SymbolProps) => ReactNode

function Svg({ children, ...props }: SymbolProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

function Letter({ children }: { children: string }) {
  return (
    <text
      x="12"
      y="12.5"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="currentColor"
      stroke="none"
      fontSize="8.5"
      fontWeight="600"
      fontFamily="var(--font-geist-sans), sans-serif"
    >
      {children}
    </text>
  )
}

export function ResistorSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h4l1.5-4 3 8 3-8 3 8 1.5-4h4.5" />
    </Svg>
  )
}

export function ResistorIecSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h4.5M18 12h4.5" />
      <rect x="6" y="8.5" width="12" height="7" rx="0.5" />
    </Svg>
  )
}

export function ColourBandSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h4.5M18 12h4.5" />
      <rect x="6" y="8" width="12" height="8" rx="2" />
      <path d="M9 8v8M11.5 8v8M14 8v8" strokeWidth={1.4} />
    </Svg>
  )
}

export function VariableResistorSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h4l1.5-4 3 8 3-8 3 8 1.5-4h4.5" />
      <path d="M6 19 18 5M18 5h-3.5M18 5v3.5" />
    </Svg>
  )
}

export function ParallelSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1 12h3M20 12h3M4 6v12M20 6v12" />
      <path d="M4 6h3l1-2.5 2 5 2-5 2 5 1-2.5h5" />
      <path d="M4 18h3l1-2.5 2 5 2-5 2 5 1-2.5h5" />
    </Svg>
  )
}

export function CapacitorSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h8.5M14 12h8.5M10 5.5v13M14 5.5v13" />
    </Svg>
  )
}

export function PolarizedCapacitorSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h8.5M14.5 12h8M10 5.5v13" />
      <path d="M16 5.5c-2 3.5-2 9.5 0 13" />
      <path d="M5 6.5h3M6.5 5v3" strokeWidth={1.3} />
    </Svg>
  )
}

export function InductorSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 14h3a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0h3" />
    </Svg>
  )
}

export function TransformerSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M8 2.5v1.5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0 5v2" />
      <path d="M16 2.5v1.5a2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 0 0 5v2" />
      <path d="M11 4v16M13 4v16" strokeWidth={1.3} />
    </Svg>
  )
}

export function BatterySymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h6M7.5 6v12M10.5 9v6M13.5 6v12M16.5 9v6M16.5 12h6" />
      <path d="M3.5 6.5h2.5M4.75 5.25v2.5" strokeWidth={1.3} />
    </Svg>
  )
}

export function AcSourceSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 1.5v3M12 19.5v3" />
      <path d="M7.5 12c1.2-3.5 3.3-3.5 4.5 0s3.3 3.5 4.5 0" />
    </Svg>
  )
}

export function MeterSymbol({ letter, ...props }: SymbolProps & { letter: string }) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M1.5 12h3M19.5 12h3" />
      <Letter>{letter}</Letter>
    </Svg>
  )
}

export function OhmmeterSymbol(props: SymbolProps) {
  return <MeterSymbol letter="Ω" {...props} />
}

export function VoltmeterSymbol(props: SymbolProps) {
  return <MeterSymbol letter="V" {...props} />
}

export function AmmeterSymbol(props: SymbolProps) {
  return <MeterSymbol letter="A" {...props} />
}

export function MotorSymbol(props: SymbolProps) {
  return <MeterSymbol letter="M" {...props} />
}

export function LampSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="6.5" />
      <path d="M1.5 12h4M18.5 12h4M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2" />
    </Svg>
  )
}

export function SwitchSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 15h4.5M18 15h4.5M7.4 14.2 17 8.5" />
      <circle cx="7" cy="15" r="1.1" fill="currentColor" />
      <circle cx="17" cy="15" r="1.1" fill="currentColor" />
    </Svg>
  )
}

export function PushButtonSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 16h4.5M18 16h4.5M6 12.5h12M12 12.5V6M9.5 6h5" />
      <circle cx="7" cy="16" r="1.1" fill="currentColor" />
      <circle cx="17" cy="16" r="1.1" fill="currentColor" />
    </Svg>
  )
}

export function FuseSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <rect x="5.5" y="9" width="13" height="6" rx="1" />
      <path d="M1.5 12h21" />
    </Svg>
  )
}

export function BreakerSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 16h4.5M18 16h4.5M7.5 13.5c2.5-5 6.5-5 9 0" />
      <circle cx="7" cy="16" r="1.1" fill="currentColor" />
      <circle cx="17" cy="16" r="1.1" fill="currentColor" />
    </Svg>
  )
}

export function GroundSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.5v9M5 11.5h14M8 15h8M10.5 18.5h3" />
    </Svg>
  )
}

export function ChassisGroundSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M12 3v9M5 12h14M5 12l-2.5 5M10 12l-2.5 5M15 12l-2.5 5M19.5 12 17 17" />
    </Svg>
  )
}

export function DiodeSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h6.5M16 12h6.5M8 6.5v11l8-5.5z M16 6.5v11" />
    </Svg>
  )
}

export function LedSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 14h5.5M15 14h7.5M7 8.5v11l8-5.5z M15 8.5v11" />
      <path d="M14 6.5l3-3M17 3.5h-2M17 3.5v2M17.5 9l3-3M20.5 6h-2M20.5 6v2" strokeWidth={1.3} />
    </Svg>
  )
}

export function ReceptacleSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="6" />
      <path d="M9.5 3v18M14.5 3v18" />
    </Svg>
  )
}

export function ConduitSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 20.5h7a9.5 9.5 0 0 0 9.5-9.5V2" />
      <path d="M2 15.5h7a4.5 4.5 0 0 0 4.5-4.5V2" />
    </Svg>
  )
}

export function JunctionSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h21M12 12v10" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </Svg>
  )
}

export function CrossoverSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M12 1.5v21M1.5 12h8.5a2 2 0 0 1 4 0h8.5" />
    </Svg>
  )
}

export function RelayCoilSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M1.5 12h5M17.5 12h5" />
      <Letter>CR</Letter>
    </Svg>
  )
}

export function ContactNoSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h7.5M15 12h7.5M9 6v12M15 6v12" />
    </Svg>
  )
}

export function ContactNcSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M1.5 12h7.5M15 12h7.5M9 6v12M15 6v12M7 18 17 6" />
    </Svg>
  )
}
