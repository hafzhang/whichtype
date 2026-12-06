import type { TypeId } from './types.ts';

export interface CompareRow {
  label: string;
  a: string;
  b: string;
}

export interface CompareSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { lead: string; text: string }[];
}

export interface CompareFaq {
  question: string;
  answer: string;
}

export interface ComparePair {
  slug: string;
  a: TypeId;
  b: TypeId;
  title: string;
  description: string;
  headline: string;
  intro: string;
  cards: { a: string; b: string };
  rows: CompareRow[];
  sections: CompareSection[];
  faq: CompareFaq[];
}

export const comparePairs: ComparePair[] = [
  {
    slug: 'tsundere-vs-yandere',
    a: 'tsundere',
    b: 'yandere',
    title: "Tsundere vs Yandere: What's the Difference? | Whichtype",
    description:
      'Tsundere hides warmth behind a prickly surface. Yandere leads with warmth and escalates. A clear comparison of behavior, motives, overlap and what each type looks like under pressure.',
    headline:
      'Tsundere vs yandere: the difference is where the intensity goes',
    intro:
      'Both types are defined by a gap between the surface and the attachment. Tsundere hides warmth behind denial. Yandere starts with warmth and turns the dial past the point where most people would stop. That single difference explains almost everything else.',
    cards: {
      a: 'The tension is internal: they feel something and refuse to admit it. The sharpness is a shield, and the loyalty is real but hard to extract.',
      b: 'The tension is external: the affection is visible immediately, and the intensity keeps rising. The risk is not denial but escalation.',
    },
    rows: [
      { label: 'First impression', a: 'Prickly, competitive, dismissive.', b: 'Warm, attentive, almost too focused.' },
      { label: 'What drives it', a: 'Fear of being seen and rejected.', b: 'Fear of losing the connection.' },
      { label: 'How affection shows', a: 'Favors, fixing things, remembering details.', b: 'Constant attention, protection, tracking small changes.' },
      { label: 'Under pressure', a: 'Gets louder and more defensive.', b: 'Gets quieter, then more intense.' },
      { label: 'Signature line', a: '“It’s not like I did it for you.”', b: '“I know everything about you.”' },
      { label: 'Main risk', a: 'Wounding someone while feeling deeply.', b: 'Confusing control with care.' },
    ],
    sections: [
      {
        heading: 'How to tell them apart in practice',
        bullets: [
          { lead: 'Watch the direction of the gap.', text: 'A tsundere is warmer in private than in public. A yandere is intense in both, just more obvious in private.' },
          { lead: 'Listen to what they deny.', text: 'A tsundere denies feelings. A yandere rarely denies anything; they may describe the relationship as more advanced than it is.' },
          { lead: 'Check what happens after a boundary.', text: 'A healthy tsundere grumbles and adjusts. A yandere may treat the boundary as a problem to solve.' },
        ],
      },
      {
        heading: 'Can you be both?',
        paragraphs: [
          'Yes. In fiction, the combination is a standard arc: a character denies the feeling for twenty episodes, then becomes dangerously devoted once it is acknowledged. In the Whichtype scoring, that shows up as a high tsundere score with a yandere wing — or the reverse, depending on which behavior dominates your answers.',
          'The labels are descriptive, not diagnostic. Use them to name a pattern you recognize, then let the specific person correct the label.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a tsundere always angry?',
        answer:
          'No. The tsundere pattern is defensiveness, not constant anger. The sharpness is a way to avoid admitting affection, and it usually drops once trust is established. A character who is simply rude all the time is not necessarily tsundere.',
      },
      {
        question: 'Can someone be both tsundere and yandere?',
        answer:
          'Yes, and the combination is common in fiction. A character can deny their feelings in public (tsundere) while becoming intense or possessive once attached (yandere). The types describe behaviors, so they overlap more often than the labels suggest.',
      },
      {
        question: 'Which one is more dangerous?',
        answer:
          'Yandere is the archetype associated with obsessive and harmful behavior, while tsundere is associated with emotional denial. Both are fiction-first labels. If real behavior becomes controlling or threatening, the useful frame is safety, not anime taxonomy.',
      },
    ],
  },
  {
    slug: 'tsundere-vs-kuudere',
    a: 'tsundere',
    b: 'kuudere',
    title: "Tsundere vs Kuudere: What's the Difference? | Whichtype",
    description:
      'A tsundere denies the warmth; a kuudere simply keeps it quiet. Compare their first impressions, motives, tells and how each behaves under pressure.',
    headline:
      'Tsundere vs kuudere: one hides warmth, the other just keeps it quiet',
    intro:
      'Both can look reserved from the outside, but the engine is different. A tsundere is actively defending against being seen. A kuudere is not defending anything — the calm is the baseline, and warmth arrives quietly once trust exists.',
    cards: {
      a: 'The spike is reactive: they feel something, then work to keep it off the record. Warmth shows up in favors and denials.',
      b: 'The calm is constant: low display, steady attention. Warmth shows up in consistency, not in volume.',
    },
    rows: [
      { label: 'First impression', a: 'Prickly and reactive.', b: 'Composed and low-key.' },
      { label: 'What drives the surface', a: 'Fear of being seen.', b: 'A naturally low emotional volume.' },
      { label: 'How affection shows', a: 'Favors, then denial.', b: 'Quiet consistency and remembered details.' },
      { label: 'Under pressure', a: 'Gets sharper and louder.', b: 'Gets terser and withdraws.' },
      { label: 'What they deny', a: 'The feeling itself.', b: 'Nothing — they just do not broadcast it.' },
      { label: 'Main risk', a: 'Pushing people away before trust forms.', b: 'Being read as cold or uninterested.' },
    ],
    sections: [
      {
        heading: 'How to tell them apart in practice',
        bullets: [
          { lead: 'Watch the spike.', text: 'A tsundere reacts first and softens later. A kuudere usually does not spike at all.' },
          { lead: 'Compare public and private.', text: 'A tsundere is warmer in private and denies the difference. A kuudere is steady in both, just slightly more open alone.' },
          { lead: 'Listen for contradiction.', text: 'A tsundere says the opposite of what they mean. A kuudere says little and means all of it.' },
        ],
      },
      {
        heading: 'Can you be both?',
        paragraphs: [
          'Yes. The most common mix is a tsundere primary with a kuudere wing: the defensiveness is loud, but the baseline is quiet and self-contained.',
          'In fiction, a tsundere often reads as kuudere to strangers, because the first few scenes only show the calm surface. The test separates them by what happens after trust, not by how loud someone is.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a kuudere just shy?',
        answer:
          'No. Shyness is anxiety about being judged, while kuudere describes a low default level of expression. A kuudere can be confident and still say very little.',
      },
      {
        question: 'Is a tsundere always loud?',
        answer:
          'No. Quiet tsunderes exist. The reliable tell is contradiction — doing something caring and then denying it — not volume.',
      },
      {
        question: 'Can someone be both?',
        answer:
          'Yes. A high tsundere score with a kuudere wing is common, and fiction uses the combination often: a sharp surface over a restrained, steady baseline.',
      },
    ],
  },
  {
    slug: 'yandere-vs-kuudere',
    a: 'yandere',
    b: 'kuudere',
    title: "Yandere vs Kuudere: What's the Difference? | Whichtype",
    description:
      'A yandere makes attachment impossible to miss; a kuudere keeps it easy to miss. Compare their signals, motives and behavior under pressure.',
    headline: 'Yandere vs kuudere: maximum signal versus minimum signal',
    intro:
      'These two sit at opposite ends of expression. A yandere makes the attachment impossible to miss; a kuudere makes it easy to miss on purpose. Neither is about the amount of feeling — it is about how much of it reaches the surface.',
    cards: {
      a: 'Intensity is the medium: attention, protection and focus all point at one person, and the dial keeps rising.',
      b: 'Restraint is the medium: the feeling is real, but the display stays level until trust is established.',
    },
    rows: [
      { label: 'First impression', a: 'Intense and focused.', b: 'Calm and reserved.' },
      { label: 'What drives it', a: 'Fear of losing the bond.', b: 'Trust is rationed, not absent.' },
      { label: 'How affection shows', a: 'Constant attention and protection.', b: 'Small consistent acts and remembered details.' },
      { label: 'Under pressure', a: 'Escalates and narrows focus.', b: 'Goes quiet and stays functional.' },
      { label: 'What others notice', a: 'The intensity.', b: 'The calm.' },
      { label: 'Main risk', a: 'Control mistaken for care.', b: 'Warmth mistaken for distance.' },
    ],
    sections: [
      {
        heading: 'How to tell them apart in practice',
        bullets: [
          { lead: 'Watch the volume curve.', text: 'A yandere escalates over time. A kuudere stays level and opens in small increments.' },
          { lead: 'Watch the focus.', text: 'A yandere narrows onto one person. A kuudere stays even across a small trusted circle.' },
          { lead: 'Watch the boundary response.', text: 'A healthy yandere struggles to accept a boundary. A kuudere may accept it too quietly, then say nothing for a while.' },
        ],
      },
      {
        heading: 'Can you be both?',
        paragraphs: [
          'Yes, though it usually shows up as layers rather than a blend: a kuudere surface over a yandere attachment, or a yandere intensity aimed only at one person while staying flat with everyone else.',
          'The test reports a primary and a wing, which is a more honest way to describe that split than picking one label.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a kuudere cold?',
        answer:
          'No. Kuudere means low expression, not low feeling. The warmth is usually obvious to the one person they trust.',
      },
      {
        question: 'Can a kuudere become a yandere?',
        answer:
          'The labels describe patterns, not fixed states. A quiet person can become intensely attached, and fiction uses that turn often.',
      },
      {
        question: 'Which type is more intense?',
        answer:
          'Yandere is more visible and more associated with escalation. Kuudere intensity is internal, which makes it easy to underestimate.',
      },
    ],
  },
  {
    slug: 'tsundere-vs-deredere',
    a: 'tsundere',
    b: 'deredere',
    title: "Tsundere vs Deredere: What's the Difference? | Whichtype",
    description:
      'A tsundere works to keep affection off the record; a deredere puts it on the record immediately. Compare their motives, tells and blind spots.',
    headline: 'Tsundere vs deredere: denial versus open affection',
    intro:
      'These two are defined by opposite strategies. A tsundere feels the warmth and works to keep it off the record. A deredere puts it on the record immediately. Both can be equally loyal — they just disagree about whether affection should be visible.',
    cards: {
      a: 'Warmth is present and denied. The sharpness buys time before the feeling has to be admitted.',
      b: 'Warmth is present and stated. Openness is the default, not a reward for good behavior.',
    },
    rows: [
      { label: 'First impression', a: 'Defensive and sharp.', b: 'Open and warm.' },
      { label: 'What drives the surface', a: 'Fear of rejection.', b: 'A trust-first habit.' },
      { label: 'How affection shows', a: 'Favors followed by denial.', b: 'Direct words and visible gestures.' },
      { label: 'Under pressure', a: 'Gets sharper.', b: 'Gets more openly hurt or more caring.' },
      { label: 'What they need', a: 'Time and safety.', b: 'Reciprocity and honesty.' },
      { label: 'Main risk', a: 'Sending the wrong signal.', b: 'Overwhelming someone who needs space.' },
    ],
    sections: [
      {
        heading: 'How to tell them apart in practice',
        bullets: [
          { lead: 'Watch the direction of the denial.', text: 'A tsundere actively contradicts their own kindness. A deredere never denies it.' },
          { lead: 'Watch who sets the pace.', text: 'A tsundere needs the other person to move first. A deredere usually moves first and then checks.' },
          { lead: 'Watch the recovery.', text: 'After a conflict, a tsundere sulks and returns with a favor. A deredere says the feeling out loud and repairs directly.' },
        ],
      },
      {
        heading: 'Can you be both?',
        paragraphs: [
          'Yes, and it is one of the most common arcs in fiction: a tsundere who eventually warms into open affection. In the test it shows up as a tsundere primary with a deredere wing, or the reverse when the openness is the habit and the defensiveness is situational.',
          'Neither pattern is healthier by default. Denial costs clarity; openness can cost privacy. The useful question is which one you default to under stress.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is deredere just clingy?',
        answer:
          'No. Clinginess is about needing reassurance; deredere is about expressing warmth openly. A deredere can be secure and still say how they feel.',
      },
      {
        question: 'Are all tsunderes rude?',
        answer:
          'No. The pattern is defensiveness, not constant rudeness. Many tsunderes are polite and simply refuse to admit caring.',
      },
      {
        question: 'Which one is more common in anime?',
        answer:
          'Tsundere is the more common archetype, but deredere is the more common behavior in real life. The test scores behavior, not screen time.',
      },
    ],
  },
  {
    slug: 'dandere-vs-kuudere',
    a: 'dandere',
    b: 'kuudere',
    title: "Dandere vs Kuudere: What's the Difference? | Whichtype",
    description:
      'Both types are quiet, but a dandere is held back by nervousness while a kuudere is simply composed. Compare their tells, motives and what changes with trust.',
    headline: 'Dandere vs kuudere: both quiet, for different reasons',
    intro:
      'Both types are easy to overlook in a group, and both open up with the right person. The difference is why the volume is low. A dandere is held back by nervousness; a kuudere is simply composed. One silence is tense, the other is settled.',
    cards: {
      a: 'The quiet comes from hesitation. Once the room feels safe, the words arrive in a rush.',
      b: 'The quiet comes from baseline. Warmth is steady and understated, and it does not need a smaller room to appear.',
    },
    rows: [
      { label: 'First impression', a: 'Shy and hesitant.', b: 'Cool and even.' },
      { label: 'What drives the quiet', a: 'Worry about judgment.', b: 'A low default expressiveness.' },
      { label: 'With a trusted person', a: 'Opens fast and talks far more.', b: 'Warms steadily and stays understated.' },
      { label: 'Under pressure', a: 'Shuts down and avoids.', b: 'Stays functional and gets clipped.' },
      { label: 'What they need', a: 'Safety and a smaller room.', b: 'Time and consistency.' },
      { label: 'Main risk', a: 'Being overlooked.', b: 'Being read as cold.' },
    ],
    sections: [
      {
        heading: 'How to tell them apart in practice',
        bullets: [
          { lead: 'Watch the tension.', text: 'A dandere’s silence looks nervous — fidgeting, over-apologizing, watching the room. A kuudere’s silence looks settled.' },
          { lead: 'Watch the shift.', text: 'A dandere changes sharply once comfortable. A kuudere changes gradually and stays quiet.' },
          { lead: 'Watch the content.', text: 'A dandere worries about how they came across. A kuudere simply has less to say about it.' },
        ],
      },
      {
        heading: 'Can you be both?',
        paragraphs: [
          'Yes. A dandere can present as kuudere in public and only reveal the nervousness around people they trust, which is why the two get confused.',
          'The test separates them by motivation and by what happens with trust, not by how many words someone uses.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is dandere the same as social anxiety?',
        answer:
          'Dandere describes a behavior pattern in fiction, not a clinical diagnosis. Real social anxiety is a health topic and should be treated separately.',
      },
      {
        question: 'Is kuudere emotionless?',
        answer:
          'No. Kuudere means low expression. The feeling is there; the display is quiet.',
      },
      {
        question: 'Can someone be both?',
        answer:
          'Yes. A composed surface with a nervous undercurrent is a common mix, and the test can show one as primary and the other as a wing.',
      },
    ],
  },
];

export const comparePairMap = Object.fromEntries(
  comparePairs.map((pair) => [pair.slug, pair]),
) as Record<string, ComparePair>;
