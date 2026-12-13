import type { Block } from "@/lib/types";

const IMG = "/work/panoply-english";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Books she already knows" },
  { type: "p", text: "My niece, who just turned 5, lives in Hong Kong. She wants to learn English and often finds supplemental study material to use outside of her classes. When I visit, I get English books and read them to her. Earlier this year, she started reading a set of picture cards called Speak & Say." },
  { type: "figure", src: `${IMG}/printed-card.webp`, width: 1200, height: 1594, alt: "A printed picture card held in a hand. Children play around a tree above the sentences \"They are playing hide and seek in the park. They are very happy.\" Below are four questions, including \"Where are they?\" and \"What's the weather like today?\"", caption: "One of the pages from the Speak & Say book. It asks four questions and can't tell her whether an answer is right" },
  { type: "p", text: "Although the cards aren't bad, watching her use books like these, I kept seeing the obstacles to her getting the most out of them:" },
  {
    type: "ul",
    items: [
      "*A printed book doesn't change.* Once she knows it, reading turns into remembering. Nothing checks whether she understands the words.",
      "*Her parents can only help so much.* They aren't native English speakers.",
      "*Her interests move.* Like most kids, she gets curious about new things all the time, but the books stay the same.",
      "*The books aren't about her world.* The ones we find are about Western life, with people who don't look like her.",
    ],
  },
  { type: "p", text: "Then she got interested in being a doctor. We went to the library to find a book about the human body and couldn't find one in English. This prompted me to figure out how to make one." },

  { type: "h2", text: "A book about the body" },
  { type: "p", text: "It is a simple introduction to the brain, lungs, bones and other parts, with exercises so she can test whether she has understood them. The main character is a caricature of her, which she really liked." },
  { type: "figure", src: `${IMG}/body-cover.webp`, width: 1672, height: 941, alt: "The cover of the body book. A paper-cut girl with glasses and a pink top and trousers stands with her arms open, surrounded by a brain, lungs, a heart and a bone.", caption: "The cover, with her as the main character" },
  { type: "figure", src: `${IMG}/body-flashcard.webp`, width: 1481, height: 873, alt: "A flashcard on a yellow screen showing a paper-cut brain and the word Brain, with buttons to hear the word and to hear it spelled.", caption: "Vocabulary pages allow her to hear each important word spoken or spelled out" },
  { type: "figure", src: `${IMG}/body-blank.webp`, width: 1486, height: 756, alt: "A fill-in-the-blank exercise. The sentence \"Your heart is in your ____\" sits above four large choices: chest, head, leg and house.", caption: "Exercises can be created to support learning" },
  { type: "p", text: "She loved this book and can now name all the body parts in it and tell me what they do." },

  { type: "h2", text: "Pages she can touch" },
  { type: "p", text: "These books are interactive, which is something her printed cards can't be. On each page she can tap any highlighted area and hear it described out loud. The picture becomes something to explore, and she doesn't need an adult to tell her what something is called." },
  { type: "p", text: "When it comes to the text, that can be tapped too. She can play the whole paragraph, play it one sentence at a time, or tap a single word to hear it. The words light up as they are read, so she can follow along and go back to the one she isn't sure of." },
  { type: "p", text: "Exercises with pictures also have a highlight button that outlines everything she can tap. The parts respond with or without it. Turning it on just takes the guessing out of finding them. On the opening page below, it is what draws the dark line around the brain, lungs, heart and stomach." },
  { type: "figure", src: `${IMG}/body-story.webp`, width: 1760, height: 940, alt: "The opening page of the body book. A paper-cut girl with glasses and a pink tracksuit thinks, next to a torso with the brain, lungs, heart and stomach outlined in a dark line. Buttons above play the whole narration or one sentence at a time.", caption: "The opening page with highlights on. She can play all of it or one sentence or word at a time" },

  { type: "h2", text: "\"Can it be your voice?\"" },
  { type: "p", text: "One surprise after I gave it to her was a request about the narration. The book was read by an AI voice using the InWorld API. She asked if it could have my voice reading it instead." },
  { type: "p", text: "While I had treated the voice as a technical problem of picking a good text-to-speech service and generating the audio, she saw narration as part of the book, and she knew who she wanted reading it. I'm now adding a choice between recording the narration and generating it." },

  { type: "h2", text: "Designing with a five-year-old" },
  { type: "p", text: "Two things did not work at first. The buttons were far too small, and the screens were not colorful or playful enough for her." },
  { type: "p", text: "We worked through different visual styles together and landed on neo-brutalism. We then looked at different color palettes, and she settled on the one you see in the body book. She really likes yellow." },
  { type: "figure", src: `${IMG}/color-options.webp`, width: 1280, height: 1512, full: true, alt: "Four color options for the same lesson screen: orange on cream, green and pink on pale green, red, blue and mint on bright yellow, and orange, cyan and lime on violet.", caption: "Color options for the play screens. Yellow won" },

  { type: "h3", text: "Two design systems for one product" },
  { type: "p", text: "Her side of the app and mine have different jobs, so I am designing two systems. *Toy Box* is for playing and is the child-facing side. It uses a yellow page, dark outlines, hard shadows and big targets. *Mist* is for making books and is the admin side. It is pale, quiet and much more toned down, on purpose. A bright yellow page is tiring to work on for hours." },
  { type: "p", text: "They share one pair of typefaces, one dark ink and one family of colors, so they still read as the same product." },
  { type: "p", text: "The buttons on her side are made to feel like physical ones. Each sits raised on a hard shadow, and when she presses it, it moves down into that shadow. A screen can't push back, so the animation is there to give her a sense of touch, and that was a deliberate decision." },
  { type: "figure", src: `${IMG}/system-toy-box.webp`, width: 1600, height: 1873, full: true, alt: "The Toy Box component sheet on yellow: large outlined buttons with hard shadows, round audio buttons, answer tiles and badges. Right and wrong tiles carry a check mark or a cross as well as color.", caption: "Toy Box. The large button is 64 pixels tall, and right and wrong never rely on color alone" },
  { type: "figure", src: `${IMG}/system-mist.webp`, width: 1600, height: 2519, full: true, alt: "The Mist component sheet on a pale blue-gray: small buttons with soft shadows, text fields, switches, tabs, tags and chips.", caption: "Mist. Smaller controls, soft shadows and one primary action per screen" },
  { type: "figure", src: `${IMG}/system-play-screen.webp`, width: 1600, height: 1001, alt: "A Label the Picture example in the Toy Box style: an instruction with play buttons and a highlight button, an apple, banana and cherry in outlined drop areas, and three large word tiles on a yellow page.", caption: "A play screen built in Toy Box, as a design system example" },
  { type: "figure", src: `${IMG}/system-lesson-editor.webp`, width: 1600, height: 1001, alt: "A lesson editor example in the Mist style, with a top menu, Save and Cancel buttons, three tabs and fields for title, description, level, topics and image.", caption: "The lesson editor in Mist" },

  { type: "h2", text: "Making a book" },
  { type: "p", text: "I called the app Panoply because one meaning of the word is an impressive, wide-ranging, or splendid collection or display of things. With this app, I am building a collection of books about all sorts of topics." },
  { type: "p", text: "A book idea usually starts with something her parents tell me about her, something she said, or an event coming up. I made one about the Mid-Autumn Festival just before it happened, so she was learning about it while it was going on around her." },
  { type: "figure", src: `${IMG}/mid-autumn-admin.webp`, width: 3720, height: 1988, alt: "The admin page for the Mid-Autumn Festival book. A paper-cut family holds lanterns by the Hong Kong harbor under a full moon. Below are the book's level, topics and description, then the start of its list of exercises.", caption: "The Mid-Autumn Festival book" },
  { type: "diagram", name: "panoply-book", caption: "How something in her life becomes a book" },
  { type: "p", text: "Once I have the topic, I list the words and ideas I want her to learn. The second hardest part is turning them into short sentences that suit her age, and the hardest part, by far, is the pictures." },
  { type: "p", text: "An illustrator would probably draw these much faster, but I am not that kind of designer, nor do I know any. I give an image model reference pictures in the style I want, generate the art and then edit it in Photoshop." },
  { type: "figure", src: `${IMG}/style-sheet.webp`, width: 1536, height: 1024, alt: "A style sheet titled Paper Cut Collage, showing a family and a cat made from cut paper, a pond scene, a color palette, plants, furniture and notes such as soft shadows between layers and no outlines.", caption: "The style reference for paper-cut books" },
  { type: "p", text: "The model gets things wrong in ways I have to watch for:" },
  {
    type: "ul",
    items: [
      "*The usual mistakes.* A sixth finger, or a misspelled word on something in the background.",
      "*Drift.* If I keep generating in the same conversation, the style slowly changes, so I start new ones often.",
      "*Who it draws.* Left alone, it draws white, Western people. That is one of the problems I set out to fix, so I check that every picture belongs in her world.",
    ],
  },
  { type: "h3", text: "What happens inside one" },
  { type: "p", text: "A book is a run of short activities. The app has twelve kinds, covering listening, reading and writing. In some she explores a picture and finds things in it. In others she puts a story in order, spells a word she hears, or drags labels onto a drawing." },
  { type: "p", text: "A Panoply book can be learned by heart too. What it adds is a check on whether she understands, and she doesn't need a parent to judge the answer. The rest of the solution is new books." },
  { type: "figure", src: `${IMG}/exercise-builder.webp`, width: 1200, height: 1337, alt: "The New exercise page for a book called Getting Around Hong Kong. Cards for each kind of exercise, each with a short description and an Add button, are grouped under Listening, Reading and Writing.", caption: "Adding an exercise from twelve kinds that cover listening, reading and writing" },
  { type: "figure", src: `${IMG}/find-bus.webp`, width: 1200, height: 1881, alt: "The editor for a Find and Describe exercise. A narration field sits above a street scene with a red double-decker bus selected. Below, the bus has fields for its word and image, a find prompt, a describe prompt and four color answers with Red marked correct.", caption: "Building a Find & Describe exercise, from the narration and scene to the questions about each object" },
  { type: "figure", src: `${IMG}/find-and-describe.webp`, width: 1760, height: 1143, alt: "A Find and Describe exercise as the child sees it. Sentences about riding a bus sit above a paper-cut street scene in Hong Kong, with a red double-decker bus and three people waiting at a bus stop. Below are the question Can you find the bus? and a Check button.", caption: "The same exercise on her side. She listens, finds the bus, then picks its color" },

  { type: "h2", text: "Other parents want more" },
  { type: "p", text: "When I described her problems to other parents in Hong Kong, they said they had the same ones. I have been sharing books with them, and the feedback so far is positive." },
  { type: "p", text: "The thing they all asked for was more. I talked with eight families:" },
  {
    type: "ul",
    items: [
      "Six wanted a large catalog that they could use like a library subscription.",
      "Two wanted books on particular topics and might only want a few.",
    ],
  },
  { type: "p", text: "These are early conversations with a small group, and I'm currently exploring the experience for this app." },

  { type: "h2", text: "Where it stands" },
  { type: "p", text: "The hardest problem now is how long a book takes. It takes two to three days, or probably one if I gave it my full attention, but this is a side project." },
  { type: "p", text: "So I am experimenting with several AI agents that take a topic and a list of words and draft the pages. I then edit a draft instead of inventing everything from nothing. I also want an AI to check the generated pictures, and the cutouts she taps and highlights, and reject the ones that fail a set of criteria." },
  { type: "p", text: "After that come teachers. I have friends who teach in Hong Kong, and I built a teacher side as a demo for them that includes lessons, a list of students, and a way to hand a book to a child on a shared device or by QR code. I haven't given it to them yet. First, it needs more polish, and some books that aren't as personal as my niece's." },
  { type: "p", text: "So far one child has used it closely, and she is the one it was built around. Whether it works as well for a child I have never met is the next thing to find out." },
];
