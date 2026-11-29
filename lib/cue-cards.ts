import { STUDY_PARTS, type StudyTopic } from './delmar'

export type CueCard = {
  id: string
  kind: 'concept' | 'formula'
  front: string
  back: string
}

export type CueDeck = {
  topicId: string
  title: string
  part: string
  cards: CueCard[]
}

const VERB_SPLIT = / (is|are|means|equals) /

function conceptCard(text: string): Pick<CueCard, 'front' | 'back'> {
  const colon = text.indexOf(': ')
  if (colon > 2 && colon < 80) {
    return { front: text.slice(0, colon), back: text.slice(colon + 2) }
  }
  const verb = VERB_SPLIT.exec(text)
  if (verb && verb.index > 2 && verb.index < 70) {
    return { front: `${text.slice(0, verb.index)} ${verb[1]} …`, back: text }
  }
  const words = text.split(' ')
  const cut = Math.min(7, Math.ceil(words.length / 2))
  return { front: `${words.slice(0, cut).join(' ')} …`, back: text }
}

function formulaCard(text: string): Pick<CueCard, 'front' | 'back'> {
  const colon = text.indexOf(': ')
  if (colon > 1 && colon < 60) {
    return { front: `Formula: ${text.slice(0, colon)}`, back: text.slice(colon + 2) }
  }
  const eq = text.indexOf(' = ')
  if (eq > 0) {
    return { front: `${text.slice(0, eq)} = ?`, back: text }
  }
  return { front: 'Recall this formula', back: text }
}

function buildDeck(topic: StudyTopic, part: string): CueDeck {
  const cards: CueCard[] = [
    { id: `${topic.id}-summary`, kind: 'concept', front: `What is ${topic.title.replace(/^(Unit|Appendix) [\w]+ · /, '')} about?`, back: topic.summary },
    ...topic.concepts.map((c, i) => ({ id: `${topic.id}-c${i}`, kind: 'concept' as const, ...conceptCard(c) })),
    ...topic.formulas.map((f, i) => ({ id: `${topic.id}-f${i}`, kind: 'formula' as const, ...formulaCard(f) })),
  ]
  return { topicId: topic.id, title: topic.title, part, cards }
}

export const CUE_DECKS: CueDeck[] = STUDY_PARTS.flatMap((part) => part.topics.map((t) => buildDeck(t, part.title)))
