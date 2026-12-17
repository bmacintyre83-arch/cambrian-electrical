import {
  CodeBookSymbol,
  FixtureSymbol,
  FlowSymbol,
  GaugeSymbol,
  HardHatSymbol,
  HeaterSymbol,
  LadderSymbol,
  OffsetSymbol,
  PipeSectionSymbol,
  QuizSymbol,
  SlopeSymbol,
  WyeSymbol,
  WrenchSymbol,
  JointSymbol,
  BackflowSymbol,
  TrapSymbol,
  RoughInSymbol,
  FlameSymbol,
  SirenSymbol,
  DiagnoseSymbol,
  type PlumbingSymbol,
} from '@/components/plumbing/symbols'

export const PLUMBING_GROUPS = [
  { id: 'calculators', label: 'Calculators' },
  { id: 'reference', label: 'Code & Reference' },
  { id: 'study', label: 'Study & Career' },
  { id: 'safety', label: 'Safety' },
] as const

export type PlumbingGroupId = (typeof PLUMBING_GROUPS)[number]['id']

type PlumbingToolMeta = {
  id: string
  label: string
  blurb: string
  group: PlumbingGroupId
  symbol: PlumbingSymbol
  subtitle: string
  keywords: string
}

export const PLUMBING_TOOLS = [
  {
    id: 'flow',
    label: 'Flow & Velocity',
    blurb: 'GPM, L/s and pipe velocity',
    group: 'calculators',
    symbol: FlowSymbol,
    subtitle: 'Check water velocity for a pipe size and flow rate, or find the flow a pipe carries at a set velocity.',
    keywords: 'gpm litres velocity feet per second pipe size supply copper pex',
  },
  {
    id: 'slope',
    label: 'Drain Slope & Fall',
    blurb: 'Grade, fall and run',
    group: 'calculators',
    symbol: SlopeSymbol,
    subtitle: 'Work out total fall for a run of drain pipe, or the grade you actually have between two points.',
    keywords: 'grade pitch fall drop quarter inch per foot percent sewer drain',
  },
  {
    id: 'offsets',
    label: 'Offsets',
    blurb: 'Travel, setback, rolling offsets',
    group: 'calculators',
    symbol: OffsetSymbol,
    subtitle: 'Travel and setback for 45°, 60°, 22½° and 11¼° offsets, including rolling offsets and fitting allowance.',
    keywords: 'offset travel setback run rolling 45 60 22.5 fitting take off cut length',
  },
  {
    id: 'pressure',
    label: 'Pressure & Head',
    blurb: 'psi, kPa, feet and metres of head',
    group: 'calculators',
    symbol: GaugeSymbol,
    subtitle: 'Convert between pressure and head, and see what pressure is left at an upper floor.',
    keywords: 'psi kpa head elevation static pressure floor height column',
  },
  {
    id: 'dfu',
    label: 'Fixture Units',
    blurb: 'Tally drainage fixture units',
    group: 'calculators',
    symbol: FixtureSymbol,
    subtitle: 'Add up drainage fixture units for a branch or a whole house, then compare against branch capacities.',
    keywords: 'dfu fixture unit load bathroom group branch size drain sizing',
  },
  {
    id: 'heater',
    label: 'Water Heater & Volume',
    blurb: 'Recovery rate and pipe volume',
    group: 'calculators',
    symbol: HeaterSymbol,
    subtitle: 'Recovery rate from burner input, efficiency and temperature rise, plus the water held in a pipe run.',
    keywords: 'btu recovery gph first hour tank temperature rise gallons volume pipe',
  },
  {
    id: 'gas',
    label: 'Gas Pipe Sizing',
    blurb: 'BTU load to pipe size',
    group: 'calculators',
    symbol: FlameSymbol,
    subtitle: 'Add up appliance loads and find the Schedule 40 steel size for natural gas by the longest-length method.',
    keywords: 'gas btu cfh natural gas sizing schedule 40 black iron b149 ifgc nfpa 54 furnace appliance',
  },
  {
    id: 'pipe',
    label: 'Pipe & Tubing',
    blurb: 'Copper, PVC/ABS and PEX sizes',
    group: 'reference',
    symbol: PipeSectionSymbol,
    subtitle: 'Outside and inside diameters, wall types and colour markings for the pipe you install most.',
    keywords: 'copper type k l m od id pvc abs schedule 40 pex dimensions colour',
  },
  {
    id: 'fittings',
    label: 'Fittings & Valves',
    blurb: 'DWV, supply and protection',
    group: 'reference',
    symbol: WyeSymbol,
    subtitle: 'What each common fitting and valve is for, and where it is and is not allowed.',
    keywords: 'sanitary tee wye combo bend cleanout trap valve ball gate check prv backflow',
  },
  {
    id: 'code',
    label: 'Code Concepts',
    blurb: 'NPC, IPC and UPC essentials',
    group: 'reference',
    symbol: CodeBookSymbol,
    subtitle: 'The ideas every plumbing code is built on: traps, venting, cleanouts, backflow and testing.',
    keywords: 'national plumbing code canada npc ipc upc obc trap vent cleanout backflow test',
  },
  {
    id: 'backflow',
    label: 'Backflow Prevention',
    blurb: 'Air gaps, RP and vacuum breakers',
    group: 'reference',
    symbol: BackflowSymbol,
    subtitle: 'How backflow happens, which device protects each hazard, and how an RP assembly works.',
    keywords: 'backflow cross connection rp rpz double check vacuum breaker air gap back siphonage potable',
  },
  {
    id: 'tools',
    label: 'Trade Tools',
    blurb: 'Wrenches, cutters, PEX and press',
    group: 'reference',
    symbol: WrenchSymbol,
    subtitle: 'The tools in a plumber’s kit, what each one is for, and how to use it well.',
    keywords: 'pipe wrench tubing cutter reamer torch pex crimp press tool auger snake test gauge basin wrench',
  },
  {
    id: 'joining',
    label: 'Joining Methods',
    blurb: 'Solder, solvent, PEX, press, thread',
    group: 'reference',
    symbol: JointSymbol,
    subtitle: 'Step-by-step joints for copper, plastic, PEX and steel, with what a good one looks like.',
    keywords: 'solder sweat flux solvent weld primer cement pex crimp cinch press fitting thread tape dope',
  },
  {
    id: 'traps',
    label: 'Traps & Venting',
    blurb: 'Trap seals, arms and vent types',
    group: 'reference',
    symbol: TrapSymbol,
    subtitle: 'How traps hold their seal, how far the vent can be, and which vent type suits each layout.',
    keywords: 'p-trap trap seal trap arm siphonage wet vent circuit vent relief vent aav air admittance valve',
  },
  {
    id: 'roughin',
    label: 'Rough-In Dimensions',
    blurb: 'Toilet, sink and shower heights',
    group: 'reference',
    symbol: RoughInSymbol,
    subtitle: 'Diagrams and typical heights for setting drains and supplies before the walls close.',
    keywords: 'rough in toilet flange 12 inch lavatory sink shower valve head height washer box stub out',
  },
  {
    id: 'troubleshoot',
    label: 'Troubleshooting',
    blurb: 'Symptoms, causes and fixes',
    group: 'reference',
    symbol: DiagnoseSymbol,
    subtitle: 'Work from a symptom to its likely causes for drains, toilets, water heaters, pressure and noise.',
    keywords: 'troubleshoot diagnose clog slow drain running toilet no hot water low pressure water hammer smell',
  },
  {
    id: 'questions',
    label: 'Study Questions',
    blurb: 'Practice quiz by experience level',
    group: 'study',
    symbol: QuizSymbol,
    subtitle: 'Multiple-choice practice from first-day student to master plumber, with an explanation for every answer.',
    keywords: 'quiz exam red seal practice test apprentice journeyman',
  },
  {
    id: 'career',
    label: 'Career Path',
    blurb: 'Student to master plumber',
    group: 'study',
    symbol: LadderSymbol,
    subtitle: 'What each stage of a plumbing career looks like, what to learn there, and how to move up.',
    keywords: 'apprenticeship red seal 306a journeyman master licence gas fitter hours',
  },
  {
    id: 'safety',
    label: 'Plumbing Safety',
    blurb: 'Trenches, confined spaces, hot work',
    group: 'safety',
    symbol: HardHatSymbol,
    subtitle: 'The hazards that hurt plumbers most often, and the controls that prevent them.',
    keywords: 'confined space sewer gas h2s trench hot work torch legionella scald lead asbestos ppe',
  },
  {
    id: 'emergency',
    label: 'Emergency Response',
    blurb: 'Gas leaks, floods, burns',
    group: 'safety',
    symbol: SirenSymbol,
    subtitle: 'What to do first when a gas leak, burst pipe, sewage backup, burn or confined-space emergency happens.',
    keywords: 'emergency gas leak burst pipe flood sewage backup burn scald first aid rescue 911 shutoff',
  },
] as const satisfies readonly PlumbingToolMeta[]

export type PlumbingTool = (typeof PLUMBING_TOOLS)[number]
export type PlumbingToolId = PlumbingTool['id']

export function getPlumbingTool(id: string): PlumbingTool {
  return PLUMBING_TOOLS.find((t) => t.id === id) ?? PLUMBING_TOOLS[0]
}
