 import type { Block } from "@/lib/types";

const IMG = "/work/mobile-mystery-house";
const SHOT = { width: 780, height: 1688 };

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Designing for something you have never used" },
  { type: "p", text: "I was a Senior Technical Program Manager at T-Mobile on the design team. My role was driving technical innovation and inclusive design, and making our design process more efficient. One of our biggest problems with inclusive design was that designers did not know how assistive technology worked, so they could not design experiences for it." },
  { type: "p", text: "Accessibility matters a great deal to T-Mobile, as a telecom company, for both business and legal reasons. The company holds a yearly Accessibility Summit with speakers from all over the world. I volunteered to give a talk on using a screen reader on a phone. I invited our design team in particular, but left it open to anyone in the company." },

  { type: "h2", text: "Why an escape room" },
  { type: "p", text: "I had explained before how people use screen readers, and explaining does build empathy. However, designers need to know what the experience is like as a user, including how an obstacle or a roadblock *feels*." },
  { type: "p", text: "Tutorials are a good way to learn how things work. Trying to get through an uncertain, broken page is what teaches you something about design and development. An escape room fit that experience. It is a self-contained challenge, and it gives people a goal of its own besides noticing how it feels. A game could also collect data, so I would be able to really measure progress." },
  { type: "figure", src: `${IMG}/rooms.webp`, ...SHOT, alt: "The game's room menu: Basement, Living Room, Gallery, Dining Room, Study, and a Library with a padlock over it, on a dark wooden entryway.", caption: "Six rooms, one skill each. The library stays locked until the other five are solved" },

  { type: "h2", text: "Building for a room I could not see" },
  { type: "p", text: "The talk was a virtual town hall. I would not be able to see or hear anyone, or help anyone one-on-one. So the game had to do the teaching I could not do in person, and I spent a lot of time designing it to be easy to get into without hand-holding." },
  { type: "p", text: "I built a Practice Playground with five lessons. The lessons covered setting up the screen reader, swiping, the rotor and reading controls, activating elements, and navigating tables. I recorded videos of the basic tasks on both Android and iOS." },
  { type: "figure", src: `${IMG}/playground.webp`, ...SHOT, alt: "The Practice Playground page, with a short introduction and links to lessons on screen reader setup, swiping, rotor and reading controls, and activating elements.", caption: "The Practice Playground, which people worked through before entering the house" },
  { type: "p", text: "The practice screens for swiping, the rotor, activating elements and tables each have a lightbulb. People first try the gestures with the lights on, where they can see what the screen reader focus is landing on. Then they turn the screen reader off, tap the bulb, and turn the screen reader back on. The page goes dark and the text disappears from view, but the screen reader still reads it the same way. They repeat the same gestures with only their ears to go on, building trust in the screen reader while learning to navigate a screen they can't see." },
  { type: "figure", src: `${IMG}/practice-lights.webp`, width: 1600, height: 1688, full: true, alt: "The Swipe Practice screen twice. On the left the hanging lightbulb is lit and the instructions are readable. On the right the bulb is off, the room is dark and no text is visible.", caption: "Swipe practice with the lights on and off. The content is the same on both screens" },

  { type: "h2", text: "Inside the puzzles" },
  { type: "p", text: "Each room turns one thing that goes wrong on real pages, or one skill for getting around them, into a clue. The instructions are mostly hidden from sight and available only to a screen reader, so looking harder does not help. Each puzzle has a little ghost companion that gives you a hint when tapped. Here is how three of the puzzles worked." },

  { type: "h3", text: "Headings: the basement" },
  { type: "p", text: "The way out is a heading, buried under dozens of paragraphs. You can swipe to it one element at a time, spending minutes getting to the hidden heading, or you can switch to navigating by headings and get there in a few swipes. The paragraphs contain text to try to get you to stop going through each one. One says, \"Stop swiping. It will take you much longer to get to the headings.\" Another says, \"I see that you don't believe me.\" If you keep going, you eventually reach \"OMG! STOOOOOOOOOOOOOOP!!!\"" },
  { type: "figure", src: `${IMG}/puzzle-1.webp`, ...SHOT, alt: "Puzzle 1, Heading Into The Shadows. A dark basement staircase with five pairs of glowing eyes. There are no visible instructions.", caption: "What a sighted player gets in the basement: eyes in the dark and nothing to read" },

  { type: "h3", text: "Button names: the living room" },
  { type: "p", text: "Nine buttons all say \"Click Here\". A screen reader hears different text from what is shown on the screen. Eight buttons are named \"Do Not Click Here\" and one says it is the right one to press. If the player presses a wrong one, they are locked out for ten seconds, and then the buttons shuffle positions." },
  { type: "figure", src: `${IMG}/puzzle-2.webp`, ...SHOT, alt: "Puzzle 2, Don't Click Here. A grid of nine identical green buttons, each labeled Click Here.", caption: "Identical on screen. The only difference is the name each button gives a screen reader" },

  { type: "h3", text: "Form labels: the dining room" },
  { type: "p", text: "The screen shows a trivia question and three labeled fields. A screen reader is told to ignore that question and answer a different one that you can't see on the screen. Also, the field labels are mixed up using aria-describedby, so visually it says \"First Name\" but a screen reader says \"Last Name\". This mimics a broken form because visually the page looks fine, but what you are told about it is wrong. The hidden question asks who invented the earliest screen reader at IBM, a tribute to Jim Thatcher and a fun bit of trivia." },
  { type: "figure", src: `${IMG}/puzzle-4.webp`, ...SHOT, alt: "Puzzle 4, Guest of Honor. A trivia question above three fields visibly labeled First Name, Last Name and Company, and a Submit button.", caption: "Everything visible here is a decoy, including the question" },

  { type: "h2", text: "The day of the talk" },
  { type: "p", text: "About 200 people joined, which was far more than I expected. I did an introduction and used diagrams to explain how screen readers work. Then I talked about what they would learn and gave them about five minutes to practice. Then we started the first puzzle. Questions arrived in the chat not long after we started." },
  { type: "p", text: "At first there were many of them. \"I don't hear anything.\" \"How am I supposed to see what I'm doing in the page?\" I could not demonstrate on anyone's phone, so I instructed them to think back on the practice playground and just apply the same principles." },
  { type: "p", text: "The high point was the first person saying they had finished it. It happened sooner than I thought it would, and not long after, many more said they had also completed the first puzzle." },

  { type: "h2", text: "A T-shirt for the five fastest" },
  { type: "p", text: "As an incentive, I said the five fastest times by the end of the day would get a T-shirt and other T-Mobile swag. Most people who finished then went back to beat their own time." },
  { type: "p", text: "The logs show how this repetition made them more familiar with the screen reader. Among people who replayed a puzzle that morning, 89 to 97% were faster on their last try than on their first, depending on the puzzle. Median times fell by about 10% on the first two puzzles and by 20 to 25% on the other four. Some of that is knowing the answer the second time. Still, people were repeating the gestures until they stopped having to think about them, which was the goal." },

  { type: "h2", text: "What happened" },
  { type: "p", text: "The summit was on May 13, 2025. That morning 220 sessions solved at least one puzzle, and 160 of them, 73%, solved all six." },
  { type: "p", text: "The talk was recorded, and teams used it for weeks afterward for training. Another 380 sessions solved puzzles between then and June 23." },
  { type: "diagram", name: "mystery-completions", caption: "Sessions that completed each puzzle. The log records solves only, so someone who never solved a puzzle is not counted" },
  { type: "p", text: "There was a lot of positive feedback, and I do not remember anyone telling me they could not figure it out. The design team made the game part of their onboarding. That made working with them much easier for me. This is my own observation and I did not measure it, but I feel like I didn't have to explain basics such as using headings to move around a page as much as before." },

  { type: "h2", text: "What I would change" },
  { type: "p", text: "*A harder level.* I would add more advanced levels, or one really difficult one that combines several accessibility problems. Each room isolates a single skill. A level that mixes them would be a better test of whether people had learned." },
  { type: "p", text: "*A smaller group.* It would have gone better with people I could talk to. Some probably got frustrated and gave up, and the format gave me no way to know, since they were unlikely to say so in a chat with 200 people. The numbers cannot tell me either. 27% of the morning's sessions never logged all six, and I don't know whether they gave up, ran out of time or stopped for another reason. Also, in hindsight, I should have collected analytics on how many times the ghost helper was activated and how soon into the puzzle it was used." },
  { type: "p", text: "The game is still online at [a11ymysteryhouse.com](https://a11ymysteryhouse.com/), and it belongs to T-Mobile now. Play it on a phone with VoiceOver or TalkBack turned on." },
];
