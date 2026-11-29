import { COURSES, type Course } from './questions'
import { APP_COURSES } from './questions-app'

export type QuestionCategory = {
  id: string
  label: string
  description: string
  courses: Course[]
}

const CORE_IDS = ['dc', 'magnetism', 'ac', 'machines', 'math', 'residential']

function unitNumber(id: string) {
  return Number(id.replace('unit-', ''))
}

const byId = (ids: string[]) => ids.map((id) => [...COURSES, ...APP_COURSES].find((c) => c.id === id)).filter(Boolean) as Course[]

export const QUESTION_CATEGORIES: QuestionCategory[] = [
  {
    id: 'safety',
    label: 'Safety & Habits',
    description: 'IHSA electrical safety and good work habits',
    courses: byId(['safety', 'habits']),
  },
  {
    id: 'core',
    label: 'Core Topics',
    description: 'Course-level reviews of the main subjects',
    courses: byId(CORE_IDS),
  },
  {
    id: 'tools',
    label: 'Tools & Reference',
    description: 'Colour code, schematic symbols and AutoCAD',
    courses: byId(['colour-code', 'symbols', 'autocad']),
  },
  {
    id: 'units',
    label: 'Textbook Units',
    description: 'Standard Textbook of Electricity, unit by unit',
    courses: COURSES.filter((c) => c.id.startsWith('unit-')).sort((a, b) => unitNumber(a.id) - unitNumber(b.id)),
  },
  {
    id: 'appendix',
    label: 'Appendices & Glossary',
    description: 'Formulas, Greek letters, metals and terms',
    courses: COURSES.filter((c) => c.id.startsWith('appendix-') || c.id.startsWith('glossary-')).sort((a, b) =>
      a.id.localeCompare(b.id),
    ),
  },
]

export const ALL_TOPICS: Course[] = QUESTION_CATEGORIES.flatMap((c) => c.courses)

export function courseLabel(course: Course) {
  return course.id.startsWith('unit-') ? `Unit ${unitNumber(course.id)} · ${course.title}` : course.title
}
