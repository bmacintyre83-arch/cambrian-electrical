'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'
import { formatEng } from '@/lib/electrical'
import { CalcError, evaluate, type AngleMode } from '@/lib/calc'
import { Panel, Readout } from './primitives'

type KeyKind = 'fn' | 'num' | 'op' | 'ctl' | 'eq'
type Key = { label: string; sup?: string; insert?: string; action?: 'del' | 'clear' | 'eval' | 'reciprocal'; kind: KeyKind; aria?: string }

const FUNCTION_KEYS: Key[] = [
  { label: 'sin', insert: 'sin(', kind: 'fn' },
  { label: 'cos', insert: 'cos(', kind: 'fn' },
  { label: 'tan', insert: 'tan(', kind: 'fn' },
  { label: '(', insert: '(', kind: 'fn' },
  { label: ')', insert: ')', kind: 'fn' },
  { label: 'sin', sup: '-1', insert: 'asin(', kind: 'fn', aria: 'inverse sine' },
  { label: 'cos', sup: '-1', insert: 'acos(', kind: 'fn', aria: 'inverse cosine' },
  { label: 'tan', sup: '-1', insert: 'atan(', kind: 'fn', aria: 'inverse tangent' },
  { label: 'x', sup: '2', insert: '^2', kind: 'fn', aria: 'square' },
  { label: 'x', sup: 'y', insert: '^', kind: 'fn', aria: 'power' },
  { label: 'ln', insert: 'ln(', kind: 'fn' },
  { label: 'log', insert: 'log(', kind: 'fn', aria: 'log base 10' },
  { label: '√', insert: '√(', kind: 'fn', aria: 'square root' },
  { label: '1/x', action: 'reciprocal', kind: 'fn', aria: 'reciprocal' },
  { label: 'n!', insert: '!', kind: 'fn', aria: 'factorial' },
  { label: 'π', insert: 'π', kind: 'fn', aria: 'pi' },
  { label: 'e', insert: 'e', kind: 'fn', aria: 'Euler number' },
  { label: 'EE', insert: 'E', kind: 'fn', aria: 'times ten to the power' },
  { label: 'Ans', insert: 'Ans', kind: 'fn', aria: 'previous answer' },
  { label: '|x|', insert: 'abs(', kind: 'fn', aria: 'absolute value' },
]

const MAIN_KEYS: Key[] = [
  { label: '7', insert: '7', kind: 'num' },
  { label: '8', insert: '8', kind: 'num' },
  { label: '9', insert: '9', kind: 'num' },
  { label: 'DEL', action: 'del', kind: 'ctl', aria: 'delete last character' },
  { label: 'AC', action: 'clear', kind: 'ctl', aria: 'clear all' },
  { label: '4', insert: '4', kind: 'num' },
  { label: '5', insert: '5', kind: 'num' },
  { label: '6', insert: '6', kind: 'num' },
  { label: '×', insert: '×', kind: 'op', aria: 'multiply' },
  { label: '÷', insert: '÷', kind: 'op', aria: 'divide' },
  { label: '1', insert: '1', kind: 'num' },
  { label: '2', insert: '2', kind: 'num' },
  { label: '3', insert: '3', kind: 'num' },
  { label: '+', insert: '+', kind: 'op', aria: 'plus' },
  { label: '−', insert: '−', kind: 'op', aria: 'minus' },
  { label: '0', insert: '0', kind: 'num' },
  { label: '.', insert: '.', kind: 'num', aria: 'decimal point' },
  { label: '(−)', insert: '−', kind: 'num', aria: 'negative' },
  { label: '=', action: 'eval', kind: 'eq', aria: 'equals' },
]

const KEY_STYLES: Record<KeyKind, string> = {
  fn: 'bg-muted/60 text-foreground hover:bg-muted font-mono text-sm',
  num: 'bg-background text-foreground hover:bg-muted/60 font-mono text-lg',
  op: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 font-mono text-lg',
  ctl: 'bg-destructive/15 text-destructive hover:bg-destructive/25 text-sm font-semibold',
  eq: 'col-span-2 bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-lg',
}

const EXAMPLES = [
  { label: 'Xc at 60 Hz, 10 µF', expr: '1÷(2π×60×10E−6)' },
  { label: 'XL at 60 Hz, 0.5 H', expr: '2π×60×0.5' },
  { label: 'Impedance, R=30 X=40', expr: '√(30^2+40^2)' },
  { label: 'Phase angle, X/R = 40/30', expr: 'atan(40÷30)' },
  { label: 'Three-phase I, 15 kW @ 600 V', expr: '15000÷(√(3)×600)' },
  { label: 'Power in dB, 50 W / 2 W', expr: '10log(50÷2)' },
]

type HistoryItem = { expr: string; result: number }

function decimal(n: number) {
  const abs = Math.abs(n)
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) return n.toExponential(8)
  return String(Number(n.toPrecision(12)))
}

function scientific(n: number) {
  return n.toExponential(4).replace(/e\+?/, ' × 10^')
}

export function ScientificCalculator() {
  const [expr, setExpr] = useState('')
  const [mode, setMode] = useState<AngleMode>('deg')
  const [ans, setAns] = useState(0)
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  let preview: number | null = null
  if (expr.trim()) {
    try {
      preview = evaluate(normalize(expr), mode, ans)
    } catch {
      preview = null
    }
  }

  function run() {
    if (!expr.trim()) return
    try {
      const value = evaluate(normalize(expr), mode, ans)
      setResult(value)
      setAns(value)
      setError(null)
      setHistory((h) => [{ expr, result: value }, ...h].slice(0, 8))
    } catch (err) {
      setError(err instanceof CalcError ? err.message : 'Check the expression syntax')
      setResult(null)
    }
  }

  function press(key: Key) {
    setError(null)
    if (key.action === 'eval') return run()
    if (key.action === 'clear') {
      setExpr('')
      setResult(null)
      return
    }
    if (key.action === 'del') {
      setResult(null)
      setExpr((e) => e.slice(0, -1))
      return
    }
    if (key.action === 'reciprocal') {
      setExpr((e) => (result !== null ? '1÷(Ans)' : e.trim() ? `1÷(${e})` : '1÷('))
      setResult(null)
      return
    }
    if (result !== null) {
      setResult(null)
      const insert = key.insert ?? ''
      const appliesToAnswer = key.kind === 'op' || insert.startsWith('^') || insert === '!' || insert === 'E'
      setExpr(appliesToAnswer ? `Ans${insert}` : insert)
    } else {
      setExpr((e) => e + key.insert)
    }
    inputRef.current?.focus({ preventScroll: true })
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    run()
  }

  const shown = result ?? preview

  return (
    <Panel
      title="Scientific calculator"
      description="Type an expression or use the keys. Supports trig (degrees or radians), logs, roots, powers, factorials, π, e, EE notation and Ans. Press Enter or = to evaluate."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border bg-background p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div role="radiogroup" aria-label="Angle mode" className="inline-flex rounded-md border bg-muted/50 p-0.5">
                {(['deg', 'rad'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={mode === m}
                    onClick={() => setMode(m)}
                    className={cn(
                      'rounded px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-colors',
                      mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">Ans = {decimal(ans)}</span>
            </div>
            <label htmlFor="sci-expr" className="sr-only">
              Expression
            </label>
            <input
              ref={inputRef}
              id="sci-expr"
              value={expr}
              onChange={(e) => {
                setExpr(e.target.value)
                setResult(null)
                setError(null)
              }}
              onKeyDown={onKeyDown}
              autoComplete="off"
              spellCheck={false}
              placeholder="e.g. 1÷(2π×60×10E−6)"
              className="w-full bg-transparent text-right font-mono text-xl outline-none placeholder:text-muted-foreground/50"
            />
            <output
              aria-live="polite"
              className={cn(
                'mt-2 block min-h-10 text-right font-mono text-3xl font-semibold tabular-nums',
                error ? 'text-base text-destructive' : result === null ? 'text-muted-foreground' : 'text-foreground',
              )}
            >
              {error ?? (shown === null ? '' : `${result === null ? '≈ ' : '= '}${decimal(shown)}`)}
            </output>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {FUNCTION_KEYS.map((k) => (
              <CalcKey key={k.label + (k.sup ?? '')} k={k} onPress={press} />
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {MAIN_KEYS.map((k) => (
              <CalcKey key={k.label + (k.sup ?? '')} k={k} onPress={press} />
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-5">
          <div className="grid gap-2">
            <Readout label="Scientific" value={shown === null ? '—' : scientific(shown)} />
            <Readout label="Engineering" value={shown === null ? '—' : formatEng(shown, '').trim()} />
          </div>

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Try an electrical example</h4>
            <ul className="flex flex-col gap-1">
              {EXAMPLES.map((ex) => (
                <li key={ex.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setExpr(ex.expr)
                      setResult(null)
                      setError(null)
                    }}
                    className="w-full rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {ex.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">History</h4>
            {history.length === 0 ? (
              <p className="text-sm text-muted-foreground">Calculations appear here. Click one to reuse it.</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {history.map((h, i) => (
                  <li key={`${h.expr}-${i}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setExpr(h.expr)
                        setResult(null)
                      }}
                      className="flex w-full flex-col items-end rounded-md px-2 py-1.5 font-mono transition-colors hover:bg-muted"
                    >
                      <span className="max-w-full truncate text-xs text-muted-foreground">{h.expr}</span>
                      <span className="text-sm font-semibold">{decimal(h.result)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </Panel>
  )
}

function normalize(expr: string) {
  return expr.replace(/sin⁻¹/g, 'asin').replace(/cos⁻¹/g, 'acos').replace(/tan⁻¹/g, 'atan')
}

function CalcKey({ k, onPress }: { k: Key; onPress: (k: Key) => void }) {
  return (
    <button
      type="button"
      aria-label={k.aria ?? k.label}
      onClick={() => onPress(k)}
      className={cn(
        'h-11 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:translate-y-px',
        KEY_STYLES[k.kind],
      )}
    >
      {k.label}
      {k.sup && <sup className="ml-px text-[0.65em]">{k.sup}</sup>}
    </button>
  )
}
