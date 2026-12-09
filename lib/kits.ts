export const ROOT_DOMAIN = 'studbudapps.com'

export type Kit = {
  slug: string
  name: string
  icon: string
  body: string
  status: KitStatus
}

export type KitStatus = 'available' | 'coming-soon' | 'planned'

export const KIT_STATUS_LABEL: Record<KitStatus, string> = {
  available: 'Available now',
  'coming-soon': 'Coming soon',
  planned: 'Planned',
}

export const ELECTRICAL_KIT: Kit = {
  slug: 'electrical',
  name: 'Electrical Kit',
  icon: '/app-icon.png',
  body: "Ohm's law solver, resistor colour codes, CEC and NEC reference, schematic symbols, practice quizzes and safety notes.",
  status: 'available',
}

export const UPCOMING_KITS: Kit[] = [
  {
    slug: 'plumbing',
    name: 'Plumbing Kit',
    icon: '/kits/plumbing-kit.png',
    body: 'Pipe sizing, fixture units, drain slope and venting, with code references for the job.',
    status: 'coming-soon',
  },
  {
    slug: 'carpentry',
    name: 'Carpentry Kit',
    icon: '/kits/carpentry-kit.png',
    body: 'Stair and rafter calculators, span tables, board feet and fraction-friendly measurements.',
    status: 'planned',
  },
  {
    slug: 'hvac',
    name: 'HVAC Kit',
    icon: '/kits/hvac-kit.png',
    body: 'Heat load, duct sizing, airflow and refrigerant pressure–temperature charts.',
    status: 'planned',
  },
  {
    slug: 'welding',
    name: 'Welding Kit',
    icon: '/kits/welding-kit.png',
    body: 'Electrode and wire selection, joint symbols, heat settings and shop safety.',
    status: 'planned',
  },
  {
    slug: 'automotive',
    name: 'Automotive Kit',
    icon: '/kits/automotive-kit.png',
    body: 'Torque specs, tire and gear ratios, fluid capacities and diagnostic code lookups.',
    status: 'planned',
  },
  {
    slug: 'diesel',
    name: 'Heavy Duty & Diesel Kit',
    icon: '/kits/diesel-kit.png',
    body: 'Engine displacement, hydraulic pressure and flow, air brake checks and service intervals.',
    status: 'planned',
  },
  {
    slug: 'masonry',
    name: 'Concrete & Masonry Kit',
    icon: '/kits/masonry-kit.png',
    body: 'Concrete volume, block and brick counts, mortar mixes, rebar spacing and cure times.',
    status: 'planned',
  },
  {
    slug: 'millwright',
    name: 'Millwright Kit',
    icon: '/kits/millwright-kit.png',
    body: 'Shaft alignment, belt and pulley speeds, bearing fits, bolt torque and rigging loads.',
    status: 'planned',
  },
]

export const KIT_SUBDOMAINS = [ELECTRICAL_KIT.slug, ...UPCOMING_KITS.map((kit) => kit.slug)]

export function getUpcomingKit(slug: string) {
  return UPCOMING_KITS.find((kit) => kit.slug === slug)
}

export function kitUrl(slug: string) {
  return `https://${slug}.${ROOT_DOMAIN}`
}
