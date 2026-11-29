import { TOOLS, type ToolId } from '@/lib/tools'

// A sample of full tools from each group, so a browser visitor sees the quality
// of the calculators, references and safety content before buying the store app.
export const FREE_TOOL_IDS: readonly ToolId[] = ['ohms', 'resistor', 'conduit', 'symbols', 'safety']

export const TOTAL_TOOLS = TOOLS.length

export function isFreeTool(id: ToolId) {
  return FREE_TOOL_IDS.includes(id)
}

export const TOOL_HIGHLIGHTS: Record<ToolId, string[]> = {
  ohms: ['Solve voltage, current, resistance and power'],
  math: [
    'Scientific calculator built for electrical work',
    'Metric prefix conversions from tera to pico',
    'Phasors and decibel calculations',
  ],
  resistor: ['Decode resistor colour bands and tolerance'],
  networks: [
    'Equivalent resistance for series and parallel circuits',
    'Combine capacitors and inductors',
  ],
  ac: ['Reactance and impedance', 'RC and RL time constants', 'Three-phase power and power factor'],
  residential: ['Service load calculations', 'Box fill', 'Voltage drop'],
  conduit: [
    'Offsets, saddles, kicks and 90° stub-ups with visual guides',
    'Shrink, take-up, gain and minimum bend radius',
    'Conduit fill and jam ratio',
  ],
  cec: ['Guide to Canadian Electrical Code sections', 'Key CEC tables explained'],
  nec: ['Guide to NEC (NFPA 70) articles', 'Key NEC tables explained'],
  formulas: ['Searchable sheet of every formula in the kit'],
  symbols: ['Read and draw circuit diagram symbols'],
  autocad: ['AutoCAD Electrical 2027 quick guide', 'Title block walkthrough', 'Keyboard shortcuts'],
  textbook: [
    'Study guide for the Standard Textbook, Canadian Edition',
    'Cue cards for each unit',
    'Searchable textbook index',
  ],
  questions: ['Practice quizzes for each course'],
  habits: ['Good and bad habits for safety, lab work, math and study'],
  safety: ['PPE, arc flash and lockout from the IHSA manual'],
}
