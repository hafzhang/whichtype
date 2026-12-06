import { typeIds, type TypeId } from './types.ts';

export interface QuizOption {
  text: string;
  /** +3 points. */
  primary: TypeId;
  /** +1 point. */
  secondary: TypeId;
}

export interface QuizQuestion {
  slug: string;
  prompt: string;
  options: QuizOption[];
}

/**
 * 16 scenario questions, 4 options each. Every option awards +3 to one type
 * and +1 to another, so one full run always distributes exactly 64 points.
 * The 10 types each appear as a primary answer 6-7 times.
 */
export const questions: QuizQuestion[] = [
  {
    slug: 'compliment',
    prompt: 'A friend compliments you in front of the whole class. What is your first reaction?',
    options: [
      {
        text: 'Deflect it immediately: "It is not like I did it for you."',
        primary: 'tsundere',
        secondary: 'yandere',
      },
      {
        text: 'Smile, then quietly notice who else was listening.',
        primary: 'yandere',
        secondary: 'kuudere',
      },
      {
        text: 'Nod once, say "thanks," and change the subject.',
        primary: 'kuudere',
        secondary: 'dandere',
      },
      {
        text: 'Mumble something and study the floor tiles.',
        primary: 'dandere',
        secondary: 'tsundere',
      },
    ],
  },
  {
    slug: 'group-project',
    prompt: 'Your group project is falling apart two days before the deadline. You—',
    options: [
      {
        text: 'Rally everyone with snacks and a fresh plan.',
        primary: 'deredere',
        secondary: 'himedere',
      },
      {
        text: 'Take charge. Someone has to set the standard.',
        primary: 'himedere',
        secondary: 'kamidere',
      },
      {
        text: 'Rewrite the whole thing yourself and dare them to complain.',
        primary: 'kamidere',
        secondary: 'bakadere',
      },
      {
        text: 'Trip over a chair, make everyone laugh, then somehow fix it.',
        primary: 'bakadere',
        secondary: 'deredere',
      },
    ],
  },
  {
    slug: 'teasing',
    prompt: 'Someone keeps teasing you about your crush. You—',
    options: [
      {
        text: 'Tease them back twice as hard until they drop it.',
        primary: 'sadodere',
        secondary: 'mayadere',
      },
      {
        text: 'Play along with a cold stare until they get nervous.',
        primary: 'mayadere',
        secondary: 'tsundere',
      },
      {
        text: 'Deny it loudly. Too loudly.',
        primary: 'tsundere',
        secondary: 'yandere',
      },
      {
        text: 'Ask, very sweetly, exactly what they mean by that.',
        primary: 'yandere',
        secondary: 'sadodere',
      },
    ],
  },
  {
    slug: 'train-cry',
    prompt: 'A stranger starts crying on the train next to you.',
    options: [
      {
        text: 'Hand them tissues and sit nearby without a word.',
        primary: 'kuudere',
        secondary: 'dandere',
      },
      {
        text: 'Freeze, then quietly offer your seat.',
        primary: 'dandere',
        secondary: 'deredere',
      },
      {
        text: 'Ask if they want to talk. You are a good listener.',
        primary: 'deredere',
        secondary: 'himedere',
      },
      {
        text: 'Declare that everyone deserves a better day, with conviction.',
        primary: 'himedere',
        secondary: 'kuudere',
      },
    ],
  },
  {
    slug: 'team-lead',
    prompt: 'You are put in charge of a team for the first time.',
    options: [
      {
        text: 'Accept instantly. You have been ready for years.',
        primary: 'kamidere',
        secondary: 'bakadere',
      },
      {
        text: 'Accept, then ask someone to help you read the brief.',
        primary: 'bakadere',
        secondary: 'sadodere',
      },
      {
        text: 'Accept, then delegate the boring parts with a grin.',
        primary: 'sadodere',
        secondary: 'mayadere',
      },
      {
        text: "Accept, then quietly test everyone's loyalty for a week.",
        primary: 'mayadere',
        secondary: 'kamidere',
      },
    ],
  },
  {
    slug: 'birthday',
    prompt: 'Your closest friend forgot your birthday.',
    options: [
      {
        text: 'Say it is fine. Bring it up for the next three weeks.',
        primary: 'tsundere',
        secondary: 'kuudere',
      },
      {
        text: 'Say nothing. Notice it. Remember it.',
        primary: 'kuudere',
        secondary: 'deredere',
      },
      {
        text: 'Text them first. You were just happy to hear from them.',
        primary: 'deredere',
        secondary: 'kamidere',
      },
      {
        text: 'Inform them of the date, in case they need a reminder.',
        primary: 'kamidere',
        secondary: 'tsundere',
      },
    ],
  },
  {
    slug: 'party',
    prompt: 'At a party, you are most likely to be found—',
    options: [
      {
        text: 'Watching your favorite person from across the room.',
        primary: 'yandere',
        secondary: 'dandere',
      },
      {
        text: "In the kitchen with the host's cat.",
        primary: 'dandere',
        secondary: 'himedere',
      },
      {
        text: 'Holding court on the couch, drink in hand.',
        primary: 'himedere',
        secondary: 'bakadere',
      },
      {
        text: 'Starting a game nobody agreed to play.',
        primary: 'bakadere',
        secondary: 'yandere',
      },
    ],
  },
  {
    slug: 'insult',
    prompt: 'Someone insults your best friend to your face.',
    options: [
      {
        text: 'Smile, destroy them politely, and enjoy it.',
        primary: 'sadodere',
        secondary: 'mayadere',
      },
      {
        text: 'Get very quiet. That is the warning.',
        primary: 'mayadere',
        secondary: 'tsundere',
      },
      {
        text: 'Get loud immediately. Zero hesitation.',
        primary: 'tsundere',
        secondary: 'yandere',
      },
      {
        text: 'Ask for their name. Smile. Remember it.',
        primary: 'yandere',
        secondary: 'sadodere',
      },
    ],
  },
  {
    slug: 'we-need-to-talk',
    prompt: 'You get a text that just says "we need to talk."',
    options: [
      {
        text: 'Reply "ok" and calmly review your week.',
        primary: 'kuudere',
        secondary: 'deredere',
      },
      {
        text: 'Call immediately. You cannot leave them hanging.',
        primary: 'deredere',
        secondary: 'kamidere',
      },
      {
        text: 'Reply "about what?" You do not do suspense.',
        primary: 'kamidere',
        secondary: 'sadodere',
      },
      {
        text: 'Reply with a joke to see how they react.',
        primary: 'sadodere',
        secondary: 'kuudere',
      },
    ],
  },
  {
    slug: 'leftovers',
    prompt: 'Your roommate ate the leftovers you were saving.',
    options: [
      {
        text: 'Say nothing, then think about it all night.',
        primary: 'dandere',
        secondary: 'himedere',
      },
      {
        text: 'Explain, with dignity, why this cannot happen again.',
        primary: 'himedere',
        secondary: 'bakadere',
      },
      {
        text: 'Laugh it off, then eat their snacks by accident.',
        primary: 'bakadere',
        secondary: 'mayadere',
      },
      {
        text: 'Replace it with something they hate. Wait.',
        primary: 'mayadere',
        secondary: 'dandere',
      },
    ],
  },
  {
    slug: 'praise',
    prompt: 'You are praised for something you are secretly proud of.',
    options: [
      {
        text: 'Shrug: "It was nothing." Smile later, alone.',
        primary: 'tsundere',
        secondary: 'yandere',
      },
      {
        text: 'Thank them warmly and remember their exact words.',
        primary: 'yandere',
        secondary: 'kuudere',
      },
      {
        text: 'Accept it with a small nod. It matters more than you show.',
        primary: 'kuudere',
        secondary: 'dandere',
      },
      {
        text: 'Go red and change the subject.',
        primary: 'dandere',
        secondary: 'tsundere',
      },
    ],
  },
  {
    slug: 'stolen-idea',
    prompt: 'Your idea gets ignored, then praised when a coworker repeats it.',
    options: [
      {
        text: 'Let it go. The good idea won either way.',
        primary: 'deredere',
        secondary: 'himedere',
      },
      {
        text: 'Correct the record, politely but completely.',
        primary: 'himedere',
        secondary: 'kamidere',
      },
      {
        text: 'Say "that was my idea" and let the silence work.',
        primary: 'kamidere',
        secondary: 'bakadere',
      },
      {
        text: 'Congratulate them, then realize what just happened.',
        primary: 'bakadere',
        secondary: 'deredere',
      },
    ],
  },
  {
    slug: 'shy-newcomer',
    prompt: 'A new person joins your friend group and is painfully shy.',
    options: [
      {
        text: 'Tease them gently until they relax.',
        primary: 'sadodere',
        secondary: 'mayadere',
      },
      {
        text: 'Watch them for a while before you decide anything.',
        primary: 'mayadere',
        secondary: 'tsundere',
      },
      {
        text: 'Pretend not to care, then save them a seat.',
        primary: 'tsundere',
        secondary: 'kuudere',
      },
      {
        text: 'Talk to them one-on-one. Small groups are easier.',
        primary: 'kuudere',
        secondary: 'sadodere',
      },
    ],
  },
  {
    slug: 'mistake',
    prompt: 'You made a mistake that cost someone else time.',
    options: [
      {
        text: 'Apologize ten times in your head, then once out loud.',
        primary: 'dandere',
        secondary: 'deredere',
      },
      {
        text: 'Apologize openly and ask how to fix it.',
        primary: 'deredere',
        secondary: 'kamidere',
      },
      {
        text: 'Fix it first, then apologize. Actions come first.',
        primary: 'kamidere',
        secondary: 'bakadere',
      },
      {
        text: 'Apologize, then trip over the fix.',
        primary: 'bakadere',
        secondary: 'dandere',
      },
    ],
  },
  {
    slug: 'weekend',
    prompt: 'Your ideal weekend looks like—',
    options: [
      {
        text: 'One person, all day, no interruptions.',
        primary: 'yandere',
        secondary: 'himedere',
      },
      {
        text: 'Being treated like the main event.',
        primary: 'himedere',
        secondary: 'sadodere',
      },
      {
        text: 'Banter, games, and someone who can take a joke.',
        primary: 'sadodere',
        secondary: 'mayadere',
      },
      {
        text: 'A mystery to solve, alone, with the door locked.',
        primary: 'mayadere',
        secondary: 'yandere',
      },
    ],
  },
  {
    slug: 'trust',
    prompt: 'The moment you actually trust someone, you—',
    options: [
      {
        text: 'Get softer in tiny ways only they would notice.',
        primary: 'tsundere',
        secondary: 'kuudere',
      },
      {
        text: 'Tell them one true thing, then wait.',
        primary: 'kuudere',
        secondary: 'dandere',
      },
      {
        text: 'Become a completely different, louder person.',
        primary: 'dandere',
        secondary: 'deredere',
      },
      {
        text: 'Tell them everything, immediately, with diagrams.',
        primary: 'deredere',
        secondary: 'tsundere',
      },
    ],
  },
];

export const questionCount = questions.length;
export const totalPoints = questionCount * 4;

/**
 * Rebalance the +1 "wing" assignments after the authored data is loaded.
 * Types that own 7 primary options would otherwise collect more total points
 * than types that own 6, which skews random results. Each question still gives
 * four +1s, always to types that are not a primary option in that question.
 */
function rebalanceSecondaries(): void {
  const totalSecondarySlots = questions.length * 4;
  const primaryCounts = new Map<TypeId, number>();
  const secondaryCounts = new Map<TypeId, number>();

  for (const id of typeIds) {
    primaryCounts.set(id, 0);
    secondaryCounts.set(id, 0);
  }

  for (const question of questions) {
    for (const option of question.options) {
      primaryCounts.set(option.primary, (primaryCounts.get(option.primary) ?? 0) + 1);
    }
  }

  const target = (id: TypeId) =>
    (totalSecondarySlots / typeIds.length - (3 * (primaryCounts.get(id) ?? 0)) / 4) * 4;

  for (const question of questions) {
    const primaries = new Set(question.options.map((option) => option.primary));
    const candidates = typeIds
      .filter((id) => !primaries.has(id))
      .sort((a, b) => {
        const deficitA = target(a) - (secondaryCounts.get(a) ?? 0);
        const deficitB = target(b) - (secondaryCounts.get(b) ?? 0);
        if (deficitB !== deficitA) return deficitB - deficitA;
        return typeIds.indexOf(a) - typeIds.indexOf(b);
      });

    question.options.forEach((option, index) => {
      const id = candidates[index % candidates.length];
      option.secondary = id;
      secondaryCounts.set(id, (secondaryCounts.get(id) ?? 0) + 1);
    });
  }
}

rebalanceSecondaries();
