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
    keywords: 'gpm litres liters lpm l/s flow rate velocity feet per second fps m/s pipe size supply line water main service demand gallons per minute copper pex',
  },
  {
    id: 'slope',
    label: 'Drain Slope & Fall',
    blurb: 'Grade, fall and run',
    group: 'calculators',
    symbol: SlopeSymbol,
    subtitle: 'Work out total fall for a run of drain pipe, or the grade you actually have between two points.',
    keywords: 'grade pitch fall drop gradient incline quarter inch per foot 1/4 1/8 2% percent mm per metre sewer drain lateral building drain dwv invert',
  },
  {
    id: 'offsets',
    label: 'Offsets',
    blurb: 'Travel, setback, rolling offsets',
    group: 'calculators',
    symbol: OffsetSymbol,
    subtitle: 'Travel and setback for 45°, 60°, 22½° and 11¼° offsets, including rolling offsets and fitting allowance.',
    keywords: 'offset travel setback run rise rolling roll jog dogleg 45 60 22.5 11.25 eighth bend sixteenth bend elbow ell fitting take off makeup cut length center to center trigonometry',
  },
  {
    id: 'pressure',
    label: 'Pressure & Head',
    blurb: 'psi, kPa, feet and metres of head',
    group: 'calculators',
    symbol: GaugeSymbol,
    subtitle: 'Convert between pressure and head, and see what pressure is left at an upper floor.',
    keywords: 'psi kpa bar metres feet of head elevation static pressure dynamic residual friction loss floor height storey water column 0.433 9.81 tall building booster pump',
  },
  {
    id: 'dfu',
    label: 'Fixture Units',
    blurb: 'Tally drainage fixture units',
    group: 'calculators',
    symbol: FixtureSymbol,
    subtitle: 'Add up drainage fixture units for a branch or a whole house, then compare against branch capacities.',
    keywords: 'dfu wsfu fixture unit drainage fixture unit load bathroom group branch stack horizontal drain size drain sizing toilet water closet wc lav lavatory basin tub bathtub shower sink',
  },
  {
    id: 'heater',
    label: 'Water Heater & Volume',
    blurb: 'Recovery rate and pipe volume',
    group: 'calculators',
    symbol: HeaterSymbol,
    subtitle: 'Recovery rate from burner input, efficiency and temperature rise, plus the water held in a pipe run.',
    keywords: 'btu kw recovery gph first hour rating fhr tank tankless on demand hot water tank boiler geyser cylinder temperature rise delta t gallons litres volume pipe line volume',
  },
  {
    id: 'gas',
    label: 'Gas Pipe Sizing',
    blurb: 'BTU load to pipe size',
    group: 'calculators',
    symbol: FlameSymbol,
    subtitle: 'Add up appliance loads and find the Schedule 40 steel size for natural gas by the longest-length method.',
    keywords: 'gas btu btuh mbh cfh cubic feet natural gas propane lp lpg gas line gas pipe sizing longest length schedule 40 black iron steel csst b149 ifgc nfpa 54 furnace range stove dryer fireplace water heater appliance',
  },
  {
    id: 'pipe',
    label: 'Pipe & Tubing',
    blurb: 'Copper, PVC/ABS and PEX sizes',
    group: 'reference',
    symbol: PipeSectionSymbol,
    subtitle: 'Outside and inside diameters, wall types and colour markings for the pipe you install most.',
    keywords: 'copper type k l m dwv od id outside inside diameter wall thickness nominal size pvc cpvc abs cast iron galvanized pex pe tubing schedule 40 80 dimensions chart colour color code',
  },
  {
    id: 'fittings',
    label: 'Fittings & Valves',
    blurb: 'DWV, supply and protection',
    group: 'reference',
    symbol: WyeSymbol,
    subtitle: 'What each common fitting and valve is for, and where it is and is not allowed.',
    keywords: 'sanitary tee san tee wye y combo combination bend elbow ell quarter bend long sweep coupling union reducer bushing adapter cap plug cleanout trap valve ball gate globe check stop shutoff prv pressure reducing relief valve t&p backflow',
  },
  {
    id: 'code',
    label: 'Code Concepts',
    blurb: 'NPC, IPC and UPC essentials',
    group: 'reference',
    symbol: CodeBookSymbol,
    subtitle: 'The ideas every plumbing code is built on: traps, venting, cleanouts, backflow and testing.',
    keywords: 'national plumbing code canada npc ncp ipc upc obc bc code regulations rules bylaw inspection permit inspector trap vent cleanout backflow air test water test pressure test',
  },
  {
    id: 'backflow',
    label: 'Backflow Prevention',
    blurb: 'Air gaps, RP and vacuum breakers',
    group: 'reference',
    symbol: BackflowSymbol,
    subtitle: 'How backflow happens, which device protects each hazard, and how an RP assembly works.',
    keywords: 'backflow back flow preventer prevention cross connection rp rpz rpba reduced pressure dcva double check pvb avb vacuum breaker hose bibb sillcock irrigation sprinkler boiler fill air gap back siphonage back pressure potable contamination tester',
  },
  {
    id: 'tools',
    label: 'Trade Tools',
    blurb: 'Wrenches, cutters, PEX and press',
    group: 'reference',
    symbol: WrenchSymbol,
    subtitle: 'The tools in a plumber’s kit, what each one is for, and how to use it well.',
    keywords: 'pipe wrench stillson monkey wrench channel locks pliers tubing cutter pipe cutter hacksaw reamer deburr torch mapp propane pex crimp expander expansion press tool propress auger snake drain rod closet auger camera test gauge basin wrench level hand tools power tools',
  },
  {
    id: 'joining',
    label: 'Joining Methods',
    blurb: 'Solder, solvent, PEX, press, thread',
    group: 'reference',
    symbol: JointSymbol,
    subtitle: 'Step-by-step joints for copper, plastic, PEX and steel, with what a good one looks like.',
    keywords: 'solder soldering sweat brazing flux solvent weld glue primer purple primer cement pex crimp cinch clamp expansion press fitting push fit sharkbite compression flare thread threading teflon ptfe tape pipe dope joint compound no hub coupling connection',
  },
  {
    id: 'traps',
    label: 'Traps & Venting',
    blurb: 'Trap seals, arms and vent types',
    group: 'reference',
    symbol: TrapSymbol,
    subtitle: 'How traps hold their seal, how far the vent can be, and which vent type suits each layout.',
    keywords: 'p-trap p trap u-bend u bend s-trap trap seal trap arm trap weir siphonage siphon gurgling wet vent dry vent individual vent continuous vent circuit vent loop vent island vent relief vent stack vent vent stack aav studor air admittance valve cheater vent',
  },
  {
    id: 'roughin',
    label: 'Rough-In Dimensions',
    blurb: 'Toilet, sink and shower heights',
    group: 'reference',
    symbol: RoughInSymbol,
    subtitle: 'Diagrams and typical heights for setting drains and supplies before the walls close.',
    keywords: 'rough in rough-in roughin dimensions measurements heights layout toilet water closet closet flange 10 12 14 inch 305 mm lavatory vanity sink kitchen sink tub spout shower valve shower head height washer box laundry dishwasher stub out supply drain centerline',
  },
  {
    id: 'troubleshoot',
    label: 'Troubleshooting',
    blurb: 'Symptoms, causes and fixes',
    group: 'reference',
    symbol: DiagnoseSymbol,
    subtitle: 'Work from a symptom to its likely causes for drains, toilets, water heaters, pressure and noise.',
    keywords: 'troubleshoot troubleshooting diagnose problem fix repair clog clogged blocked blockage backed up slow drain running toilet phantom flush leak leaking drip dripping faucet tap no hot water lukewarm low pressure water hammer banging noisy pipes knocking rotten egg sewer smell odour odor gurgling',
  },
  {
    id: 'questions',
    label: 'Study Questions',
    blurb: 'Practice quiz by experience level',
    group: 'study',
    symbol: QuizSymbol,
    subtitle: 'Multiple-choice practice from first-day student to master plumber, with an explanation for every answer.',
    keywords: 'quiz exam red seal practice test questions study review flashcards prep certification c of q apprentice journeyman licence license exam',
  },
  {
    id: 'career',
    label: 'Career Path',
    blurb: 'Student to master plumber',
    group: 'study',
    symbol: LadderSymbol,
    subtitle: 'What each stage of a plumbing career looks like, what to learn there, and how to move up.',
    keywords: 'apprenticeship apprentice career path job pathway trade school college red seal 306a journeyman journeyperson master plumber licence license certification gas fitter gasfitter steamfitter pipefitter hours wages levels',
  },
  {
    id: 'safety',
    label: 'Plumbing Safety',
    blurb: 'Trenches, confined spaces, hot work',
    group: 'safety',
    symbol: HardHatSymbol,
    subtitle: 'The hazards that hurt plumbers most often, and the controls that prevent them.',
    keywords: 'safety hazards hazard confined space manhole sewer gas h2s hydrogen sulfide methane carbon monoxide co trench excavation cave in shoring hot work fire watch torch legionella bacteria scald burns lead asbestos mould mold silica ppe respirator gloves eye protection whmis lockout',
  },
  {
    id: 'emergency',
    label: 'Emergency Response',
    blurb: 'Gas leaks, floods, burns',
    group: 'safety',
    symbol: SirenSymbol,
    subtitle: 'What to do first when a gas leak, burst pipe, sewage backup, burn or confined-space emergency happens.',
    keywords: 'emergency urgent gas leak smell gas burst pipe broken pipe frozen pipe flood flooding water damage sewage backup sewer backup overflow burn scald first aid cpr rescue 911 shutoff shut off main valve curb stop meter',
  },
] as const satisfies readonly PlumbingToolMeta[]

export type PlumbingTool = (typeof PLUMBING_TOOLS)[number]
export type PlumbingToolId = PlumbingTool['id']

export function getPlumbingTool(id: string): PlumbingTool {
  return PLUMBING_TOOLS.find((t) => t.id === id) ?? PLUMBING_TOOLS[0]
}
