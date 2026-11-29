const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()

export const SITE_URL = productionHost ? `https://${productionHost}` : 'http://localhost:3000'

export const SITE_NAME = 'Electrical Kit™'

export const SITE_TAGLINE = "The electrician's pocket toolkit"

export const SITE_DESCRIPTION =
  "Ohm's law solver, resistor colour codes, CEC and NEC reference, schematic symbols, practice quizzes and safety notes for electrical apprentices, students and electricians. Works offline on Android and Windows."

export const SITE_KEYWORDS = [
  'electrician app',
  'electrical calculator',
  "Ohm's law calculator",
  'resistor colour code',
  'resistor color code',
  'electrical apprentice',
  'electrical study guide',
  'Canadian Electrical Code',
  'CEC reference',
  'NEC reference',
  'schematic symbols',
  'box fill calculator',
  'voltage drop calculator',
  'three-phase power',
  'electrical exam practice',
  'Red Seal electrician',
]
