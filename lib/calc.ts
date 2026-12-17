export type AngleMode = 'deg' | 'rad'

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' | '!' | 'E' }
  | { type: 'lparen' }
  | { type: 'rparen' }

export class CalcError extends Error {}

const SYMBOL_MAP: Record<string, string> = {
  '×': '*',
  '·': '*',
  '÷': '/',
  '−': '-',
  '–': '-',
  '√': 'sqrt',
  'π': 'pi',
}

const KNOWN_NAMES = new Set([
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'sqrt', 'cbrt', 'abs', 'exp', 'pi', 'e', 'ans',
])

function tokenize(input: string): Token[] {
  const src = input.replace(/[×·÷−–√π]/g, (c) => {
    const mapped = SYMBOL_MAP[c]
    return /[a-z]/.test(mapped) ? ` ${mapped} ` : mapped
  })
  const tokens: Token[] = []
  let i = 0
  while (i < src.length) {
    const ch = src[i]
    if (/\s/.test(ch)) {
      i++
      continue
    }
    const num = src.slice(i).match(/^(\d+\.?\d*|\.\d+)(E[-+]?\d+)?/)
    if (num) {
      if (src[i + num[0].length] === '.') throw new CalcError('A number can only have one decimal point')
      tokens.push({ type: 'num', value: Number(num[0]) })
      i += num[0].length
      continue
    }
    const ident = src.slice(i).match(/^[A-Za-z]+/)
    if (ident) {
      let word = ident[0]
      // Uppercase E is the EE key (× 10^n), so split it out of runs like "AnsE" instead of reading it as Euler's e.
      if (word === 'E' || (!KNOWN_NAMES.has(word.toLowerCase()) && word.includes('E'))) {
        const cut = word.indexOf('E')
        if (cut === 0) {
          tokens.push({ type: 'op', value: 'E' })
          i++
          continue
        }
        word = word.slice(0, cut)
      }
      tokens.push({ type: 'ident', value: word.toLowerCase() })
      i += word.length
      continue
    }
    if ('+-*/^!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch as '+' })
      i++
      continue
    }
    if (ch === '(') tokens.push({ type: 'lparen' })
    else if (ch === ')') tokens.push({ type: 'rparen' })
    else throw new CalcError(`Unexpected "${ch}"`)
    i++
  }
  return tokens
}

function factorial(n: number) {
  if (!Number.isInteger(n) || n < 0) throw new CalcError('! needs a whole number ≥ 0')
  if (n > 170) return Infinity
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

export function evaluate(input: string, mode: AngleMode, ans = 0): number {
  const tokens = tokenize(input)
  if (tokens.length === 0) throw new CalcError('Empty expression')
  let pos = 0
  const toRad = (x: number) => (mode === 'deg' ? (x * Math.PI) / 180 : x)
  const fromRad = (x: number) => (mode === 'deg' ? (x * 180) / Math.PI : x)

  // Floating-point trig leaves residue like sin(180°) = 1.2e-16; snap that to an exact 0.
  const snap = (value: number, angle: number, offset = 0) =>
    Math.abs(value) < 1e-15 && (angle - offset) % (mode === 'deg' ? 180 : Math.PI) === 0 ? 0 : value

  const FUNCTIONS: Record<string, (x: number) => number> = {
    sin: (x) => snap(Math.sin(toRad(x)), x),
    cos: (x) => snap(Math.cos(toRad(x)), x, mode === 'deg' ? 90 : Math.PI / 2),
    tan: (x) => {
      if (mode === 'deg' && Math.abs(((x % 180) + 180) % 180 - 90) < 1e-12) throw new CalcError('tan is undefined here')
      return snap(Math.tan(toRad(x)), x)
    },
    asin: (x) => fromRad(Math.asin(x)),
    acos: (x) => fromRad(Math.acos(x)),
    atan: (x) => fromRad(Math.atan(x)),
    ln: Math.log,
    log: Math.log10,
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    abs: Math.abs,
    exp: Math.exp,
  }
  const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E, ans }

  const peek = () => tokens[pos]
  const isOp = (v: string) => {
    const t = peek()
    return t?.type === 'op' && t.value === v
  }

  function expression(): number {
    let value = term()
    while (isOp('+') || isOp('-')) {
      const op = (tokens[pos++] as { value: string }).value
      const rhs = term()
      value = op === '+' ? value + rhs : value - rhs
    }
    return value
  }

  function term(): number {
    let value = unary()
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (tokens[pos++] as { value: string }).value
        const rhs = unary()
        if (op === '/' && rhs === 0) throw new CalcError('Cannot divide by zero')
        value = op === '*' ? value * rhs : value / rhs
        continue
      }
      const t = peek()
      if (t && (t.type === 'num' || t.type === 'ident' || t.type === 'lparen')) {
        value *= unary()
        continue
      }
      return value
    }
  }

  function unary(): number {
    if (isOp('-')) {
      pos++
      return -unary()
    }
    if (isOp('+')) {
      pos++
      return unary()
    }
    return power()
  }

  function power(): number {
    const base = postfix()
    if (isOp('^')) {
      pos++
      return base ** unary()
    }
    return base
  }

  function postfix(): number {
    let value = isOp('E') ? 1 : primary()
    for (;;) {
      if (isOp('!')) {
        pos++
        value = factorial(value)
        continue
      }
      if (isOp('E')) {
        pos++
        let sign = 1
        if (isOp('-')) {
          pos++
          sign = -1
        } else if (isOp('+')) {
          pos++
        }
        const t = tokens[pos++]
        if (t?.type !== 'num') throw new CalcError('EE needs a power of ten, e.g. 2E3')
        value *= 10 ** (sign * t.value)
        continue
      }
      return value
    }
  }

  function primary(): number {
    const t = tokens[pos++]
    if (!t) throw new CalcError('Expression is incomplete')
    if (t.type === 'num') return t.value
    if (t.type === 'lparen') {
      const value = expression()
      if (peek()?.type === 'rparen') pos++
      return value
    }
    if (t.type === 'ident') {
      if (t.value in FUNCTIONS) {
        const arg = peek()?.type === 'lparen' ? primary() : power()
        return FUNCTIONS[t.value](arg)
      }
      if (t.value in CONSTANTS) return CONSTANTS[t.value]
      throw new CalcError(`Unknown name "${t.value}"`)
    }
    throw new CalcError('Unexpected symbol')
  }

  const result = expression()
  if (pos < tokens.length) throw new CalcError('Check the expression syntax')
  if (Number.isNaN(result)) throw new CalcError('Result is undefined')
  return Object.is(result, -0) ? 0 : result
}
