import type { Block } from "@/lib/types";

const IMG = "/work/mandarin";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "Language learning apps are a big business. Companies like Duolingo have millions of daily users. Creating a language learning app also requires huge investments in staff and content creation. Content needs to be designed, updated, and refreshed by native speakers who are at least bilingual. AI has really changed the landscape of that industry, significantly lowering the barrier to entry." },
  { type: "figure", src: `${IMG}/xiongmao-logo.webp`, width: 3896, height: 2188, alt: "The app's logo: a cartoon panda above the name XiongMao, Chinese for panda, on a red background.", caption: "Mandarin learning app" },

  { type: "h2", text: "Problem" },
  { type: "p", text: "I've been learning Chinese as a hobby for five years. During that time, I've tried many language learning apps. Learning a language requires tackling several different skills at once: vocabulary, grammar, pronunciation, reading comprehension, and listening. Some apps are strong in one area, but few manage to cover them all effectively." },
  { type: "p", text: "Naturally, this comes at a cost. The best apps are paid, and understandably so. It takes significant resources to build high-quality, varied content. But beyond cost, there are deeper issues that often make these tools less effective for long-term learners." },
  { type: "p", text: "Most apps are student-focused. They tend to be designed for college-aged learners or students studying abroad, with early lessons centered on topics like school, classes, and dating. For older professionals, this content can feel irrelevant or even off-putting in the early stages." },
  { type: "p", text: "Another problem is that the content becomes repetitive. Since most app content is pre-written and rarely updated, heavy users like me eventually start memorizing answers rather than truly understanding the material. This undermines meaningful learning and retention." },
  { type: "p", text: "To get around these limitations, I started experimenting with AI to support my learning. Initially, I used it to quiz me on vocabulary I struggled with. Then I asked it to generate short paragraphs to practice reading comprehension. That evolved into having entire conversations in Chinese. Each step revealed more possibilities for how AI could transform the way I learn." },

  { type: "h2", text: "Competitive analysis" },
  { type: "p", text: "Since I've used so many language learning apps over the years, I had essentially completed a competitive analysis in my head. To formalize it, I revisited the apps I liked most and took note of the features they did well or had in common." },
  { type: "p", text: "*Gamification* — Nearly all language learning apps incorporate some form of gamification. This makes sense, because outside a classroom setting, it's hard for many people to stay motivated. Gamified elements like points, streaks, and rewards help maintain engagement over time." },
  { type: "p", text: "*Playful style* — In line with gamification, these apps often adopt a visual style similar to mobile games. Bright colors, cute mascots, and satisfying animations are common design choices that make the learning experience feel more fun and approachable." },
  { type: "p", text: "*Guided learning* — These apps are typically aimed at absolute beginners, especially college-aged users. As a result, the learning content is highly structured and simplified, often focused on topics relevant to that demographic." },
  { type: "figure", src: `${IMG}/hello-chinese.webp`, width: 594, height: 589, alt: "Two screens from the HelloChinese app: a course page with mini-games and lesson topics, and a profile page counting active days and showing earned badges.", caption: "HelloChinese app one of the most popular Chinese langauge apps." },

  { type: "h2", text: "AI UX considerations" },
  { type: "p", text: "AI is advancing at a rapid pace. My experience using AI to support my Chinese studies has revealed both exciting UX opportunities and unique design challenges. While there's plenty of technical documentation on how to implement AI, there's still a noticeable lack of guidance when it comes to designing user experiences around it." },
  { type: "p", text: "Advantages:" },
  {
    type: "ul",
    items: [
      "*Customized content:* Because AI can generate content on the fly, there's no need to create a large amount of it and store it in a database. The user can tell the AI which topics they want to learn with and what areas they want to focus on.",
      "*More detailed feedback:* Learning apps generally just tell you whether you are right or wrong. AI can give you more explanation and provide guidance specific to you. It can answer your questions in ways that pre-generated content never will.",
      "*Less repeated content:* AIs can generate new content effortlessly. Users will never find themselves unintentionally memorizing test questions.",
    ],
  },
  { type: "p", text: "Disadvantages:" },
  {
    type: "ul",
    items: [
      "*Hallucinations:* Hallucinations occur when the AI is confidently wrong about something. It may make up information if it doesn't know the answer. This is a BIG problem because if you are learning something, you may not realize that the information is incorrect.",
      "*Irrelevant content:* It doesn't take much for the user's inputs to cause the AI to go off-topic. This can be controlled, but it requires extra effort and forethought.",
    ],
  },

  { type: "h2", text: "Possible solutions to AI UX disadvantages" },
  { type: "p", text: "Addressing these disadvantages is a first step. However, usability testing on the outputs of AI will be an essential step in ensuring they consistently perform as expected." },
  { type: "p", text: "*Hallucinations* — To reduce hallucinations, I avoid relying solely on the language model to generate translations. Instead, I use a retrieval-augmented generation (RAG) system to support its responses with verified data. Fortunately, I discovered CC-CEDICT, an open-source Chinese dictionary with over 120,000 entries. While it isn't as comprehensive as I need for my use case, it provides a solid foundation to build on." },
  { type: "p", text: "*Irrelevant content* — Letting users freely enter text prompts can lead to unpredictable or irrelevant AI responses. To keep content focused and useful, it's important to guide both input and output. One solution is to let users select specific topics or themes they want to study. This helps constrain the AI's generation space. Additionally, using an evaluator agent to review the AI's output ensures that the generated content aligns with the user's learning goals and stays on topic." },

  { type: "h2", text: "Part 1: Building the dictionary" },
  { type: "p", text: "The foundation of the application is a comprehensive Chinese dictionary. Users can search for words they want to study and save them to their personal dictionary. From there, they can generate a variety of exercises tailored to their selected vocabulary." },
  { type: "p", text: "To begin, I used CC-CEDICT, an open-source Chinese dictionary with over 120,000 entries. Originally started in 1997, it's a great resource, but it wasn't robust enough for my goals." },
  { type: "figure", src: `${IMG}/cedict-bus-entry.webp`, width: 1202, height: 334, alt: "The CC-CEDICT entry for bus, with four fields: traditional characters, simplified characters, pinyin and definition.", caption: "Original CC-CEDICT entry for “bus”" },
  { type: "p", text: "As shown above, the original entry for \"bus\" in CEDICT contains only four fields. While this is sufficient for general use, I envisioned a more scalable platform that could serve many learners with different needs. This meant expanding each dictionary entry with richer information." },
  { type: "p", text: "For example, categorizing words by HSK level is essential. This is how many learners assess their proficiency and track progress. Monitoring this over time could yield valuable insights into user learning patterns and help shape future product decisions." },
  { type: "p", text: "I spent several days gathering supplemental data, such as HSK levels, character radicals, and phonetic systems like bopomofo (used primarily in Taiwan), alongside pinyin (commonly used by English speakers). Python scripts help me update the dictionary." },
  { type: "figure", src: `${IMG}/updated-entry.webp`, width: 1084, height: 1130, alt: "The expanded entry for bus, adding HSK level, frequency rank, radical, classifiers, meanings and transcriptions including pinyin and bopomofo.", caption: "Enhanced CC-CEDICT dictionary entry" },

  { type: "h2", text: "Part 2: Exercise generation" },
  { type: "p", text: "Exercise generation is at the heart of this application. A wide variety of exercise types is essential for reinforcing different aspects of language learning. The app has vocabulary, grammar, listening, and speaking." },
  { type: "p", text: "The app supports many exercise types, including:" },
  {
    type: "ul",
    items: [
      "Fill in the Blank (Word and Sentence)",
      "Image Flashcards",
      "Character Flashcards",
      "Multiple-Choice Questions (Chinese to English and English to Chinese, both word and sentence level)",
      "Audio exercises (Word to English, Word to Chinese, Dialogue with typed or recorded responses)",
      "Sentence Reordering",
      "Grammar Pattern Highlighting",
      "Pair Matching",
      "Reading with Questions",
      "Continue the Story",
      "Error Correction",
      "Shadowing Practice",
      "Describe a Scene (Speaking)",
      "Simulated Roleplay",
    ],
  },
  { type: "p", text: "Fine-tuning these exercises took real work. The main challenge was handling the wide variety of input and output formats while still ensuring that the AI produced structured and consistent responses." },
  { type: "figure", src: `${IMG}/exercise.webp`, width: 1302, height: 620, alt: "AI output for a multiple-choice exercise in Chinese, asking which word means a form of public transport with fixed routes and stops. The four options are bicycle, train, bus and motorcycle, and the answer is bus.", caption: "AI-generated exercise" },

  { type: "h2", text: "User flow" },
  { type: "p", text: "In the Chinese learning communities I'm part of, there's been a lot of interest in having an app like this available. With that in mind, I designed a user flow that would work not just for me, but for a broader audience of learners." },
  { type: "p", text: "One of the most requested features was a skill level assessment to help users get started. I've incorporated that into the app's onboarding experience." },
  { type: "figure", src: `${IMG}/user-flow.webp`, width: 1325, height: 736, alt: "User flow. New users go through onboarding, can take a skills assessment, accept the results and select topics before reaching the dashboard. From the dashboard they practice conversations, comprehension, vocabulary or listening.", caption: "High-level user flow diagram" },

  { type: "h2", text: "Skills assessment" },
  { type: "p", text: "As mentioned earlier, mastering a language requires developing multiple skills: vocabulary, grammar, pronunciation, reading comprehension, and listening. A feature I'd love to see is the ability to identify which of these areas a learner needs to focus on." },
  { type: "p", text: "For example, my Chinese reading is much stronger than my listening. Having visibility into that imbalance, along with personalized progress tracking for each category, would make learning more targeted and effective." },
  { type: "p", text: "To explore how this might work, I created a few wireframes showing sample question types that assess each skill area." },
  { type: "figure", src: `${IMG}/question-types.webp`, width: 3106, height: 3950, full: true, alt: "Twelve wireframes of question types in three rows. Vocabulary: fill-in-the-blank, flashcards and choosing a meaning. Listening: transcribing, replying in Chinese and matching audio with images. Comprehension: translating each way, and answering questions about a story that is read or heard.", caption: "Skills assessment wireframes" },

  { type: "h2", text: "UI design" },
  { type: "p", text: "Lastly, I quickly put together some UI designs in Figma that are visually in keeping with the spirit of other language learning apps." },
  { type: "figure", src: `${IMG}/ui-design.webp`, width: 1281, height: 724, alt: "Four mobile screens: an invitation to take the skills assessment, a topic picker, a question matching a photo of an airplane to a Chinese word, and a question choosing the translation of a Chinese sentence.", caption: "UI design mockup — Figma" },

  { type: "h2", text: "Conclusion" },
  { type: "p", text: "With the proof of concept built, the next step was usability testing and making sure my prompts returned the right information." },
  { type: "p", text: "Key outcomes:" },
  {
    type: "ul",
    items: [
      "Gained more expertise in the UX of AI and why it will be so important for product teams to think about.",
      "Acquired a technical understanding of working with OpenAI's SDK as well as FastAPI.",
      "Discovered an app idea that will be helpful to a lot of Chinese language learners.",
    ],
  },

  { type: "h2", text: "Where it is now" },
  { type: "p", text: "I'm still learning Chinese, so I'm my own test user. The proof of concept has become a second prototype that I practice with every day, and I keep changing it until the experience feels right." },
  { type: "p", text: "It has also become more focused. It is a practice app rather than a learning app: I bring the words I'm picking up elsewhere, and it turns them into new exercises for reading, writing and listening. Spaced repetition decides which words are due, and if a question is too easy or too hard, I can ask for another version of it." },
  { type: "p", text: "Using it daily shows me problems that planning never would, and each one feeds the next round of changes." },
];
