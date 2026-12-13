import type { Block } from "@/lib/types";

const IMG = "/work/mobile-mystery-house";
const SHOT = { width: 780, height: 1688 };

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Designing for something you have never used" },
  { type: "p", text: "I was a Senior Technical Program Manager at T-Mobile, on the design team, driving technical innovation and inclusive design. One of our biggest problems with inclusive design was that designers did not know how assistive technology worked, so they could not design experiences for it." },
  { type: "p", text: "Accessibility matters a great deal to T-Mobile, as a telecom company, for both business and legal reasons. The company holds a yearly Accessibility Summit with speakers from all over. I volunteered to give a talk on using a screen reader on a phone. I invited our design team in particular and left it open to anyone in the company." },

  { type: "h2", text: "Why an escape room" },
  { type: "p", text: "I had explained before how people use screen readers, and explaining does build empathy. But designers need to know what the experience is like, including how an obstacle or a roadblock *feels*." },
  { type: "p", text: "Tutorials are a good way to learn how things work. Trying to get through an uncertain, broken page is what teaches you something about design and development. An escape room fit that. It is a self-contained challenge, and it gives people a goal of its own besides noticing how it feels. A game could also collect numbers, so I would know what happened." },
  { type: "figure", src: `${IMG}/rooms.webp`, ...SHOT, alt: "The game's room menu: Basement, Living Room, Gallery, Dining Room, Study, and a Library with a padlock over it, on a dark wooden entryway.", caption: "Six rooms, one skill each. The library stays locked until the other five are solved" },

  { type: "h2", text: "Building for a room I could not see" },
  { type: "p", text: "The talk was a virtual town hall. I would not be able to see or hear anyone, or help anyone one on one. So the game had to do the teaching I could not do in person, and I spent a lot of time on that part." },
  { type: "p", text: "I built a Practice Playground with five lessons: setting up the screen reader, swiping, the rotor and reading controls, activating elements, and navigating tables. I recorded videos of the basic tasks on both Android and iOS." },
  { type: "figure", src: `${IMG}/playground.webp`, ...SHOT, alt: "The Practice Playground page, with a short introduction and links to lessons on screen reader setup, swiping, rotor and reading controls, and activating elements.", caption: "The Practice Playground, which people worked through before entering the house" },
  { type: "p", text: "The practice screens for swiping, the rotor, activating elements and tables each have a lightbulb. People first try the gestures with the lights on, where they can see what the screen reader is landing on. Then they turn the screen reader off, tap the bulb, and turn it back on. The page goes dark and the text disappears from view, but the screen reader still reads it. They repeat the same gestures with only their ears to go on, which is what the house asks of them." },
  { type: "figure", src: `${IMG}/practice-lights.webp`, width: 1600, height: 1688, full: true, alt: "The Swipe Practice screen twice. On the left the hanging lightbulb is lit and the instructions are readable. On the right the bulb is off, the room is dark and no text is visible.", caption: "Swipe practice with the lights on and off. The content is the same on both screens" },

  { type: "h2", text: "Inside the puzzles" },
  { type: "p", text: "Each room turns one thing that goes wrong on real pages, or one skill for getting around them, into a clue. The instructions are mostly hidden from sight and available only to a screen reader, so looking harder does not help. Here are three of them." },

  { type: "h3", text: "Headings: the basement" },
  { type: "p", text: "The way out is a heading, buried under dozens of paragraphs. You can swipe to it one element at a time, or you can switch to navigating by headings. The paragraphs notice which one you are doing. \"Stop swiping. It will take you much longer to get to the headings.\" Then, \"I see that you don't believe me.\" If you keep going, you eventually reach \"OMG! STOOOOOOOOOOOOOOP!!!\"" },
  { type: "figure", src: `${IMG}/puzzle-1.webp`, ...SHOT, alt: "Puzzle 1, Heading Into The Shadows. A dark basement staircase with five pairs of glowing eyes. There are no visible instructions.", caption: "What a sighted player gets in the basement: eyes in the dark and nothing to read" },

  { type: "h3", text: "Button names: the living room" },
  { type: "p", text: "Nine buttons all say \"Click Here\". A screen reader hears something different: eight are named \"Do Not Click Here\" and one says it is the right one. Press a wrong one and you are locked out for ten seconds, then the buttons shuffle." },
  { type: "figure", src: `${IMG}/puzzle-2.webp`, ...SHOT, alt: "Puzzle 2, Don't Click Here. A grid of nine identical green buttons, each labelled Click Here.", caption: "Identical on screen. The only difference is the name each button gives a screen reader" },

  { type: "h3", text: "Form labels: the dining room" },
  { type: "p", text: "The screen shows a trivia question and three labelled fields. A screen reader is told to ignore that question and answer a different one, and it announces each field under another field's label. The box marked First Name says it is Last Name. This is what a broken form is like: the page looks fine, and what you are told about it is wrong. The hidden question is a tribute to Jim Thatcher, who built an early screen reader at IBM." },
  { type: "figure", src: `${IMG}/puzzle-4.webp`, ...SHOT, alt: "Puzzle 4, Guest of Honor. A trivia question above three fields visibly labelled First Name, Last Name and Company, and a Submit button.", caption: "Everything visible here is a decoy, including the question" },

  { type: "h2", text: "The day of the talk" },
  { type: "p", text: "About 200 people joined, far more than I expected. I introduced each lesson, talked about what they would learn, and gave them about five minutes to do it. Questions arrived in the chat." },
  { type: "p", text: "At first there were many of them. \"I don't hear anything.\" \"How am I supposed to see what I'm doing in the page?\" I could not demonstrate on anyone's phone, so I put one of the videos on screen showing the technique for getting through the first page." },
  { type: "p", text: "The high point was the first person saying they had finished it. It happened sooner than I thought it would." },

  { type: "h2", text: "A t-shirt for the five fastest" },
  { type: "p", text: "I said the five fastest times by the end of the day would get a t-shirt. Most people finished and then went back to beat their own time." },
  { type: "p", text: "The logs show it. Among people who replayed a puzzle that morning, 89 to 97% were faster on their last try than on their first, depending on the puzzle. Median times fell by about 10% on the first two puzzles and by 20 to 25% on the other four. Some of that is knowing the answer the second time. Still, people were repeating the gestures until they stopped having to think about them." },

  { type: "h2", text: "What happened" },
  { type: "p", text: "The summit was on May 13, 2025. That morning 220 sessions solved at least one puzzle, and 160 of them, 73%, solved all six." },
  { type: "p", text: "The talk was recorded, and teams used it for weeks afterwards for training. Another 380 sessions solved puzzles between then and June 23." },
  { type: "diagram", name: "mystery-completions", caption: "Sessions that completed each puzzle. The log records solves only, so someone who never solved a puzzle is not counted" },
  { type: "p", text: "There was a lot of positive feedback, and I do not remember anyone telling me they could not figure it out. The design team made the game part of their onboarding. That made working with them much easier for me. This is my own observation and I did not measure it, but I no longer had to explain basics such as using headings to move around a page." },

  { type: "h2", text: "What I would change" },
  { type: "p", text: "*A harder level.* I would add more advanced levels, or one really difficult one that combines several accessibility problems. Each room isolates a single skill. A level that mixes them would be a better test of whether people had learned." },
  { type: "p", text: "*A smaller group.* It would have gone better with people I could talk to. Some probably got frustrated and gave up, and the format gave me no way to know, since they were unlikely to say so in a chat with 200 people. The numbers cannot tell me either. 27% of the morning's sessions never logged all six, and I don't know whether they gave up, ran out of time or stopped for another reason." },
  { type: "p", text: "The game is still online at [a11ymysteryhouse.com](https://a11ymysteryhouse.com/), and it belongs to T-Mobile now. Play it on a phone with VoiceOver or TalkBack turned on." },
];
