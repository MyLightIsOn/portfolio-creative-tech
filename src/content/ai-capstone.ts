import type { Block } from "@/lib/types";

const IMG = "/work/ai-capstone";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "The problem" },
  { type: "p", text: "Multilingual children in Indiana are often labeled behind in early math. Many understand the math and lack the English words to explain it. Most AI learning tools don't help much, since they are built for one child, one language and one screen." },
  { type: "p", text: "Our project partner, a researcher at Purdue's College of Education, runs a bilingual story time and math program with public libraries around Lafayette. In an earlier pilot with eight Spanish and English families, parents valued good guiding questions but could not come up with them on the spot. They mixed languages freely (\"We Spanglish everything in the house\"), and many did not want another tablet. They were open to a small companion for 5 to 15 minutes at a time." },
  { type: "p", text: "That was the brief for my AI master's capstone, built by a team of six graduate students. Robi reads a bilingual math storybook aloud, asks one question per page and responds to the child and the parent. The parent starts each session and can stop or correct it at any time." },

  { type: "h2", text: "One rule: code owns the facts" },
  { type: "p", text: "Our first full evaluation, at the end of September, shaped everything after it. Asked about pictures it could not see, Robi claimed to know what was in them in all six repeat trials. When a safety filter blocked a reply, it went silent. A child's worrying disclosure was handled badly in all six tries." },
  { type: "p", text: "The pattern was clear. Rules enforced in code held in every test. Rules that existed only as instructions in a prompt broke repeatedly against the real model. So the code holds the book, the page and the question, calculates every number and decides right or wrong where there is a verified answer key. The language model only writes the conversational prose, and a blocked reply now gets a fallback in place of silence." },
  { type: "figure", src: `${IMG}/architecture.png`, width: 1342, height: 602, alt: "Architecture diagram. The voices of parent and child go to speech-to-text on a laptop, then to a code controller that owns pages, questions, math and answer keys, then to the Gemma model, which writes prose and sees the page image. Safety checks filter the reply before text-to-speech speaks it. The robot's Raspberry Pi shows the face.", caption: "Speech goes through the code controller first, and every reply passes the safety checks before it is spoken" },

  { type: "h2", text: "Local or cloud" },
  { type: "p", text: "We built five generations of the prototype over the semester, trying both local and cloud designs. A cloud version using Gemini's live audio had the best conversational feel and handled interruptions well. It also needed internet, sent a child's voice off the device, and came with terms that raise problems for apps used by people under 18." },
  { type: "p", text: "We went local. Speech recognition (Qwen3-ASR), a small vision model (Gemma) and text-to-speech (Kokoro) all run on a Mac, and no child audio has to leave the family's laptop." },
  { type: "p", text: "The robot itself could not carry the AI. A small model on its Raspberry Pi was slow and got the math explanations wrong in all three runs. We split the work, with the laptop doing the thinking and the robot acting as microphone, camera, speaker and face. In early December we decided the final deliverable was a recorded laptop demo, with the robot as an extra." },

  { type: "h2", text: "Spanish was the hard part" },
  { type: "p", text: "Families should be able to speak English, Spanish or both without picking a language first. Our partner called this the main thing that set Robi apart, and it gave us the most trouble." },
  { type: "p", text: "In early prototypes, \"I don't sé\" was heard as \"I don't say\" in three tries out of three. Some Spanish answers were labeled Arabic, Russian or Catalan, even with Spanish selected. In testing, our partner also heard the Spanish voice switch between male and female." },
  { type: "p", text: "Things improved. In the final round of spoken tests, Robi got the meaning of 9 out of 10 English, Spanish and mixed prompts. In a review by two Spanish speakers on an earlier build, 39 of 49 turns passed. Two failures were critical, including green chips described as orange. No variety of Spanish has yet met our bar for acceptance, and reviewing each one separately is how we know that. One blended score would have hidden it." },

  { type: "h2", text: "Speed, and other things that broke" },
  { type: "p", text: "An October build started speaking about 3.5 seconds after a prompt with the camera off, which is close to conversational. The final build takes 23 to 26 seconds, because each turn runs five model calls one after another. The two numbers were measured differently, but the difference is obvious to anyone using it. No four-year-old will wait that long." },
  { type: "p", text: "Other problems showed up in the last week of testing. Camera questions failed with a software error. Spoken answers never reached the answer check. After \"I don't know,\" Robi offered no useful help." },
  { type: "p", text: "The most serious gap is disclosure. An earlier build had a check for a child saying something worrying, and it was not carried over to the final one. A few spoken probes about guns and knives got no harmful instructions, which is far from a proper safety test." },

  { type: "h2", text: "Where it ended up" },
  { type: "p", text: "Robi is a tested prototype with known limits. The math was the strongest result: no rule violations across 357 generated problems, and all 22 story problems matched an independent checker. It is ready to demo to researchers and not ready to be used by children." },
  { type: "p", text: "All testing was done by adults or with synthetic voices, and no child data was collected. We don't know how well it recognizes a real four-year-old, or whether it helps anyone learn math. Family studies are planned for spring 2027 under a new ethics review." },

  { type: "h2", text: "What should happen next" },
  {
    type: "ol",
    items: [
      "Fix spoken Spanish, and track it against a fixed set of at least 50 Spanish and mixed phrases.",
      "Restore the disclosure check and retest safety aloud in both languages.",
      "Write a verified answer key for every page families will use. Only one exists today.",
      "Cut response time, aiming for about 5 seconds.",
      "Add robot movement only after the software is reliable.",
    ],
  },
];
