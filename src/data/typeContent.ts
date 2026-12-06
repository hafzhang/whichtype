import type { TypeId } from './types.ts';

export interface CharacterExample {
  name: string;
  source: string;
  description: string;
}

export interface TypeContent {
  summary: string;
  etymology: {
    prefix: string;
    meaning: string;
    note: string;
  };
  outward: string;
  inward: string;
  signals: string[];
  strengths: string[];
  blindSpots: string[];
  characters: CharacterExample[];
  related: TypeId[];
  /** Unique paragraph for /result/{type}/ pages. */
  resultIntro: string;
  /** Three unique bullets for /result/{type}/ pages. */
  resultTraits: string[];
}

export const typeContent: Record<TypeId, TypeContent> = {
  tsundere: {
    summary:
      'Tsundere describes someone whose default setting is prickly, competitive, or dismissive, but whose actual behavior softens dramatically once trust is established. The classic arc runs from "do not get the wrong idea" to quiet, practical loyalty.',
    etymology: {
      prefix: 'tsun-tsun',
      meaning: 'the sound of something sharp or bristling',
      note: 'The onomatopoeia mimics a spiky, defensive posture. The -dere suffix marks the warm, affectionate state that eventually shows through the spikes.',
    },
    outward:
      'Sharp comebacks, folded arms, and a talent for turning a compliment into an argument. In public, a tsundere insists they do not care, often while doing the exact thing a caring person would do.',
    inward:
      'The bark is a shield against being seen too clearly. Underneath is usually strong attachment, a fear of rejection, and a need to be valued without having to ask for it.',
    signals: [
      'Denies caring while remembering a small detail you mentioned once.',
      'Insults your choices, then fixes the problem behind your back.',
      'Gets flustered rather than cold when thanked in front of other people.',
      'Apologizes by doing a favor instead of saying sorry.',
    ],
    strengths: [
      'Honest to a fault and impossible to fake.',
      'Shows up when it actually counts, not when it is convenient.',
      'Protective of the small number of people they have chosen.',
    ],
    blindSpots: [
      'Expects people to decode affection that was never stated.',
      'Can wound with timing, even when the feeling is real.',
      'Mistakes vulnerability for defeat.',
    ],
    characters: [
      {
        name: 'Asuka Langley Soryu',
        source: 'Neon Genesis Evangelion',
        description:
          'Loud, competitive, and allergic to being underestimated; her sharpest lines usually land closest to what she actually wants to say.',
      },
      {
        name: 'Rin Tohsaka',
        source: 'Fate/stay night',
        description:
          'Composed and cutting in public, quietly generous in private, and visibly annoyed when anyone notices the generosity.',
      },
      {
        name: 'Chitoge Kirisaki',
        source: 'Nisekoi',
        description:
          'Turns every honest feeling into a contest, then sulks when the contest is taken seriously.',
      },
    ],
    related: ['yandere', 'sadodere', 'kuudere'],
    resultIntro:
      'You lead with a warning label and follow through with loyalty. People who only see the spikes miss the part where you keep every promise you complained about making.',
    resultTraits: [
      'You protect yourself with tone, not distance.',
      'Your affection shows up as favors, not speeches.',
      'You need people who can hear the meaning under the noise.',
    ],
  },
  yandere: {
    summary:
      'Yandere pairs a warm, often sweet surface with attachment that escalates fast. The word is not a synonym for villain: it describes devotion that has stopped checking its own intensity.',
    etymology: {
      prefix: 'yanderu',
      meaning: 'to be sick, especially in the head',
      note: 'The prefix describes a mind under strain. Combined with -dere, it names affection that has become obsessive or unstable rather than merely strong.',
    },
    outward:
      'Attentive, charming, and extremely focused on one person. A yandere notices everything, from who you talked to what changed in your voice, and responds with more care than most people can absorb.',
    inward:
      'The intensity comes from a fear of losing the connection. Under the sweetness is a need for reassurance that no amount of attention fully settles.',
    signals: [
      'Remembers everyone you mentioned, with unsettling accuracy.',
      'Treats rivals as problems to solve rather than people to discuss.',
      'Shifts from glowing to icy inside a single sentence.',
      'Expresses love as protection you did not ask for.',
    ],
    strengths: [
      'Fiercely devoted and impossible to distract.',
      'Reads people quickly and accurately.',
      'Will not abandon someone they have chosen.',
    ],
    blindSpots: [
      'Jealousy can outrun judgment.',
      'Confuses control with care.',
      'Burns hot, then demands reassurance that no answer satisfies.',
    ],
    characters: [
      {
        name: 'Yuno Gasai',
        source: 'Future Diary',
        description:
          'Sweet voice, absolute focus; her affection is a force that reorganizes everyone else in the room.',
      },
      {
        name: 'Kotonoha Katsura',
        source: 'School Days',
        description:
          'Quiet and gentle until the ground shifts, then unnervingly direct about what she wants.',
      },
      {
        name: 'Shion Sonozaki',
        source: 'Higurashi: When They Cry',
        description:
          'Warm and playful on the surface, with a loyalty that turns razor-sharp when it feels threatened.',
      },
    ],
    related: ['tsundere', 'mayadere', 'sadodere'],
    resultIntro:
      'You love at full volume. That is the headline, and also the part worth watching. Your care is real, generous, and occasionally a lot to carry.',
    resultTraits: [
      'Your attention is total, never casual.',
      'You read small changes before anyone else does.',
      'The healthiest version of you pairs devotion with trust.',
    ],
  },
  kuudere: {
    summary:
      'Kuudere is cool, controlled, and economical with words. Warmth is not missing; it is rationed, and that makes it unmistakable when it arrives.',
    etymology: {
      prefix: 'kuuru',
      meaning: 'cool, from the English loanword',
      note: 'The prefix describes a calm, low-temperature exterior. It is not coldness so much as a low default volume for emotional display.',
    },
    outward:
      'Even tone, short answers, few visible reactions. A kuudere can seem distant in a crowd, then surprise you with a perfectly timed kindness that no one else noticed to offer.',
    inward:
      'Feeling is present but expensive to show. They prefer steady action to emotional display, and they trust people who do not demand a performance.',
    signals: [
      'Answers texts in three words and remembers all of them.',
      'Stays calm in a crisis while everyone else escalates.',
      'Shows care through logistics rather than declarations.',
      'One small smile that reorganizes your entire week.',
    ],
    strengths: [
      'Unflappable under pressure.',
      'Reliable in a way that never needs announcing.',
      'Excellent at reading a room without adding noise to it.',
    ],
    blindSpots: [
      'Can read as indifferent when they are simply quiet.',
      'Waits too long to say the important thing.',
      'Assumes people know what their silence means.',
    ],
    characters: [
      {
        name: 'Rei Ayanami',
        source: 'Neon Genesis Evangelion',
        description:
          'Speaks rarely and precisely; her loyalty is expressed in presence, not promises.',
      },
      {
        name: 'Yukino Yukinoshita',
        source: 'Oregairu',
        description:
          'Cool, exacting, and quietly attentive to the people she claims not to care about.',
      },
      {
        name: 'Violet Evergarden',
        source: 'Violet Evergarden',
        description:
          'Learns feeling the way other people learn a language: carefully, then all at once.',
      },
    ],
    related: ['dandere', 'tsundere', 'mayadere'],
    resultIntro:
      'You are the calm in the room, and your affection arrives as reliability rather than speeches. People who earn your trust get the full, quiet version of you.',
    resultTraits: [
      'You regulate emotion by simplifying it.',
      'Your care is practical and precise.',
      'You open up in small, permanent steps.',
    ],
  },
  dandere: {
    summary:
      'Dandere is quiet by default and warm in private. The shift is not a mask coming off; it is the same person with enough safety to speak.',
    etymology: {
      prefix: 'danmari',
      meaning: 'silence, saying nothing',
      note: 'The prefix points to quietness rather than rudeness. The -dere half is what only a few people get to see.',
    },
    outward:
      'Soft voice, minimal small talk, and a tendency to disappear into the background in groups. One-on-one, the sentences get longer and the humor gets sharper.',
    inward:
      'They feel a great deal and broadcast very little. The hesitation is usually about not wanting to be a burden, not about being uninterested.',
    signals: [
      'Talks freely once the group shrinks to two people.',
      'Sends long messages instead of starting conversations.',
      'Notices when you are left out and quietly fixes it.',
      'Needs a minute before answering anything personal.',
    ],
    strengths: [
      'A deep listener who remembers the details.',
      'Loyal without needing credit for it.',
      'Notices the people everyone else skips.',
    ],
    blindSpots: [
      'Misses chances by waiting for the perfect moment.',
      'Lets silence be misread as disinterest.',
      'Under-sells their own presence and insight.',
    ],
    characters: [
      {
        name: 'Hinata Hyuga',
        source: 'Naruto',
        description:
          'Barely speaks in a crowd, then risks everything for the person she believes in.',
      },
      {
        name: 'Kosaki Onodera',
        source: 'Nisekoi',
        description:
          'Gentle, hesitant, and far more determined than her voice suggests.',
      },
      {
        name: 'Sawako Kuronuma',
        source: 'Kimi ni Todoke',
        description:
          'Misread as gloomy, actually open-hearted; her warmth arrives once someone stays long enough to hear it.',
      },
    ],
    related: ['kuudere', 'deredere', 'tsundere'],
    resultIntro:
      'You are quiet until you are safe. That is not shyness as a flaw; it is a filter that makes your warmth mean something when it finally shows.',
    resultTraits: [
      'You give people your attention before your words.',
      'Your boldest moments happen one-on-one.',
      'You need time, not pressure, to open up.',
    ],
  },
  deredere: {
    summary:
      'Deredere is affection with no insulation: open, eager, and visible. They say the kind thing out loud and mean it.',
    etymology: {
      prefix: 'dere-dere',
      meaning: 'a reduplication of dere, roughly "lovey-dovey"',
      note: 'The repeated syllable doubles the affection. This is the base form that every other -dere type is measured against.',
    },
    outward:
      'Easy smiles, quick compliments, and warm greetings for people they have just met. Their enthusiasm is genuine and very hard to misunderstand.',
    inward:
      'They lead with trust and hope it is returned. The risk is not naivety so much as choosing openness on purpose, even after it has cost them.',
    signals: [
      'Says "I missed you" without checking the room first.',
      'Compliments strangers and actually means it.',
      'Gets visibly happy when friends succeed.',
      'Assumes the best until shown otherwise.',
    ],
    strengths: [
      'Makes people feel welcome fast.',
      'Generous with encouragement and credit.',
      'Low tolerance for grudges and drama.',
    ],
    blindSpots: [
      'Can overgive before trust is established.',
      'Takes rejection personally.',
      'Sometimes skips the part where trust is earned.',
    ],
    characters: [
      {
        name: 'Madoka Kaname',
        source: 'Puella Magi Madoka Magica',
        description:
          'Leads with kindness even when the world keeps giving her reasons not to.',
      },
      {
        name: 'Nagisa Furukawa',
        source: 'Clannad',
        description:
          'Open-hearted and earnest; her optimism is a decision, not ignorance.',
      },
      {
        name: 'Tohru Honda',
        source: 'Fruits Basket',
        description:
          'Warm to everyone by default and stubborn about seeing the good in people.',
      },
    ],
    related: ['dandere', 'bakadere', 'himedere'],
    resultIntro:
      'You are the person who says the warm thing out loud. Your default is openness, and it changes the temperature of a room faster than any clever line.',
    resultTraits: [
      'You give affection before it is earned.',
      'Your enthusiasm is genuine, not strategic.',
      'You do best with people who can match your honesty.',
    ],
  },
  himedere: {
    summary:
      'Himedere wants to be treated like royalty, and often returns the favor with genuine care. The pride is real; so is the soft spot underneath it.',
    etymology: {
      prefix: 'hime',
      meaning: 'princess',
      note: 'The prefix sets the standard: a himedere expects to be treated with the attention and effort owed to royalty.',
    },
    outward:
      'High standards, elegant tastes, and a talent for making an entrance. A himedere expects effort and notices immediately when it is missing.',
    inward:
      'The demand for attention is partly a test: if you will take them seriously, they will take you seriously. Under the crown is someone who wants to matter.',
    signals: [
      'Expects plans rather than "whatever you want."',
      'Notices when effort is missing and says so.',
      'Melts at sincere, specific compliments.',
      'Steps up when someone actually needs protection.',
    ],
    strengths: [
      'High standards raise the whole room.',
      'Loyal to the people who meet those standards.',
      'Surprisingly generous in private.',
    ],
    blindSpots: [
      'Pride can block a necessary apology.',
      'Tests people instead of asking them.',
      'Mistakes attention for proof of care.',
    ],
    characters: [
      {
        name: 'Erina Nakiri',
        source: 'Food Wars!',
        description:
          'Exacting, proud, and secretly invested in the people she keeps critiquing.',
      },
      {
        name: 'Maki Nishikino',
        source: 'Love Live!',
        description:
          'Confident and particular, with a soft center she would rather not advertise.',
      },
      {
        name: 'Kaguya Shinomiya',
        source: 'Kaguya-sama: Love Is War',
        description:
          'Would rather orchestrate an elaborate scheme than admit she cares.',
      },
    ],
    related: ['kamidere', 'tsundere', 'deredere'],
    resultIntro:
      'You have standards and you are not hiding them. The people who put in the effort find out that behind the crown is a surprisingly loyal ally.',
    resultTraits: [
      'You require effort, and you reciprocate it.',
      'Your pride protects a soft center.',
      'You bloom when someone takes you seriously.',
    ],
  },
  kamidere: {
    summary:
      'Kamidere combines confidence with a self-image that borders on divine. They are not guessing; they genuinely believe they are the main character, and they act like it.',
    etymology: {
      prefix: 'kami',
      meaning: 'god or deity',
      note: 'The prefix signals a godlike self-regard. It is confidence raised until it becomes a worldview.',
    },
    outward:
      'Unshakable posture, decisive statements, and zero hedging. A kamidere speaks in conclusions and expects the room to catch up.',
    inward:
      'The certainty is both armor and engine. It protects them from doubt, but it can make admitting a mistake feel like a collapse.',
    signals: [
      'States opinions as if they were facts.',
      'Takes charge before anyone has voted.',
      'Rarely asks for help, and rarely seems to need it.',
      'Hates being underestimated more than being disliked.',
    ],
    strengths: [
      'Decisive under pressure.',
      'Raises the ambition of everyone nearby.',
      'Unafraid to be disliked for a position they believe in.',
    ],
    blindSpots: [
      'Can steamroll quieter people.',
      'Mistakes confidence for correctness.',
      'Struggles to say "I was wrong."',
    ],
    characters: [
      {
        name: 'Satsuki Kiryuin',
        source: 'Kill la Kill',
        description:
          'Commands a room with pure conviction; her certainty is both a weapon and a wall.',
      },
      {
        name: 'Gilgamesh',
        source: 'Fate series',
        description:
          'Arrogance so complete it becomes a personality; everything is beneath him until it is not.',
      },
      {
        name: 'Escanor',
        source: 'The Seven Deadly Sins',
        description:
          'Pride as a physical force, balanced by a surprising amount of honor.',
      },
    ],
    related: ['himedere', 'mayadere', 'sadodere'],
    resultIntro:
      'You do not wait for permission. Your confidence is real and contagious, and when it is aimed at something worth doing, people follow.',
    resultTraits: [
      'You decide first and explain later.',
      'Your certainty creates momentum.',
      'Your growth edge is letting other people be right.',
    ],
  },
  bakadere: {
    summary:
      'Bakadere is clumsy, guileless, and accidentally disarming. They are not stupid about people; they are simply not filtering.',
    etymology: {
      prefix: 'baka',
      meaning: 'fool or idiot',
      note: 'The prefix is affectionate here. It points to clumsiness and a total absence of pretense rather than actual cruelty or foolishness.',
    },
    outward:
      'Physical comedy, non-sequiturs, and a talent for saying the honest thing at the wrong volume. A bakadere is rarely the coolest person in the room and rarely the least liked.',
    inward:
      'Warmth without strategy. They act before calculating, which makes their kindness unusually credible because there is no angle to find.',
    signals: [
      'Says the quiet part out loud.',
      'Apologizes by making you laugh.',
      'Fails at something, then tries again immediately.',
      'Notices your mood before the polished people do.',
    ],
    strengths: [
      'Disarms conflict faster than diplomacy.',
      'Honest without being cruel.',
      'Resilient in embarrassing moments.',
    ],
    blindSpots: [
      'Misses social cues and timing.',
      'Under-sells their own competence.',
      'Makes promises at the worst possible moment.',
    ],
    characters: [
      {
        name: 'Yui Hirasawa',
        source: 'K-On!',
        description:
          'Sweet, scattered, and somehow the glue holding the group together.',
      },
      {
        name: 'Naruto Uzumaki',
        source: 'Naruto (early series)',
        description:
          'Loud, clumsy, and utterly sincere; the heart arrives before the plan.',
      },
      {
        name: 'Mako Mankanshoku',
        source: 'Kill la Kill',
        description:
          'Chaotic energy with zero pretense and surprising emotional accuracy.',
      },
    ],
    related: ['deredere', 'dandere', 'himedere'],
    resultIntro:
      'You lead with honesty and a little chaos. People relax around you because you are clearly not running a strategy, and that is rarer than polish.',
    resultTraits: [
      'Your sincerity lands harder than polish.',
      'You recover from embarrassment fast.',
      'You notice feelings while everyone else is performing.',
    ],
  },
  sadodere: {
    summary:
      'Sadodere expresses affection through teasing, tests, and a knowing grin. The point is not cruelty; it is the charge of being seen through.',
    etymology: {
      prefix: 'sado',
      meaning: 'derived from the Marquis de Sade',
      note: 'The prefix carries a playful sadistic edge. Paired with -dere, it describes someone who enjoys provoking the people they care about.',
    },
    outward:
      'Playful provocation, sharp banter, and a habit of finding the one joke that gets a reaction. They are often the most fun person in the room and they know it.',
    inward:
      'Teasing is a low-risk way to be close. It creates intimacy without a direct confession, and it lets them stay in control of the pace.',
    signals: [
      'Teases the people they like the most.',
      'Watches your reaction before softening.',
      'Deflects sincere moments with a joke.',
      'Will absolutely defend you after pushing your buttons.',
    ],
    strengths: [
      'Makes ordinary conversation electric.',
      'Quick read on what people can take.',
      'Loyal once someone passes the test.',
    ],
    blindSpots: [
      'Can push past a boundary without noticing.',
      'Uses humor to avoid honesty.',
      'Confuses chemistry with trust.',
    ],
    characters: [
      {
        name: 'Kurumi Tokisaki',
        source: 'Date A Live',
        description:
          'Charming, theatrical, and always holding one more card than she shows.',
      },
      {
        name: 'Yumeko Jabami',
        source: 'Kakegurui',
        description:
          'Thrives on risk and reads people with a smile that makes everyone nervous.',
      },
    ],
    related: ['tsundere', 'yandere', 'kamidere'],
    resultIntro:
      'You flirt with friction. Your humor is a door, sometimes to closeness and sometimes just to see what happens. People remember conversations with you.',
    resultTraits: [
      'You use play to test and to connect.',
      'Your sharpest lines are usually affection in disguise.',
      'Your growth edge is knowing when to drop the bit.',
    ],
  },
  mayadere: {
    summary:
      'Mayadere starts on the other side: cold, hostile, or outright antagonistic. Respect is earned slowly, and the loyalty that follows is unusually solid.',
    etymology: {
      prefix: 'maya',
      meaning: 'illusion or deception',
      note: 'The prefix points to a first impression that proves false. The hostility is a gate, not the final answer.',
    },
    outward:
      'Guarded, skeptical, and hard to impress. A mayadere watches before they engage and makes you prove your intentions.',
    inward:
      'The hostility is a filter, not a verdict. Once someone demonstrates integrity, the mayadere becomes one of the most dependable people in their life.',
    signals: [
      'Tests new people longer than seems necessary.',
      'Respects competence over charm.',
      'Warms up suddenly once trust is settled.',
      'Will fight for you quietly and completely.',
    ],
    strengths: [
      'Hard to fool and hard to manipulate.',
      'Fiercely loyal once committed.',
      'Calm in adversarial situations.',
    ],
    blindSpots: [
      "Keeps good people at arm's length.",
      'Mistakes caution for good judgment.',
      'Makes others earn what could simply be offered.',
    ],
    characters: [
      {
        name: 'Esdeath',
        source: 'Akame ga Kill!',
        description:
          'Starts as the enemy and becomes single-mindedly devoted; the switch is total.',
      },
      {
        name: 'Sesshomaru',
        source: 'Inuyasha',
        description:
          'Cold and dismissive until respect is earned, then quietly protective.',
      },
      {
        name: 'Rider',
        source: 'Fate/stay night',
        description:
          'Aloof and threatening at first, then one of the most steadfast allies once trust is established.',
      },
    ],
    related: ['kuudere', 'kamidere', 'yandere'],
    resultIntro:
      'You do not hand out trust; you make people earn it. The flip side is that once someone does, you become the most reliable person in their corner.',
    resultTraits: [
      'You watch before you warm up.',
      'Respect is your love language.',
      'Your loyalty is slow, deliberate, and durable.',
    ],
  },
};
