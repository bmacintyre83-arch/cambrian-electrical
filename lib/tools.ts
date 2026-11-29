import {
  AcSourceSymbol,
  BreakerSymbol,
  ColourBandSymbol,
  ConduitSymbol,
  GroundSymbol,
  InductorSymbol,
  LampSymbol,
  OhmmeterSymbol,
  ParallelSymbol,
  ReceptacleSymbol,
  ResistorSymbol,
  SwitchSymbol,
  FuseSymbol,
  DiodeSymbol,
  type SymbolComponent,
} from '@/components/toolkit/symbols'

export const TOOL_GROUPS = [
  { id: 'calculators', label: 'Calculators' },
  { id: 'reference', label: 'Code & Reference' },
  { id: 'study', label: 'Study' },
  { id: 'safety', label: 'Safety' },
] as const

export type ToolGroupId = (typeof TOOL_GROUPS)[number]['id']

export type ToolMeta = {
  id: string
  label: string
  blurb: string
  group: ToolGroupId
  symbol: SymbolComponent
  title?: string
  subtitle?: string
  keywords?: string
}

export const TOOLS = [
  { id: 'ohms', label: "Ohm's Law", blurb: 'Solve V, I, R and P', group: 'calculators', symbol: ResistorSymbol, keywords: 'voltage current resistance power watt' },
  { id: 'math', label: 'Electrical Math', blurb: 'Scientific calc, prefixes, phasors, dB', group: 'calculators', symbol: OhmmeterSymbol, title: 'Electrical Math', subtitle: 'Educational reference only. Do NOT rely on AI.', keywords: 'calculator decimal tera pico metric prefix scientific notation units' },
  { id: 'resistor', label: 'Colour Code', blurb: 'Decode resistor bands', group: 'calculators', symbol: ColourBandSymbol, keywords: 'resistor band colour color tolerance' },
  { id: 'networks', label: 'Series & Parallel', blurb: 'R, C and L equivalents', group: 'calculators', symbol: ParallelSymbol, keywords: 'equivalent resistance capacitance inductance' },
  { id: 'ac', label: 'AC & Power', blurb: 'Reactance, time constant, 3-phase', group: 'calculators', symbol: AcSourceSymbol, keywords: 'reactance impedance power factor three phase tau' },
  { id: 'residential', label: 'Residential Wiring', blurb: 'Service load, box fill, voltage drop', group: 'calculators', symbol: ReceptacleSymbol, keywords: 'house box fill service load voltage drop receptacle' },
  { id: 'conduit', label: 'Conduit Bending', blurb: 'Offsets, saddles, 90s, bend radius, fill', group: 'calculators', symbol: ConduitSymbol, title: 'Conduit Bending', subtitle: 'Bend marks, shrink, take-up, bend radius and raceway fill.', keywords: 'conduit emt rigid pvc bend bender offset saddle kick stub 90 shrink take-up gain radius fill jam raceway' },
  { id: 'cec', label: 'CEC Reference', blurb: 'Canadian Electrical Code', group: 'reference', symbol: BreakerSymbol, keywords: 'code rules sections tables canada' },
  { id: 'nec', label: 'NEC Reference', blurb: 'US National Electrical Code', group: 'reference', symbol: FuseSymbol, keywords: 'nec nfpa 70 code articles tables united states usa america' },
  { id: 'formulas', label: 'Formula Sheet', blurb: 'Searchable reference', group: 'reference', symbol: InductorSymbol, keywords: 'equations formulas' },
  { id: 'symbols', label: 'Schematic Symbols', blurb: 'Read and draw circuit diagrams', group: 'reference', symbol: DiodeSymbol, keywords: 'symbol schematic diagram drawing legend ansi iec' },
  { id: 'autocad', label: 'AutoCAD Electrical 2027', blurb: 'Quick guide, title block, shortcuts', group: 'reference', symbol: SwitchSymbol, keywords: 'cad drawing title block shortcuts ladder' },
  { id: 'textbook', label: 'Electrical Study Guide', blurb: 'Standard Textbook, Cdn. Ed.', group: 'study', symbol: LampSymbol, keywords: 'textbook units chapters cue cards index' },
  { id: 'questions', label: 'Study Questions', blurb: 'Practice quiz for each course', group: 'study', symbol: FuseSymbol, keywords: 'quiz test exam practice' },
  { id: 'habits', label: 'Good & Bad Habits', blurb: 'Safety, lab, math and study habits', group: 'study', symbol: GroundSymbol, keywords: 'safety lab habits study' },
  { id: 'safety', label: 'Electrical Safety', blurb: 'IHSA manual: PPE, arc flash, lockout', group: 'safety', symbol: BreakerSymbol, title: 'Electrical Safety', subtitle: 'Key points for electrical work from the IHSA Construction Health and Safety Manual.', keywords: 'ihsa ppe arc flash lockout tagging gfci powerline gloves ohsa ontario' },
] as const satisfies readonly ToolMeta[]

export type ToolId = (typeof TOOLS)[number]['id']

export function getTool(id: string): (typeof TOOLS)[number] {
  return TOOLS.find((t) => t.id === id) ?? TOOLS[0]
}
