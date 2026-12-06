export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'What is a dere?',
    answer:
      'In anime and manga fandom, "dere" is a suffix that describes how a character behaves once affection enters the picture. A dere type is a shorthand for that pattern: how someone acts before trust, how they act after it, and what the gap between those two states looks like.',
  },
  {
    question: 'Where does the word "dere" come from?',
    answer:
      'Dere comes from deredere, a Japanese word for being lovestruck or lovey-dovey. The suffix got attached to other words to describe specific flavors of affection: tsun-tsun plus dere became tsundere, kuuru plus dere became kuudere, and so on.',
  },
  {
    question: 'How many dere types are there?',
    answer:
      'There is no official count. Fan wikis list dozens of variations, but most are rare or overlap heavily with the ten common types used on this site. Whichtype scores ten types because that set covers the patterns most people actually recognize.',
  },
  {
    question: 'What is the difference between tsundere and yandere?',
    answer:
      'A tsundere hides warmth behind a prickly surface; the tension is between what they feel and what they admit. A yandere leads with warmth, but the attachment becomes intense or possessive. Tsundere is about denial, yandere is about escalation, and the two can overlap in the same person.',
  },
  {
    question: 'How does the Whichtype dere test work?',
    answer:
      'You answer 16 scenario questions. Each option adds 3 points to one dere type and 1 point to a related type, for 64 points total. Your primary type is the highest score, your wing is the second highest, and the bar chart shows how all ten types split your answers.',
  },
  {
    question: 'Is a dere test accurate?',
    answer:
      'Treat it as a mirror, not a diagnosis. The result reflects the choices you made in one sitting, and it is deterministic: the same answers always produce the same scores. It is useful for language and self-reflection, not for labeling another person.',
  },
  {
    question: 'Do you store my answers?',
    answer:
      'No. Scoring runs entirely in your browser, and no answers or results are sent to a server. If you copy your full result link, the answers are encoded in the URL itself, so anyone with the link can see them.',
  },
  {
    question: 'What is a "wing" type?',
    answer:
      'The wing is the second-highest score in your result. It works like a secondary flavor: your primary type describes the main pattern, and the wing explains where your behavior bends in a different direction. A tsundere with a kuudere wing, for example, will read cooler than a tsundere with a deredere wing.',
  },
  {
    question: 'Which dere type is the rarest?',
    answer:
      'Rarity depends on who you ask and which list you use. Types like mayadere and sadodere appear less often in mainstream anime, while tsundere and yandere are everywhere. On this site, every type is reachable, and the scoring was tuned so no single type dominates the results.',
  },
  {
    question: 'Can I retake the test?',
    answer:
      'Yes. Go back to the home page and start over whenever you want. Nothing is saved, so each run begins from zero, and the URL will update with the new result when you finish.',
  },
  {
    question: 'What dere type am I?',
    answer:
      'The fastest way to find out is the 16-question dere test on the home page. It maps your answers across all ten types and gives you a primary type, a wing type and the full percentage split. If you only want a quick read, start with the type guides — tsundere, kuudere and deredere cover the most common patterns — then run the test to confirm which one actually wins your score.',
  },
  {
    question: 'What dere are you?',
    answer:
      'That depends on which behavior dominates your answers, not on a label you pick. The test compares all ten types at once, so your result is whichever pattern scored highest on the scenarios you chose — often with a close second (your wing) bending the result in a different direction.',
  },
];
