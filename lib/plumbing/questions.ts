export const LEVELS = [
  { id: 'student', label: 'Student' },
  { id: 'apprentice', label: 'Apprentice' },
  { id: 'journeyperson', label: 'Journeyperson' },
  { id: 'master', label: 'Master' },
] as const

export type LevelId = (typeof LEVELS)[number]['id']

export type Question = {
  level: LevelId
  prompt: string
  choices: string[]
  answer: number
  explain: string
}

export const QUESTIONS: Question[] = [
  {
    level: 'student',
    prompt: 'What is the main job of a fixture trap?',
    choices: ['Slow down drainage', 'Hold a water seal that blocks sewer gas', 'Catch hair and debris', 'Reduce water pressure'],
    answer: 1,
    explain: 'The water left in the trap seals the drain so sewer gas cannot enter the room.',
  },
  {
    level: 'student',
    prompt: 'What does DWV stand for?',
    choices: ['Domestic water valve', 'Drain, waste and vent', 'Direct water venting', 'Double wall vent'],
    answer: 1,
    explain: 'DWV is the drainage side of plumbing: drain, waste and vent piping.',
  },
  {
    level: 'student',
    prompt: 'Which copper water tube has the thickest wall?',
    choices: ['Type M', 'Type L', 'Type K', 'DWV'],
    answer: 2,
    explain: 'Type K is thickest, then L, then M. DWV copper is not rated for pressure.',
  },
  {
    level: 'student',
    prompt: 'A column of water 2.31 ft tall exerts about how much pressure at its base?',
    choices: ['0.433 psi', '1 psi', '2.31 psi', '10 psi'],
    answer: 1,
    explain: 'One psi lifts water 2.31 ft, and 1 ft of water exerts 0.433 psi.',
  },
  {
    level: 'student',
    prompt: 'A drain run of 20 ft at 1/4" per foot falls how much in total?',
    choices: ['2 1/2"', '4"', '5"', '8"'],
    answer: 2,
    explain: '20 ft × 1/4" = 5" of total fall.',
  },
  {
    level: 'student',
    prompt: 'Why does a drainage system need vents?',
    choices: [
      'To let water drain faster by adding pressure',
      'To let air in so traps are not siphoned and let gases out',
      'To cool hot water before it drains',
      'To keep rodents out of the sewer',
    ],
    answer: 1,
    explain: 'Air from the vent balances pressure in the drain so flowing water cannot pull the trap seal.',
  },
  {
    level: 'student',
    prompt: 'Black solvent-weld drain pipe is usually made of:',
    choices: ['PVC', 'ABS', 'PEX', 'CPVC'],
    answer: 1,
    explain: 'ABS is black; PVC DWV is usually white. Each needs its own cement.',
  },
  {
    level: 'apprentice',
    prompt: 'The travel multiplier for a 45° offset is:',
    choices: ['1.000', '1.155', '1.414', '2.613'],
    answer: 2,
    explain: 'Travel = offset ÷ sin 45° = offset × 1.414.',
  },
  {
    level: 'apprentice',
    prompt: 'A sanitary tee is correctly used to:',
    choices: [
      'Turn a vertical stack to a horizontal drain',
      'Join two horizontal drains lying flat',
      'Bring a horizontal branch into a vertical stack',
      'Connect a water heater',
    ],
    answer: 2,
    explain: 'Sanitary tees are for horizontal-to-vertical drainage. Use a wye or combo for the other changes.',
  },
  {
    level: 'apprentice',
    prompt: 'What is a wet vent?',
    choices: [
      'A vent that collects condensation',
      'A vent pipe that also carries drainage from other fixtures',
      'A vent below the flood level rim',
      'A vent that needs a trap primer',
    ],
    answer: 1,
    explain: 'A wet vent serves as a vent for some fixtures while carrying the drainage of others.',
  },
  {
    level: 'apprentice',
    prompt: 'Water at a fixture 60 ft above the main loses about how much static pressure?',
    choices: ['14 psi', '26 psi', '35 psi', '60 psi'],
    answer: 1,
    explain: '60 ft × 0.433 psi per ft ≈ 26 psi.',
  },
  {
    level: 'apprentice',
    prompt: 'Solder used on potable water lines must be:',
    choices: ['50/50 tin-lead', 'Lead-free', 'Silver brazing rod only', 'Any solder with flux'],
    answer: 1,
    explain: 'Lead-bearing solder has been banned on drinking water systems for decades. Use lead-free solder and flux.',
  },
  {
    level: 'apprentice',
    prompt: 'What does an air admittance valve do?',
    choices: [
      'Relieves positive pressure in the stack',
      'Lets air in under negative pressure and seals otherwise',
      'Replaces a trap',
      'Vents a water heater',
    ],
    answer: 1,
    explain: 'An AAV opens to admit air when the drain pulls a vacuum and closes to keep gas in. It does not relieve positive pressure.',
  },
  {
    level: 'apprentice',
    prompt: 'A dielectric union is installed between copper and steel to:',
    choices: ['Reduce noise', 'Slow galvanic corrosion', 'Allow expansion', 'Prevent backflow'],
    answer: 1,
    explain: 'The insulating gasket breaks the electrical path between unlike metals.',
  },
  {
    level: 'journeyperson',
    prompt: 'Which assembly gives the highest mechanical protection against both backpressure and backsiphonage?',
    choices: ['Atmospheric vacuum breaker', 'Double check valve assembly', 'Reduced pressure principle assembly', 'Hose bibb vacuum breaker'],
    answer: 2,
    explain: 'An RP assembly is used on high-hazard connections and handles both backpressure and backsiphonage.',
  },
  {
    level: 'journeyperson',
    prompt: 'An atmospheric vacuum breaker must not:',
    choices: ['Be installed above the highest outlet', 'Have a shut-off valve downstream', 'Protect irrigation', 'Be made of brass'],
    answer: 1,
    explain: 'An AVB cannot be under continuous pressure, so no valve may be installed downstream of it.',
  },
  {
    level: 'journeyperson',
    prompt: 'A standard water heater T&P valve opens at:',
    choices: ['100 psi or 180 °F', '125 psi or 200 °F', '150 psi or 210 °F', '200 psi or 250 °F'],
    answer: 2,
    explain: 'Residential T&P valves are typically rated to open at 150 psi or 210 °F.',
  },
  {
    level: 'journeyperson',
    prompt: 'A thermal expansion tank is needed when:',
    choices: [
      'The heater is electric',
      'A check valve, PRV or backflow device makes the system closed',
      'The house has PEX',
      'The heater is over 40 gallons',
    ],
    answer: 1,
    explain: 'In a closed system, expanding hot water has nowhere to go, so pressure rises until the T&P valve opens.',
  },
  {
    level: 'journeyperson',
    prompt: 'A 40,000 BTU/h heater at 80% efficiency with a 90 °F rise recovers about:',
    choices: ['32 GPH', '43 GPH', '53 GPH', '64 GPH'],
    answer: 1,
    explain: '40,000 × 0.8 ÷ (8.33 × 90) ≈ 42.7 GPH.',
  },
  {
    level: 'journeyperson',
    prompt: 'Storing hot water at 60 °C (140 °F) mainly helps control:',
    choices: ['Scale', 'Legionella bacteria', 'Water hammer', 'Tank corrosion'],
    answer: 1,
    explain: 'Legionella grows in warm water. Store hot, then temper it with a mixing valve to prevent scalds.',
  },
  {
    level: 'journeyperson',
    prompt: 'Under the IPC, a DWV air test is typically held at:',
    choices: ['1 psi for 5 minutes', '5 psi for 15 minutes', '50 psi for 15 minutes', '100 psi for 1 hour'],
    answer: 1,
    explain: 'The IPC air test for DWV is 5 psi held for 15 minutes. Check your code and the pipe maker before air testing plastic.',
  },
  {
    level: 'master',
    prompt: 'Under IPC Table 710.1(2), a 3" horizontal fixture branch can carry up to:',
    choices: ['6 DFU', '12 DFU', '20 DFU', '160 DFU'],
    answer: 2,
    explain: 'A 3" horizontal fixture branch is rated for 20 DFU, with no more than two water closets.',
  },
  {
    level: 'master',
    prompt: 'Which organization publishes the Uniform Plumbing Code?',
    choices: ['ICC', 'NRC', 'IAPMO', 'ASME'],
    answer: 2,
    explain: 'The UPC is published by IAPMO. The IPC is published by the ICC.',
  },
  {
    level: 'master',
    prompt: 'The National Plumbing Code of Canada becomes law when:',
    choices: [
      'It is published',
      'A province or territory adopts it',
      'A contractor signs it',
      'The NRC inspects a job',
    ],
    answer: 1,
    explain: 'The NPC is a model code. It applies once a province or territory adopts it, sometimes with changes.',
  },
  {
    level: 'master',
    prompt: 'A rolling offset has a 12" rise and a 9" roll. The true offset is:',
    choices: ['10 1/2"', '15"', '18"', '21"'],
    answer: 1,
    explain: '√(12² + 9²) = √225 = 15".',
  },
  {
    level: 'master',
    prompt: 'Before excavating for a sewer or water service, you must:',
    choices: ['Notify the neighbours', 'Request utility locates', 'Pressure test the main', 'Remove the meter'],
    answer: 1,
    explain: 'Call for locates before you dig, such as Ontario One Call or 811 in the US.',
  },
  {
    level: 'master',
    prompt: 'A cross-connection is:',
    choices: [
      'Any link between potable water and a possible source of contamination',
      'A tee in a drain line',
      'Two vents joined above the roof',
      'A loop in a hot water line',
    ],
    answer: 0,
    explain: 'Every cross-connection needs protection matched to its hazard, or must be removed.',
  },
]
