export type WorkedExample = {
  problem: string
  steps: string[]
  answer: string
}

export const OHMS_PRACTICE: (WorkedExample & { formula: string })[] = [
  { formula: 'E = I × R', problem: 'A 48 Ω heater element draws 2.5 A. What is the applied voltage?', steps: ['E = I × R', 'E = 2.5 A × 48 Ω'], answer: 'E = 120 V' },
  { formula: 'E = P / I', problem: 'A 1500 W kettle draws 12.5 A. What voltage is it running on?', steps: ['E = P / I', 'E = 1500 W / 12.5 A'], answer: 'E = 120 V' },
  { formula: 'E = √(P × R)', problem: 'A 144 Ω lamp dissipates 100 W. What is the voltage across it?', steps: ['E = √(P × R)', 'E = √(100 × 144) = √14 400'], answer: 'E = 120 V' },
  { formula: 'I = E / R', problem: 'A 16 Ω load is connected to 240 V. What current flows?', steps: ['I = E / R', 'I = 240 V / 16 Ω'], answer: 'I = 15 A' },
  { formula: 'I = P / E', problem: 'An 1800 W space heater runs on 120 V. What current does it draw?', steps: ['I = P / E', 'I = 1800 W / 120 V'], answer: 'I = 15 A' },
  { formula: 'I = √(P / R)', problem: 'A 16 Ω resistor dissipates 400 W. What current flows through it?', steps: ['I = √(P / R)', 'I = √(400 / 16) = √25'], answer: 'I = 5 A' },
  { formula: 'R = E / I', problem: 'A lamp on 120 V draws 0.5 A. What is its hot resistance?', steps: ['R = E / I', 'R = 120 V / 0.5 A'], answer: 'R = 240 Ω' },
  { formula: 'R = E² / P', problem: 'A 4800 W, 240 V water-heater element. What is its resistance?', steps: ['R = E² / P', 'R = 240² / 4800 = 57 600 / 4800'], answer: 'R = 12 Ω' },
  { formula: 'R = P / I²', problem: 'A load uses 500 W while drawing 5 A. What is its resistance?', steps: ['R = P / I²', 'R = 500 / 5² = 500 / 25'], answer: 'R = 20 Ω' },
  { formula: 'P = E × I', problem: 'A motor on 120 V draws 8 A (assume unity power factor). What power does it use?', steps: ['P = E × I', 'P = 120 V × 8 A'], answer: 'P = 960 W' },
  { formula: 'P = I² × R', problem: '3 A flows through a 50 Ω resistor. How much power is turned into heat?', steps: ['P = I² × R', 'P = 3² × 50 = 9 × 50'], answer: 'P = 450 W' },
  { formula: 'P = E² / R', problem: 'A 240 Ω lamp is connected to 120 V. What is its wattage?', steps: ['P = E² / R', 'P = 120² / 240 = 14 400 / 240'], answer: 'P = 60 W' },
]

export const UNIT_EXAMPLES: Record<string, WorkedExample[]> = {
  safety: [
    {
      problem: 'A worker with wet hands (body resistance about 1000 Ω) contacts 120 V. How much current passes through the body?',
      steps: ['I = E / R', 'I = 120 V / 1000 Ω = 0.12 A'],
      answer: 'I = 120 mA, which is in the potentially fatal range of 0.1 A to 0.2 A',
    },
  ],
  atomic: [
    {
      problem: 'How many electrons make up a charge of 2 coulombs?',
      steps: ['1 C = 6.25 × 10¹⁸ electrons', 'Electrons = 2 × 6.25 × 10¹⁸'],
      answer: '1.25 × 10¹⁹ electrons',
    },
    {
      problem: 'Copper has atomic number 29. How many valence electrons does it have?',
      steps: ['Shell capacity = 2n²: 2, 8, 18, 32 …', 'Fill shells: 2 + 8 + 18 = 28, leaving 29 − 28 = 1'],
      answer: '1 valence electron, so copper is a good conductor',
    },
  ],
  ohms: [
    {
      problem: 'A 120 V lamp draws 0.5 A. Find its resistance and power.',
      steps: ['R = E / I = 120 / 0.5 = 240 Ω', 'P = E × I = 120 × 0.5 = 60 W'],
      answer: 'R = 240 Ω, P = 60 W',
    },
    {
      problem: 'A current of 2 A flows for 5 s. How much charge passed a point in the circuit?',
      steps: ['Q = I × t', 'Q = 2 A × 5 s'],
      answer: 'Q = 10 C',
    },
  ],
  static: [
    {
      problem: 'Two charges of 1 µC each are 0.1 m apart. What force acts between them? (k = 8.99 × 10⁹ N·m²/C²)',
      steps: ['F = k × q₁ × q₂ / d²', 'F = 8.99 × 10⁹ × (1 × 10⁻⁶)² / 0.1²', 'F = 8.99 × 10⁻³ / 0.01'],
      answer: 'F ≈ 0.899 N (repelling, since like charges repel)',
    },
  ],
  resistors: [
    {
      problem: 'A resistor is banded brown, black, red, gold. What are its value and tolerance range?',
      steps: ['Brown = 1, black = 0, red = × 100', 'R = 10 × 100 = 1000 Ω, gold = ±5%', '5% of 1000 = 50 Ω'],
      answer: '1 kΩ ±5%: anywhere from 950 Ω to 1050 Ω is in tolerance',
    },
  ],
  series: [
    {
      problem: '10 Ω, 20 Ω and 30 Ω resistors are in series on 120 V. Find RT, I, each voltage drop and PT.',
      steps: [
        'RT = 10 + 20 + 30 = 60 Ω',
        'I = E / RT = 120 / 60 = 2 A (same everywhere)',
        'E1 = 2 × 10 = 20 V, E2 = 2 × 20 = 40 V, E3 = 2 × 30 = 60 V',
        'Check: 20 + 40 + 60 = 120 V',
        'PT = E × I = 120 × 2 = 240 W',
      ],
      answer: 'RT = 60 Ω, I = 2 A, drops 20/40/60 V, PT = 240 W',
    },
  ],
  parallel: [
    {
      problem: '20 Ω, 30 Ω and 60 Ω resistors are in parallel on 120 V. Find each branch current, IT and RT.',
      steps: [
        'Voltage is the same across every branch: 120 V',
        'I1 = 120 / 20 = 6 A, I2 = 120 / 30 = 4 A, I3 = 120 / 60 = 2 A',
        'IT = 6 + 4 + 2 = 12 A',
        'RT = E / IT = 120 / 12 = 10 Ω',
        'Check: 1/RT = 1/20 + 1/30 + 1/60 = 6/60, RT = 10 Ω',
      ],
      answer: 'IT = 12 A, RT = 10 Ω (smaller than the smallest branch)',
    },
    {
      problem: 'Two resistors, 6 Ω and 12 Ω, are in parallel. Use product over sum.',
      steps: ['RT = (R1 × R2) / (R1 + R2)', 'RT = (6 × 12) / (6 + 12) = 72 / 18'],
      answer: 'RT = 4 Ω',
    },
  ],
  combination: [
    {
      problem: 'R1 = 10 Ω is in series with a parallel pair R2 = 30 Ω and R3 = 60 Ω. The source is 120 V. Find IT and every current and voltage.',
      steps: [
        'R2 ∥ R3 = (30 × 60) / 90 = 20 Ω',
        'RT = 10 + 20 = 30 Ω',
        'IT = 120 / 30 = 4 A',
        'E1 = 4 × 10 = 40 V, so E(parallel) = 120 − 40 = 80 V',
        'I2 = 80 / 30 = 2.67 A, I3 = 80 / 60 = 1.33 A (sum = 4 A)',
      ],
      answer: 'IT = 4 A, E1 = 40 V, E2 = E3 = 80 V',
    },
  ],
  theorems: [
    {
      problem: 'A 24 V source feeds R1 = 6 Ω in series, with R2 = 12 Ω across the output. Find the Thevenin equivalent and the current into a 4 Ω load.',
      steps: [
        'E_TH = 24 × 12 / (6 + 12) = 16 V (open-circuit voltage across R2)',
        'R_TH = 6 ∥ 12 = 72 / 18 = 4 Ω (source shorted)',
        'I_L = E_TH / (R_TH + R_L) = 16 / (4 + 4) = 2 A',
        'E_L = 2 × 4 = 8 V',
      ],
      answer: 'E_TH = 16 V, R_TH = 4 Ω, I_L = 2 A',
    },
    {
      problem: "Kirchhoff's voltage law: a 48 V loop has drops of 12 V and 20 V. What is the third drop?",
      steps: ['ΣE(drops) = E(source)', 'E3 = 48 − 12 − 20'],
      answer: 'E3 = 16 V',
    },
  ],
  meters: [
    {
      problem: 'A 1 mA, 100 Ω meter movement must read 0–1 A. What shunt resistance is needed?',
      steps: [
        'E(meter) = 0.001 × 100 = 0.1 V at full scale',
        'I(shunt) = 1 − 0.001 = 0.999 A',
        'R(shunt) = 0.1 / 0.999',
      ],
      answer: 'R(shunt) ≈ 0.1001 Ω',
    },
    {
      problem: 'The same movement must read 0–100 V. What multiplier resistor is needed?',
      steps: ['RT = E / I = 100 / 0.001 = 100 000 Ω', 'R(mult) = 100 000 − 100'],
      answer: 'R(mult) = 99 900 Ω',
    },
  ],
  'wire-tables': [
    {
      problem: 'What is the area in circular mils of a wire 0.064 in in diameter?',
      steps: ['0.064 in = 64 mil', 'CM = d² = 64²'],
      answer: '4096 CM',
    },
    {
      problem: 'A 2-wire #14 copper circuit (4110 CM) runs 100 ft one way and carries 12 A on 120 V. Find the voltage drop. (K = 10.4 Ω·CM/ft)',
      steps: [
        'Total length = 2 × 100 = 200 ft',
        'R = K × L / CM = 10.4 × 200 / 4110 = 0.506 Ω',
        'VD = I × R = 12 × 0.506 = 6.07 V',
        '% VD = 6.07 / 120 × 100',
      ],
      answer: 'VD ≈ 6.1 V, or about 5.1%',
    },
  ],
  'liquids-gases': [
    {
      problem: 'How much silver is plated by 2 A flowing for 1 hour? (silver: 0.001118 g per coulomb)',
      steps: ['Q = I × t = 2 × 3600 = 7200 C', 'Mass = 7200 × 0.001118'],
      answer: '≈ 8.05 g of silver',
    },
  ],
  batteries: [
    {
      problem: 'Six 2.1 V lead-acid cells are connected in series. What is the battery voltage?',
      steps: ['Series cells add voltage', 'E = 6 × 2.1'],
      answer: 'E = 12.6 V (capacity stays the same as one cell)',
    },
    {
      problem: 'A battery reads 12.6 V open-circuit and 12.0 V while supplying 20 A. Find its internal resistance.',
      steps: ['Drop inside the battery = 12.6 − 12.0 = 0.6 V', 'r = 0.6 / 20'],
      answer: 'r = 0.03 Ω',
    },
    {
      problem: 'How long will a 100 Ah battery supply a 5 A load?',
      steps: ['Time = Ah / I', 'Time = 100 / 5'],
      answer: '20 hours (ideal)',
    },
  ],
  magnetism: [
    {
      problem: 'A 500-turn coil carries 2 A. What is its magnetomotive force?',
      steps: ['mmf = N × I', 'mmf = 500 × 2'],
      answer: '1000 ampere-turns',
    },
  ],
  induction: [
    {
      problem: 'A 200-turn coil sees the flux change by 0.05 Wb in 0.1 s. What voltage is induced?',
      steps: ['E = N × ΔΦ / Δt', 'E = 200 × 0.05 / 0.1 = 200 × 0.5'],
      answer: 'E = 100 V',
    },
    {
      problem: 'A 0.2 m conductor moves at 10 m/s through a 0.5 T field. What voltage is induced?',
      steps: ['E = B × l × v', 'E = 0.5 × 0.2 × 10'],
      answer: 'E = 1 V',
    },
  ],
  'trig-vectors': [
    {
      problem: 'A right triangle has R = 30 Ω (adjacent) and X = 40 Ω (opposite). Find Z and θ.',
      steps: ['Z = √(R² + X²) = √(900 + 1600) = √2500', 'θ = tan⁻¹(X / R) = tan⁻¹(40 / 30) = tan⁻¹(1.333)'],
      answer: 'Z = 50 Ω, θ ≈ 53.13°',
    },
    {
      problem: 'A 100 V vector is at 30°. Find its horizontal and vertical components.',
      steps: ['Horizontal = 100 × cos 30° = 100 × 0.866', 'Vertical = 100 × sin 30° = 100 × 0.5'],
      answer: '86.6 V horizontal, 50 V vertical',
    },
  ],
  'ac-basics': [
    {
      problem: 'A 120 V RMS, 60 Hz supply. Find peak, peak-to-peak, average and the period.',
      steps: [
        'E(peak) = 1.414 × 120 = 169.7 V',
        'E(p-p) = 2 × 169.7 = 339.4 V',
        'E(avg) = 0.637 × 169.7 = 108.1 V',
        'T = 1 / f = 1 / 60 = 0.01667 s',
      ],
      answer: '169.7 V peak, 339.4 V p-p, 108.1 V avg, T = 16.67 ms',
    },
    {
      problem: 'What is the instantaneous voltage at 30° on a 169.7 V peak sine wave?',
      steps: ['e = E(peak) × sin θ', 'e = 169.7 × sin 30° = 169.7 × 0.5'],
      answer: 'e ≈ 84.9 V',
    },
  ],
  inductance: [
    {
      problem: 'A 0.5 H inductor is connected to 120 V, 60 Hz. Find XL and the current.',
      steps: ['XL = 2πfL = 2 × 3.1416 × 60 × 0.5 = 188.5 Ω', 'I = E / XL = 120 / 188.5'],
      answer: 'XL = 188.5 Ω, I ≈ 0.637 A',
    },
    {
      problem: 'Find the total of a 2 H and a 3 H inductor in series, then in parallel.',
      steps: ['Series: LT = 2 + 3 = 5 H', 'Parallel: LT = (2 × 3) / (2 + 3) = 6 / 5'],
      answer: 'Series 5 H, parallel 1.2 H',
    },
  ],
  'rl-series': [
    {
      problem: 'R = 30 Ω and XL = 40 Ω are in series on 120 V. Find Z, I, ER, EL, P, VARs, VA, PF and θ.',
      steps: [
        'Z = √(30² + 40²) = 50 Ω',
        'I = 120 / 50 = 2.4 A',
        'ER = 2.4 × 30 = 72 V, EL = 2.4 × 40 = 96 V',
        'P = I² × R = 2.4² × 30 = 172.8 W',
        'VARsL = I² × XL = 2.4² × 40 = 230.4 VAR',
        'VA = E × I = 120 × 2.4 = 288 VA',
        'PF = P / VA = 172.8 / 288 = 0.6, θ = cos⁻¹ 0.6',
      ],
      answer: 'Z = 50 Ω, I = 2.4 A, PF = 0.6 (60%), θ ≈ 53.13° lagging',
    },
  ],
  capacitance: [
    {
      problem: 'A 10 µF capacitor charges through 100 kΩ. Find the time constant and full-charge time.',
      steps: ['τ = R × C = 100 000 × 0.00001 = 1 s', 'Full charge ≈ 5τ'],
      answer: 'τ = 1 s, fully charged in about 5 s (63.2% after 1τ)',
    },
    {
      problem: 'Find the total capacitance of 10 µF and 15 µF in series, then in parallel.',
      steps: ['Series: CT = (10 × 15) / (10 + 15) = 150 / 25', 'Parallel: CT = 10 + 15'],
      answer: 'Series 6 µF, parallel 25 µF (opposite of resistors)',
    },
    {
      problem: 'How much charge is stored on a 10 µF capacitor at 100 V?',
      steps: ['Q = C × E', 'Q = 0.00001 × 100'],
      answer: 'Q = 0.001 C (1 mC)',
    },
  ],
  'capacitance-ac': [
    {
      problem: 'A 26.5 µF capacitor is connected to 120 V, 60 Hz. Find XC and the current.',
      steps: ['XC = 1 / (2πfC) = 1 / (2 × 3.1416 × 60 × 0.0000265)', 'XC = 1 / 0.00999 ≈ 100 Ω', 'I = 120 / 100'],
      answer: 'XC ≈ 100 Ω, I ≈ 1.2 A (current leads voltage by 90°)',
    },
  ],
  'rc-series': [
    {
      problem: 'R = 40 Ω and XC = 30 Ω are in series on 100 V. Find Z, I, ER, EC, P, VARs and PF.',
      steps: [
        'Z = √(40² + 30²) = 50 Ω',
        'I = 100 / 50 = 2 A',
        'ER = 2 × 40 = 80 V, EC = 2 × 30 = 60 V',
        'P = 2² × 40 = 160 W, VARsC = 2² × 30 = 120 VAR',
        'VA = 100 × 2 = 200 VA, PF = 160 / 200 = 0.8',
      ],
      answer: 'Z = 50 Ω, I = 2 A, PF = 0.8, θ ≈ 36.87° leading',
    },
  ],
  'rc-parallel': [
    {
      problem: 'R = 30 Ω and XC = 40 Ω are in parallel on 120 V. Find IR, IC, IT, Z and PF.',
      steps: [
        'IR = 120 / 30 = 4 A, IC = 120 / 40 = 3 A',
        'IT = √(4² + 3²) = 5 A',
        'Z = E / IT = 120 / 5 = 24 Ω',
        'PF = IR / IT = 4 / 5 = 0.8',
      ],
      answer: 'IT = 5 A, Z = 24 Ω, PF = 0.8, θ ≈ 36.87° leading',
    },
  ],
  'rlc-series': [
    {
      problem: 'R = 30 Ω, XL = 80 Ω and XC = 40 Ω are in series on 100 V. Find Z, I and each voltage drop.',
      steps: [
        'Net X = XL − XC = 80 − 40 = 40 Ω (inductive)',
        'Z = √(30² + 40²) = 50 Ω',
        'I = 100 / 50 = 2 A',
        'ER = 60 V, EL = 160 V, EC = 80 V',
        'PF = R / Z = 30 / 50 = 0.6',
      ],
      answer: 'Z = 50 Ω, I = 2 A. EL (160 V) is higher than the source voltage',
    },
    {
      problem: 'Find the resonant frequency of L = 10 mH and C = 10 µF.',
      steps: ['fr = 1 / (2π√(LC))', '√(0.01 × 0.00001) = √(1 × 10⁻⁷) = 3.162 × 10⁻⁴', 'fr = 1 / (6.2832 × 3.162 × 10⁻⁴)'],
      answer: 'fr ≈ 503 Hz',
    },
  ],
  'rlc-parallel': [
    {
      problem: 'On 120 V: R = 24 Ω, XL = 20 Ω and XC = 30 Ω are in parallel. Find IT, Z and PF.',
      steps: [
        'IR = 120 / 24 = 5 A, IL = 120 / 20 = 6 A, IC = 120 / 30 = 4 A',
        'Net IX = IL − IC = 2 A (inductive)',
        'IT = √(5² + 2²) = √29 = 5.39 A',
        'Z = 120 / 5.39 = 22.3 Ω',
        'PF = IR / IT = 5 / 5.39 = 0.928',
      ],
      answer: 'IT ≈ 5.39 A, Z ≈ 22.3 Ω, PF ≈ 92.8% lagging',
    },
  ],
  'surge-protection': [
    {
      problem: 'A 3000 A lightning surge enters a ground electrode. Compare the voltage rise for 25 Ω and 5 Ω grounding.',
      steps: ['E = I × R', '25 Ω: E = 3000 × 25 = 75 000 V', '5 Ω: E = 3000 × 5 = 15 000 V'],
      answer: 'A lower-resistance ground cuts the voltage rise from 75 kV to 15 kV',
    },
  ],
  rlc: [
    {
      problem: 'A series resonant circuit has XL = 500 Ω, R = 10 Ω, fr = 1000 Hz and a 2 V source. Find Q, EL and bandwidth.',
      steps: ['Q = XL / R = 500 / 10 = 50', 'EL = Q × E = 50 × 2 = 100 V', 'BW = fr / Q = 1000 / 50'],
      answer: 'Q = 50, EL = 100 V, BW = 20 Hz',
    },
  ],
  transformers: [
    {
      problem: 'A 480 V to 120 V transformer feeds a 12 Ω load. Find the turns ratio, IS, IP and VA.',
      steps: [
        'Ratio = 480 / 120 = 4 : 1 (step-down)',
        'IS = 120 / 12 = 10 A',
        'IP = IS / ratio = 10 / 4 = 2.5 A',
        'VA = 120 × 10 = 1200 VA (= 480 × 2.5)',
      ],
      answer: '4:1, IS = 10 A, IP = 2.5 A, 1.2 kVA',
    },
    {
      problem: 'The primary has 400 turns. How many turns are on the secondary?',
      steps: ['NP / NS = EP / ES', 'NS = 400 × 120 / 480'],
      answer: 'NS = 100 turns',
    },
  ],
  'three-phase': [
    {
      problem: 'A wye system has 208 V line to line. What is the phase voltage?',
      steps: ['E(phase) = E(line) / √3', 'E(phase) = 208 / 1.732'],
      answer: '≈ 120 V. In a wye, I(line) = I(phase)',
    },
    {
      problem: 'A balanced 208 V, 3-phase load draws 50 A at 0.9 PF. Find VA and true power.',
      steps: ['VA = √3 × EL × IL = 1.732 × 208 × 50 = 18 013 VA', 'P = VA × PF = 18 013 × 0.9'],
      answer: '≈ 18.0 kVA and 16.2 kW',
    },
    {
      problem: 'A delta load has 10 A in each phase. What is the line current?',
      steps: ['I(line) = √3 × I(phase)', 'I(line) = 1.732 × 10'],
      answer: '≈ 17.32 A. In a delta, E(line) = E(phase)',
    },
  ],
  'three-phase-xfmr': [
    {
      problem: 'A 75 kVA delta-wye bank steps 600 V down to 208Y/120 V. Find primary and secondary line currents.',
      steps: ['IL(primary) = 75 000 / (1.732 × 600) = 75 000 / 1039.2', 'IL(secondary) = 75 000 / (1.732 × 208) = 75 000 / 360.3'],
      answer: 'Primary ≈ 72.2 A, secondary ≈ 208.2 A',
    },
  ],
  'dc-machines': [
    {
      problem: 'A DC generator produces 250 V. Its armature resistance is 0.1 Ω and it delivers 100 A. Find terminal voltage and regulation.',
      steps: ['Terminal E = EG − (IA × RA) = 250 − (100 × 0.1) = 240 V', 'Regulation = (E(NL) − E(FL)) / E(FL) × 100 = (250 − 240) / 240 × 100'],
      answer: '240 V at the terminals, ≈ 4.17% regulation',
    },
  ],
  'dc-motors': [
    {
      problem: 'A 240 V DC motor has RA = 0.2 Ω and develops 230 V of CEMF. Find running and starting armature current.',
      steps: ['Running: IA = (E − CEMF) / RA = (240 − 230) / 0.2 = 50 A', 'Starting (CEMF = 0): IA = 240 / 0.2 = 1200 A'],
      answer: '50 A running, 1200 A at start, which is why starting resistors are used',
    },
    {
      problem: 'A 10 hp motor has an output of how many watts?',
      steps: ['1 hp = 746 W', 'P = 10 × 746'],
      answer: '7460 W output',
    },
  ],
  'three-phase-alternators': [
    {
      problem: 'A 4-pole alternator turns at 1800 rpm. What frequency does it produce?',
      steps: ['f = (P × S) / 120', 'f = (4 × 1800) / 120'],
      answer: 'f = 60 Hz',
    },
    {
      problem: 'How many poles are needed for 60 Hz at 3600 rpm?',
      steps: ['P = (120 × f) / S', 'P = (120 × 60) / 3600'],
      answer: '2 poles',
    },
  ],
  'three-phase-motors': [
    {
      problem: 'A 4-pole, 60 Hz induction motor runs at 1750 rpm. Find synchronous speed and slip.',
      steps: ['NS = 120f / P = 120 × 60 / 4 = 1800 rpm', 'Slip = (NS − NR) / NS × 100 = (1800 − 1750) / 1800 × 100'],
      answer: 'NS = 1800 rpm, slip ≈ 2.78%',
    },
    {
      problem: 'What full-load torque does a 10 hp motor develop at 1750 rpm?',
      steps: ['T (lb·ft) = (hp × 5252) / rpm', 'T = (10 × 5252) / 1750'],
      answer: 'T ≈ 30 lb·ft',
    },
  ],
  'single-phase-motors': [
    {
      problem: 'A 1 hp, 120 V motor is 75% efficient with a 0.8 PF. Estimate its line current.',
      steps: ['P(out) = 746 W', 'P(in) = 746 / 0.75 = 994.7 W', 'I = P(in) / (E × PF) = 994.7 / (120 × 0.8)'],
      answer: 'I ≈ 10.4 A',
    },
  ],
  'ac-motors': [
    {
      problem: 'A motor nameplate shows 28 A full-load current and a 1.15 service factor. Using the common 125% rule, find the minimum conductor ampacity and the overload setting.',
      steps: ['Conductor ampacity ≥ 1.25 × 28 = 35 A', 'Overload (SF ≥ 1.15) ≤ 1.25 × 28 = 35 A'],
      answer: '35 A for both. Confirm current multipliers and FLC tables in CEC Section 28',
    },
  ],
  harmonics: [
    {
      problem: 'What frequencies are the 3rd and 5th harmonics of 60 Hz?',
      steps: ['f(n) = n × 60 Hz', '3 × 60 = 180 Hz, 5 × 60 = 300 Hz'],
      answer: '180 Hz (triplen) and 300 Hz',
    },
    {
      problem: 'Each phase of a 3-phase, 4-wire system carries 20 A of 3rd-harmonic current. What 3rd-harmonic current is on the neutral?',
      steps: ['Triplen harmonics are in phase and add on the neutral', 'I(N) = 3 × 20'],
      answer: '60 A on the neutral, even with balanced phase loads',
    },
    {
      problem: 'The fundamental is 100 A, with 30 A of 3rd and 40 A of 5th harmonic. Find THD.',
      steps: ['Harmonic total = √(30² + 40²) = √2500 = 50 A', 'THD = 50 / 100 × 100'],
      answer: 'THD = 50%',
    },
  ],
  'appendix-a': [
    {
      problem: 'A 9-lead wye dual-voltage motor draws 14 A on 460 V. What will it draw on 230 V?',
      steps: ['Power is the same on both connections', 'Half the voltage requires double the current: 14 × 2'],
      answer: '28 A. Low voltage: 1-7, 2-8, 3-9 and 4-5-6 together. High voltage: 4-7, 5-8, 6-9',
    },
  ],
  'appendix-b': [
    {
      problem: 'A single-phase load draws 20 A at 240 V with a 0.85 PF. Find VA, watts and VARs.',
      steps: ['VA = E × I = 240 × 20 = 4800 VA', 'P = VA × PF = 4800 × 0.85 = 4080 W', 'VARs = √(VA² − P²) = √(4800² − 4080²) = √6 393 600'],
      answer: '4800 VA, 4080 W, ≈ 2529 VAR',
    },
  ],
  'appendix-c': [
    {
      problem: 'Using ρ (rho) for resistivity: find R of 100 m of copper with a 2.08 mm² cross-section. (ρ = 1.72 × 10⁻⁸ Ω·m)',
      steps: ['R = ρ × L / A', 'R = 1.72 × 10⁻⁸ × 100 / (2.08 × 10⁻⁶)'],
      answer: 'R ≈ 0.827 Ω',
    },
  ],
  'appendix-d': [
    {
      problem: 'A copper winding measures 10 Ω at 20 °C. What is its resistance at 75 °C? (α = 0.00393 per °C)',
      steps: ['R₂ = R₁ × [1 + α(T₂ − T₁)]', 'R₂ = 10 × [1 + 0.00393 × 55] = 10 × 1.216'],
      answer: 'R₂ ≈ 12.16 Ω',
    },
  ],
  'appendix-e': [
    {
      problem: 'Use scientific notation: 2.5 mA flows through 4.7 kΩ. Find the voltage.',
      steps: ['E = I × R = (2.5 × 10⁻³) × (4.7 × 10³)', 'Multiply coefficients: 2.5 × 4.7 = 11.75', 'Add exponents: 10⁻³ × 10³ = 10⁰'],
      answer: 'E = 1.175 × 10¹ = 11.75 V',
    },
    {
      problem: 'Find the current when 120 V is across 3.3 kΩ.',
      steps: ['I = (1.2 × 10²) / (3.3 × 10³)', '1.2 / 3.3 = 0.364, and 10² / 10³ = 10⁻¹', '0.364 × 10⁻¹ = 3.64 × 10⁻²'],
      answer: 'I = 3.64 × 10⁻² A = 36.4 mA',
    },
  ],
  semiconductors: [
    {
      problem: 'An LED (2 V, 20 mA) runs from 12 V. Size the series resistor and its wattage.',
      steps: ['E(R) = 12 − 2 = 10 V', 'R = 10 / 0.02 = 500 Ω', 'P = 10 × 0.02 = 0.2 W'],
      answer: 'Use about 500 Ω (510 Ω standard) rated ½ W for margin',
    },
  ],
}
