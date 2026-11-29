'use client'

import { useRef, useState } from 'react'
import { Check, ChevronDown, ChevronLeft, ChevronRight, ListTree, RotateCcw, Shuffle, X } from 'lucide-react'
import type { Course, StudyQuestion } from '@/lib/questions'
import { ALL_TOPICS, QUESTION_CATEGORIES, courseLabel } from '@/lib/question-categories'
import { cn } from '@/lib/utils'
import { TopicBrowser } from './topic-browser'

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

function QuestionCard({
  question,
  index,
  selected,
  onSelect,
}: {
  question: StudyQuestion
  index: number
  selected: number | undefined
  onSelect: (option: number) => void
}) {
  const answered = selected !== undefined
  const correct = selected === question.answer

  return (
    <li className="rounded-xl border bg-card p-5 shadow-sm">
      <fieldset disabled={answered} className="flex flex-col gap-4">
        <legend className="flex gap-3 text-pretty font-medium leading-relaxed">
          <span className="font-mono text-sm text-muted-foreground">{`Q${index + 1}`}</span>
          <span>{question.prompt}</span>
        </legend>

        <div className="grid gap-2 sm:grid-cols-2">
          {question.options.map((option, i) => {
            const isAnswer = i === question.answer
            const isPicked = i === selected
            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelect(i)}
                aria-pressed={isPicked}
                className={cn(
                  'flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
                  !answered && 'hover:border-primary hover:bg-muted',
                  answered && isAnswer && 'border-success bg-success/10',
                  answered && isPicked && !isAnswer && 'border-destructive bg-destructive/10',
                  answered && !isAnswer && !isPicked && 'opacity-60',
                )}
              >
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs',
                    answered && isAnswer && 'bg-success text-success-foreground',
                    answered && isPicked && !isAnswer && 'bg-destructive text-white',
                  )}
                >
                  {answered && isAnswer ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : answered && isPicked ? (
                    <X aria-hidden="true" className="size-3.5" />
                  ) : (
                    LETTERS[i]
                  )}
                </span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {answered && (
        <div
          role="status"
          className={cn(
            'mt-4 rounded-lg border-l-4 bg-muted/60 px-4 py-3 text-sm leading-relaxed',
            correct ? 'border-success' : 'border-destructive',
          )}
        >
          <p className="font-medium">{correct ? 'Correct' : `Not quite: the answer is ${LETTERS[question.answer]}`}</p>
          <p className="mt-1 text-muted-foreground">{question.explanation}</p>
        </div>
      )}
    </li>
  )
}

const MIX_SIZE = 20

function buildMix(categoryId: string | null): Course {
  const category = QUESTION_CATEGORIES.find((c) => c.id === categoryId)
  const pool = (category ? category.courses : ALL_TOPICS).flatMap((c) => c.questions)
  return {
    id: category ? `mix-${category.id}` : 'mix-all',
    title: category ? `Mixed review: ${category.label}` : 'Mixed review: all topics',
    description: `${Math.min(MIX_SIZE, pool.length)} random questions drawn from ${pool.length}. Shuffle for a new set.`,
    questions: shuffled(pool).slice(0, MIX_SIZE),
  }
}

export function StudyQuestions() {
  const [course, setCourse] = useState<Course>(ALL_TOPICS[0])
  const [order, setOrder] = useState<StudyQuestion[]>(ALL_TOPICS[0].questions)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [topicsOpen, setTopicsOpen] = useState(false)
  const quizTop = useRef<HTMLDivElement>(null)

  const answeredCount = order.filter((q) => answers[q.id] !== undefined).length
  const correctCount = order.filter((q) => answers[q.id] === q.answer).length
  const total = order.length

  const topicIndex = ALL_TOPICS.findIndex((c) => c.id === course.id)
  const prevTopic = topicIndex > 0 ? ALL_TOPICS[topicIndex - 1] : undefined
  const nextTopic = topicIndex >= 0 && topicIndex < ALL_TOPICS.length - 1 ? ALL_TOPICS[topicIndex + 1] : undefined
  const category = QUESTION_CATEGORIES.find((cat) => cat.courses.some((c) => c.id === course.id))

  const answeredFor = (id: string) =>
    ALL_TOPICS.find((c) => c.id === id)?.questions.filter((q) => answers[q.id] !== undefined).length ?? 0

  function open(next: Course) {
    setCourse(next)
    setOrder(next.questions)
    setTopicsOpen(false)
    requestAnimationFrame(() => quizTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  function selectCourse(id: string) {
    const next = ALL_TOPICS.find((c) => c.id === id)
    if (next) open(next)
  }

  function reset() {
    setAnswers((prev) => {
      const next = { ...prev }
      for (const q of order) delete next[q.id]
      return next
    })
  }

  function shuffle() {
    reset()
    if (course.id.startsWith('mix-')) {
      const mix = buildMix(course.id === 'mix-all' ? null : course.id.slice(4))
      setCourse(mix)
      setOrder(mix.questions)
    } else {
      setOrder(shuffled(course.questions))
    }
  }

  const browser = (
    <TopicBrowser activeId={course.id} answeredFor={answeredFor} onSelect={selectCourse} onMix={(id) => open(buildMix(id))} />
  )

  return (
    <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[18rem_minmax(0,1fr)] xl:items-start xl:gap-8">
      <aside aria-label="Question topics" className="hidden xl:sticky xl:top-6 xl:flex xl:max-h-[calc(100dvh-3rem)] xl:flex-col xl:overflow-y-auto xl:pb-2">
        {browser}
      </aside>

      <div className="flex flex-col gap-6 xl:hidden">
        <button
          type="button"
          aria-expanded={topicsOpen}
          aria-controls="mobile-topics"
          onClick={() => setTopicsOpen((v) => !v)}
          className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left shadow-sm"
        >
          <ListTree aria-hidden="true" className="size-5 shrink-0 text-primary" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-muted-foreground">{topicsOpen ? 'Choose a topic' : 'Topics'}</span>
            <span className="truncate text-sm font-medium">{courseLabel(course)}</span>
          </span>
          <ChevronDown aria-hidden="true" className={cn('size-4 shrink-0 transition-transform', topicsOpen && 'rotate-180')} />
        </button>
        {topicsOpen && <div id="mobile-topics">{browser}</div>}
      </div>

      <div ref={quizTop} className="flex scroll-mt-20 flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          {category && <p className="text-xs font-medium uppercase tracking-wide text-primary">{category.label}</p>}
          <h2 className="text-balance text-lg font-semibold tracking-tight">{courseLabel(course)}</h2>
          <p className="text-pretty text-sm text-muted-foreground">{course.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="font-mono text-2xl font-semibold tabular-nums" aria-live="polite">
              {`${correctCount}/${total}`}
            </span>
            <span className="text-xs text-muted-foreground">{`${answeredCount} answered`}</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={shuffle}
              className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
              aria-label="Shuffle questions"
              title="Shuffle questions"
            >
              <Shuffle aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={reset}
              className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
              aria-label="Reset answers"
              title="Reset answers"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="h-full bg-accent transition-all" style={{ width: `${(answeredCount / total) * 100}%` }} />
      </div>

      <ol className="flex flex-col gap-4">
        {order.map((q, i) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={i}
            selected={answers[q.id]}
            onSelect={(option) => setAnswers((prev) => ({ ...prev, [q.id]: option }))}
          />
        ))}
      </ol>

      {answeredCount === total && (
        <p role="status" className="rounded-xl border bg-card p-5 text-center text-sm">
          {`You scored ${correctCount} of ${total} (${Math.round((correctCount / total) * 100)}%). `}
          {correctCount === total ? 'Nice work.' : 'Review the explanations above, then shuffle and try again.'}
        </p>
      )}

      {topicIndex >= 0 && (
        <nav aria-label="Topic navigation" className="grid grid-cols-2 gap-3">
          {prevTopic ? (
            <button
              type="button"
              onClick={() => open(prevTopic)}
              className="flex items-center gap-2 rounded-xl border bg-card p-4 text-left hover:bg-muted"
            >
              <ChevronLeft aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs text-muted-foreground">Previous topic</span>
                <span className="truncate text-sm font-medium">{courseLabel(prevTopic)}</span>
              </span>
            </button>
          ) : (
            <span />
          )}
          {nextTopic && (
            <button
              type="button"
              onClick={() => open(nextTopic)}
              className="flex items-center justify-end gap-2 rounded-xl border bg-card p-4 text-right hover:bg-muted"
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-xs text-muted-foreground">Next topic</span>
                <span className="truncate text-sm font-medium">{courseLabel(nextTopic)}</span>
              </span>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </button>
          )}
        </nav>
      )}
      </div>
    </div>
  )
}
