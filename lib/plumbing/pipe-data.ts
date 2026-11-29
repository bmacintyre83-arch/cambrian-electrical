/** Copper water tube dimensions in inches (ASTM B88). */
export const COPPER_TUBE = [
  { size: '1/2', od: 0.625, k: 0.527, l: 0.545, m: 0.569 },
  { size: '3/4', od: 0.875, k: 0.745, l: 0.785, m: 0.811 },
  { size: '1', od: 1.125, k: 0.995, l: 1.025, m: 1.055 },
  { size: '1 1/4', od: 1.375, k: 1.245, l: 1.265, m: 1.291 },
  { size: '1 1/2', od: 1.625, k: 1.481, l: 1.505, m: 1.527 },
  { size: '2', od: 2.125, k: 1.959, l: 1.985, m: 2.009 },
] as const

/** Schedule 40 PVC / ABS pipe, nominal OD and average ID in inches. */
export const SCH40_PIPE = [
  { size: '1/2', od: 0.84, id: 0.622 },
  { size: '3/4', od: 1.05, id: 0.824 },
  { size: '1', od: 1.315, id: 1.049 },
  { size: '1 1/4', od: 1.66, id: 1.38 },
  { size: '1 1/2', od: 1.9, id: 1.61 },
  { size: '2', od: 2.375, id: 2.067 },
  { size: '3', od: 3.5, id: 3.068 },
  { size: '4', od: 4.5, id: 4.026 },
  { size: '6', od: 6.625, id: 6.065 },
] as const

/** US gallons held per linear foot of pipe with the given inside diameter in inches. */
export function gallonsPerFoot(idInches: number) {
  return (Math.PI / 4) * idInches * idInches * 12 / 231
}

export const PIPE_ID_PRESETS = [
  ...COPPER_TUBE.map((t) => ({ value: `cu-l-${t.size}`, label: `${t.size}" copper, Type L`, id: t.l })),
  ...COPPER_TUBE.map((t) => ({ value: `cu-m-${t.size}`, label: `${t.size}" copper, Type M`, id: t.m })),
  ...SCH40_PIPE.map((p) => ({ value: `s40-${p.size}`, label: `${p.size}" Sch 40 PVC/ABS`, id: p.id })),
]
