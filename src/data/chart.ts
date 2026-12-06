import type { TypeId } from './types.ts';

/**
 * Concise, original one-liners for the side-by-side comparison chart on
 * /dere-types/chart/. Deliberately shorter and differently phrased than the
 * full definition pages, so the chart does not duplicate their content.
 */
export interface ChartRow {
  id: TypeId;
  /** The prefix the word is built from. */
  prefix: string;
  /** What the type looks like on the surface. */
  surface: string;
  /** What is actually driving the surface. */
  underneath: string;
  /** The single fastest tell. */
  tell: string;
}

export const chartRows: ChartRow[] = [
  {
    id: 'tsundere',
    prefix: 'tsun-tsun · spiky',
    surface: 'Sharp, defensive, refuses to admit caring.',
    underneath: 'Fear of being seen and rejected before they are ready.',
    tell: 'Does the favor, then denies doing it for you.',
  },
  {
    id: 'yandere',
    prefix: 'yanderu · sick at heart',
    surface: 'Warm, attentive, focused to a fault on one person.',
    underneath: 'Fear of losing the connection, so intensity keeps rising.',
    tell: 'Notices a small change in your mood before you mention it.',
  },
  {
    id: 'kuudere',
    prefix: 'kuuru · cool',
    surface: 'Quiet, even, low emotional display in a crowd.',
    underneath: 'Warmth is rationed, not missing; trust earns the volume.',
    tell: 'Answers in three words and remembers every word you said.',
  },
  {
    id: 'dandere',
    prefix: 'danmari · silent',
    surface: 'Fades into the background, speaks softly in groups.',
    underneath: 'Feels a lot, broadcasts little; safety unlocks the words.',
    tell: 'Opens up the moment the group shrinks to two people.',
  },
  {
    id: 'deredere',
    prefix: 'dere-dere · openly affectionate',
    surface: 'Easy warmth, quick compliments, visibly kind.',
    underneath: 'Leads with trust and chooses openness on purpose.',
    tell: 'Says “I missed you” without checking the room first.',
  },
  {
    id: 'himedere',
    prefix: 'hime · princess',
    surface: 'High standards, expects effort, notices when it is missing.',
    underneath: 'The demand tests whether you will take them seriously.',
    tell: 'Melts at a specific, sincere compliment that took effort.',
  },
  {
    id: 'kamidere',
    prefix: 'kami · god',
    surface: 'Decisive, unhedged, speaks in conclusions.',
    underneath: 'Certainty is both armor and engine; doubt feels like collapse.',
    tell: 'Takes charge before anyone has actually voted.',
  },
  {
    id: 'bakadere',
    prefix: 'baka · fool',
    surface: 'Clumsy, unfiltered, accidentally the funniest one present.',
    underneath: 'Warmth without strategy; honesty lands harder than polish.',
    tell: 'Says the quiet part out loud, then means it.',
  },
  {
    id: 'sadodere',
    prefix: 'sado · playful edge',
    surface: 'Teasing, bantering, finds the reaction on purpose.',
    underneath: 'Provocation is low-risk intimacy; the grin is the tell.',
    tell: 'Deflects a sincere moment with a joke, then defends you anyway.',
  },
  {
    id: 'mayadere',
    prefix: 'maya · illusion',
    surface: 'Cold, skeptical, hard to impress at first.',
    underneath: 'Hostility is a filter; earned respect flips into loyalty.',
    tell: 'Tests you for too long, then becomes your most reliable ally.',
  },
];
