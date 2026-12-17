import type { ReactNode, SVGProps } from 'react'

type SymbolProps = SVGProps<SVGSVGElement>
export type PlumbingSymbol = (props: SymbolProps) => ReactNode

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

export function FlowSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 8h20M2 16h20" />
      <path d="M6 12h10m-3-2.5L16 12l-3 2.5" />
    </Svg>
  )
}

export function SlopeSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 6l20 7M2 10l20 7" />
      <path d="M4 20h16M20 20v-3" />
    </Svg>
  )
}

export function OffsetSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 17h6l8-10h6" />
      <path d="M2 21h7l8-10h5" strokeDasharray="2 2" />
    </Svg>
  )
}

export function GaugeSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="11" r="7.5" />
      <path d="M12 11l3.5-3.5M8 14.5h8" />
      <path d="M12 18.5V22M9 22h6" />
    </Svg>
  )
}

export function FixtureSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M3 10h18l-1.5 5.5a3 3 0 0 1-2.9 2.2H7.4a3 3 0 0 1-2.9-2.2Z" />
      <path d="M9 10V6a2 2 0 0 1 4 0M12 17.7V22" />
    </Svg>
  )
}

export function HeaterSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <rect x="6" y="2.5" width="12" height="17" rx="3" />
      <path d="M12 9.5c1.5 1.4 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .5-2.1 2-3.5ZM8 22h8" />
    </Svg>
  )
}

export function PipeSectionSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6" />
      <path d="M12 3v3M12 18v3" />
    </Svg>
  )
}

export function WyeSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M8 2v20M14 2v20" />
      <path d="M14 13l6-6M14 17l8-8" />
    </Svg>
  )
}

export function CodeBookSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20M9 7h7M9 11h5" />
    </Svg>
  )
}

export function QuizSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.1" />
    </Svg>
  )
}

export function LadderSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M3 21h5v-5h5v-5h5V6h3" />
      <path d="M17 3h4v4" />
    </Svg>
  )
}

export function HardHatSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M4 16a8 8 0 0 1 16 0" />
      <path d="M10 8.5V6h4v2.5M2 16h20v3H2Z" />
    </Svg>
  )
}

export function WrenchSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M14.5 4.5a4 4 0 0 0 5 5L11 18a2.1 2.1 0 0 1-3-3z" />
      <path d="M14.5 4.5 17 7" />
    </Svg>
  )
}

export function JointSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 10h7M2 14h7M15 10h7M15 14h7" />
      <path d="M9 7h6v10H9z" />
    </Svg>
  )
}

export function BackflowSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M2 12h20" />
      <path d="M8 8v8l5-4zM14 8v8l5-4z" />
      <path d="M11 16v4" />
    </Svg>
  )
}

export function TrapSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M5 2v10a4 4 0 0 0 8 0v-2h9" />
      <path d="M18 10V3" />
    </Svg>
  )
}

export function RoughInSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M3 21h18M5 21V3" />
      <path d="M5 7h3M5 11h2M5 15h3" />
      <circle cx="15" cy="13" r="3" />
    </Svg>
  )
}

export function FlameSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z" />
    </Svg>
  )
}

export function SirenSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <path d="M6 18v-6a6 6 0 0 1 12 0v6" />
      <path d="M4 21h16v-3H4zM12 2v2M4.5 5.5l1.4 1.4M19.5 5.5l-1.4 1.4" />
    </Svg>
  )
}

export function DiagnoseSymbol(props: SymbolProps) {
  return (
    <Svg {...props}>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M15 15l6 6M7.5 10h5M10 7.5v5" />
    </Svg>
  )
}
