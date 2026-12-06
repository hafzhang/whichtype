import type { TypeId } from './types.ts';

export interface SingleTestOption {
  text: string;
  /** 2 = strongly fits the type, 1 = somewhat, 0 = not this type. */
  points: 0 | 1 | 2;
}

export interface SingleTestQuestion {
  prompt: string;
  options: SingleTestOption[];
}

export interface SingleTest {
  type: TypeId;
  slug: string;
  heading: string;
  metaTitle: string;
  description: string;
  intro: string;
  questions: SingleTestQuestion[];
}

export const singleTests: Record<'tsundere' | 'yandere', SingleTest> = {
  tsundere: {
    type: 'tsundere',
    slug: '/tsundere-test/',
    heading: 'Tsundere Test',
    metaTitle: 'Tsundere Test: Are You a Tsundere? | Whichtype',
    description:
      'Eight quick scenarios to see how much tsundere energy you actually have. No sign-up, instant match score.',
    intro:
      'A short, focused check for the classic tsundere pattern: sharp on the surface, soft where it counts. Answer honestly, not the way a tsundere would claim to answer.',
    questions: [
      {
        prompt: 'Someone says you look nice today.',
        options: [
          { text: 'I-it is not like I dressed up for you.', points: 2 },
          { text: 'Thanks, I guess.', points: 1 },
          { text: 'Obviously. I always do.', points: 0 },
        ],
      },
      {
        prompt: 'A friend asks if you missed them while they were away.',
        options: [
          { text: 'I did not even notice you were gone.', points: 2 },
          { text: 'Maybe a little.', points: 1 },
          { text: 'I texted you four times a day.', points: 0 },
        ],
      },
      {
        prompt: 'You are worried about someone you like.',
        options: [
          { text: 'Ask if they are okay three times, then deny worrying.', points: 2 },
          { text: 'Send one casual message and wait.', points: 1 },
          { text: 'Tell them exactly how much you care.', points: 0 },
        ],
      },
      {
        prompt: 'Someone borrowed your favorite thing without asking.',
        options: [
          { text: 'Get visibly annoyed, then let it go.', points: 2 },
          { text: 'Say nothing and quietly plan your revenge.', points: 1 },
          { text: 'Offer it to them permanently.', points: 0 },
        ],
      },
      {
        prompt: 'You get a compliment on work you are proud of.',
        options: [
          { text: 'Shrug it off, then reread the message later.', points: 2 },
          { text: 'Say thanks briefly.', points: 1 },
          { text: 'Agree. It was excellent.', points: 0 },
        ],
      },
      {
        prompt: 'Someone apologizes to you for something that hurt.',
        options: [
          { text: 'Say "whatever," then actually forgive them.', points: 2 },
          { text: 'Accept it quietly.', points: 1 },
          { text: 'Apologize too, even though it was not your fault.', points: 0 },
        ],
      },
      {
        prompt: 'You have a crush on someone.',
        options: [
          { text: 'Find reasons to be nearby, then act annoyed.', points: 2 },
          { text: 'Observe from a safe distance.', points: 1 },
          { text: 'Confess immediately and directly.', points: 0 },
        ],
      },
      {
        prompt: 'A friend is about to make a bad decision.',
        options: [
          { text: 'Yell at them, then help fix it.', points: 2 },
          { text: 'Ask careful questions until they see it.', points: 1 },
          { text: 'Support whatever they choose.', points: 0 },
        ],
      },
    ],
  },
  yandere: {
    type: 'yandere',
    slug: '/yandere-test/',
    heading: 'Yandere Test',
    metaTitle: 'Yandere Test: How Yandere Are You? | Whichtype',
    description:
      'Eight scenarios to measure yandere intensity: devotion, focus, and how far the dial actually goes.',
    intro:
      'This is a light, self-reported check for yandere-adjacent traits: intense focus, fast attachment, and a strong need for reassurance. Answer for how you actually behave, not how you would in an anime.',
    questions: [
      {
        prompt: 'The person you like mentions a new coworker.',
        options: [
          { text: 'Ask for details, then remember the name.', points: 2 },
          { text: 'Listen politely.', points: 1 },
          { text: 'Say you are happy they are settling in.', points: 0 },
        ],
      },
      {
        prompt: 'Someone flirts with the person you like.',
        options: [
          { text: 'Interrupt with a warm smile and zero subtlety.', points: 2 },
          { text: 'Watch and wait.', points: 1 },
          { text: 'Let them have their shot.', points: 0 },
        ],
      },
      {
        prompt: 'You have not heard back in a few hours.',
        options: [
          { text: 'Check if they are okay, then check again.', points: 2 },
          { text: 'Send one message and wait.', points: 1 },
          { text: 'Get on with your day.', points: 0 },
        ],
      },
      {
        prompt: 'A friend asks how seriously you are taking your crush.',
        options: [
          { text: 'Say you would do anything for them.', points: 2 },
          { text: 'Say it is early.', points: 1 },
          { text: 'Say it is casual.', points: 0 },
        ],
      },
      {
        prompt: 'Someone shares a secret about the person you like.',
        options: [
          { text: 'Listen closely and file it away.', points: 2 },
          { text: 'Change the subject.', points: 1 },
          { text: 'Tell them to ask the person directly.', points: 0 },
        ],
      },
      {
        prompt: 'Your favorite person is upset.',
        options: [
          { text: 'Drop everything and go to them.', points: 2 },
          { text: 'Text to ask if they need anything.', points: 1 },
          { text: 'Give them space.', points: 0 },
        ],
      },
      {
        prompt: 'Someone says you are too intense.',
        options: [
          { text: 'Smile and ask exactly what they mean.', points: 2 },
          { text: 'Take it as useful feedback.', points: 1 },
          { text: 'Apologize deeply for making them uncomfortable.', points: 0 },
        ],
      },
      {
        prompt: 'You are planning the weekend.',
        options: [
          { text: "Plan around one person's schedule.", points: 2 },
          { text: 'Plan something flexible.', points: 1 },
          { text: 'Leave it completely open.', points: 0 },
        ],
      },
    ],
  },
};

export function singleTestMaxPoints(test: SingleTest): number {
  return test.questions.length * 2;
}
