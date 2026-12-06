import { typeIds, types, type TypeId } from '../data/types.ts';
import { totalPoints, type QuizQuestion } from '../data/questions.ts';

export interface ScoreRow {
  id: TypeId;
  name: string;
  score: number;
  percent: number;
  color: string;
  colorAlt: string;
}

export interface QuestionGain {
  id: TypeId;
  points: number;
}

export interface QuestionBreakdown {
  slug: string;
  prompt: string;
  optionText: string;
  gains: QuestionGain[];
}

export interface QuizResult {
  scores: Record<TypeId, number>;
  rows: ScoreRow[];
  primary: ScoreRow;
  secondary: ScoreRow;
  total: number;
  breakdown: QuestionBreakdown[];
}

function emptyScores(): Record<TypeId, number> {
  const scores = {} as Record<TypeId, number>;
  for (const id of typeIds) scores[id] = 0;
  return scores;
}

/**
 * Turn raw answers (option index per question) into a deterministic result.
 * Every answer adds +3 to one type and +1 to another.
 */
export function scoreAnswers(questions: QuizQuestion[], answers: number[]): QuizResult {
  const scores = emptyScores();
  const lastGain = emptyScores();
  const breakdown: QuestionBreakdown[] = [];

  questions.forEach((question, index) => {
    const optionIndex = answers[index];
    const option = question.options[optionIndex];
    if (!option) return;
    scores[option.primary] += 3;
    scores[option.secondary] += 1;
    lastGain[option.primary] = index + 1;
    lastGain[option.secondary] = index + 1;
    breakdown.push({
      slug: question.slug,
      prompt: question.prompt,
      optionText: option.text,
      gains: [
        { id: option.primary, points: 3 },
        { id: option.secondary, points: 1 },
      ],
    });
  });

  return buildResult(scores, breakdown, questions.length * 4, lastGain);
}

/**
 * Build a renderable result from a score table. Percentages use the largest
 * remainder method so the ten values always add up to exactly 100.
 */
export function buildResult(
  rawScores: Record<TypeId, number>,
  breakdown: QuestionBreakdown[],
  expectedTotal = totalPoints,
  tieBreak?: Record<TypeId, number>,
): QuizResult {
  const scores = emptyScores();
  let sum = 0;
  for (const id of typeIds) {
    const value = Number(rawScores[id]);
    const safe = Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
    scores[id] = safe;
    sum += safe;
  }
  const denominator = sum > 0 ? sum : expectedTotal;

  const exact = typeIds.map((id) => ({
    id,
    value: (scores[id] / denominator) * 100,
  }));
  const percents = {} as Record<TypeId, number>;
  let assigned = 0;
  for (const item of exact) {
    percents[item.id] = Math.floor(item.value);
    assigned += percents[item.id];
  }
  if (sum > 0) {
    const remainder = Math.max(0, 100 - assigned);
    const leftovers = exact
      .slice()
      .sort((a, b) => (b.value % 1) - (a.value % 1))
      .slice(0, remainder);
    for (const item of leftovers) percents[item.id] += 1;
  }

  const rows: ScoreRow[] = types
    .map((type) => ({
      id: type.id,
      name: type.name,
      score: scores[type.id],
      percent: percents[type.id],
      color: type.color,
      colorAlt: type.colorAlt,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.percent !== a.percent) return b.percent - a.percent;
      const aLast = tieBreak?.[a.id] ?? 0;
      const bLast = tieBreak?.[b.id] ?? 0;
      if (bLast !== aLast) return bLast - aLast;
      return typeIds.indexOf(a.id) - typeIds.indexOf(b.id);
    });

  return {
    scores,
    rows,
    primary: rows[0],
    secondary: rows[1],
    total: sum,
    breakdown,
  };
}

export function encodeScores(scores: Record<TypeId, number>): string {
  return typeIds.map((id) => `${id}-${scores[id]}`).join('_');
}

export function decodeScores(value: string | null | undefined): Record<TypeId, number> | null {
  if (!value) return null;
  const scores = emptyScores();
  const seen = new Set<string>();
  for (const part of value.split('_')) {
    const dash = part.lastIndexOf('-');
    if (dash <= 0) return null;
    const id = part.slice(0, dash);
    const rawScore = part.slice(dash + 1);
    if (!typeIds.includes(id as TypeId)) return null;
    if (!/^\d{1,2}$/.test(rawScore)) return null;
    const score = Number(rawScore);
    if (score > 64) return null;
    scores[id as TypeId] = score;
    seen.add(id);
  }
  if (seen.size !== typeIds.length) return null;
  return scores;
}

export function encodeAnswers(answers: number[]): string {
  return answers.join('');
}

export function decodeAnswers(
  value: string | null | undefined,
  expectedCount: number,
): number[] | null {
  if (!value) return null;
  if (!/^[0-3]+$/.test(value)) return null;
  if (value.length !== expectedCount) return null;
  return value.split('').map((digit) => Number(digit));
}

export function parseAnswersParam(
  value: string | null,
  questions: QuizQuestion[],
): number[] | null {
  const answers = decodeAnswers(value, questions.length);
  if (!answers) return null;
  const valid = answers.every((answer, index) => Boolean(questions[index]?.options[answer]));
  return valid ? answers : null;
}
