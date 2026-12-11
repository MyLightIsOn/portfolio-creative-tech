import type { Block } from "@/lib/types";

const IMG = "/work/a11y-governance";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "Learning accessible design and development wasn't intentional, but it also wasn't an accident. I like to think UX should be approached like a craft, and therefore all aspects of it interest me. My often repeated mantra is, \"Accessibility is a User Experience,\" so naturally, I picked up these skills along the way since I consider all user experience topics within my purview." },
  { type: "figure", src: `${IMG}/overview.webp`, width: 1600, height: 800, alt: "Illustration of a phone with a smiling heart on screen, connected to icons for different people, sight, sound and speech.", caption: "Accessibility governance framework overview" },

  { type: "h2", text: "Problem" },
  { type: "p", text: "Accessibility in software development is overlooked far too often for a variety of reasons. It's seen as doing \"extra\" while returning little. Not only that, but accessibility is usually introduced in its entirety, making it very overwhelming for product teams to pick up while also managing their daily tasks." },
  { type: "p", text: "In several of my previous roles, I have been tasked with teaching product teams (and executives) what accessibility is, how to comfortably include it in the product life cycle, and how to analyze our products through the lens of accessibility." },
  { type: "p", text: "This case study is an overview of how I break down accessibility in a way that makes the topic easier to understand." },

  { type: "h2", text: "Foundation" },
  { type: "p", text: "It's beneficial to begin by explaining why accessibility is important. While most people have a general sense that it matters, providing statistical data that highlights its true impact can be more persuasive." },
  {
    type: "ul",
    items: [
      "*It's good for business:* It's estimated that 1 in 6 people in the world have a disability. That's over a billion people. Building a product that ignores a population the size of China is certainly not good business.",
      "*Possible legal problems:* Ever since Domino's pizza was sued for not having an accessible website, the number of lawsuits in the US has increased over 300%. Worldwide, there are over 70 accessibility laws and policies. It's easier to just be accessible than to keep up with all of them.",
      "*Accessibility is for everyone:* Accessibility is an easy way to level up an overall user experience. It is referred to as the Curb Cut Effect. This is when accessibility focused enhancements benefit everyone. Dark Mode would be a great example of this.",
    ],
  },
  { type: "figure", src: `${IMG}/ada-lawsuits.webp`, width: 900, height: 530, alt: "Bar chart of ADA Title III website accessibility lawsuits. 2017: 814. 2018: 2,258. 2019: 2,256. 2020: 2,523. 2021: 2,895. 2022: 3,255.", caption: "ADA lawsuit statistics" },

  { type: "h2", text: "Accessibility heuristics" },
  { type: "p", text: "As I mentioned before, accessibility is often introduced to product teams in its entirety, typically referencing WCAG 2.2, a comprehensive set of guidelines with 86 Success Criteria. Much of this criteria is subjective and detailed, making it quite intimidating for teams to grasp. To simplify the learning process, I created a set of 6 Core Accessibility Heuristics." },
  { type: "p", text: "These heuristics allow teams to more easily understand what the expectation is from a user's perspective. The summary of each heuristic is as follows:" },
  {
    type: "ul",
    items: [
      "*Keyboard Interaction:* Ensure that all interactive elements are accessible and operable via keyboard.",
      "*Meaningful Content:* Ensure important information is clearly described in text.",
      "*Page Structure:* Ensure that the structure and functionality of the page are logically organized for easy navigation and interaction.",
      "*Readability:* Ensure that text content is readable and understandable.",
      "*Screen Reader Support:* Ensure that all non-text content is identifiable and correctly labeled for screen readers.",
      "*User Quality of Life:* Ensure that the interface design accommodates user preferences and needs.",
    ],
  },
  { type: "figure", src: `${IMG}/core-heuristics.webp`, width: 876, height: 737, alt: "The six Core Accessibility Heuristics arranged in a circle: Meaningful Content, Page Structure, Readability, Screen Reader Support, User Quality of Life and Keyboard Interaction.", caption: "6 Core Accessibility Heuristics" },
  { type: "p", text: "These heuristics are based on the 10 heuristics recommended by Deque University. Each heuristic corresponds to a specific WCAG specification, and this system is entirely customizable based on the organization's needs." },
  { type: "p", text: "The questions within each heuristic are not meant to be used all at once. They can be gradually introduced over time, based on the needs of the user and the capacity of the product team." },

  { type: "h2", text: "Practical application" },
  { type: "p", text: "To demonstrate how these heuristics can be used to quickly evaluate a user experience, I have provided an analysis of a website for a trade show I attended while conducting research for the [Jewelry Retail App case study](/work/jewelry-app)." },
  { type: "p", text: "There are two types of accessibility analyses that I perform. One is a quick heuristic analysis, which I will demonstrate now. The other is a full audit, which involves both automated and manual testing. The latter is much more thorough but also takes significantly more time and requires more technical expertise." },
  { type: "p", text: "For this example, we'll examine the JCK Jewelry Show website. Let's check its Keyboard Interaction heuristics." },
  { type: "figure", src: `${IMG}/jck-homepage.webp`, width: 2974, height: 2028, alt: "JCK homepage with a row of drop-down navigation menus, a large image carousel and a grid of news articles.", caption: "JCK Jewelry Show website — keyboard heuristic analysis" },
  { type: "p", text: "Results of the keyboard interaction heuristic analysis:" },
  {
    type: "ul",
    items: [
      "*Are adjacent links pointing to unique locations combined into a single CTA?* No — In many articles, the image as well as the title are links to the same place. This makes for extra, unnecessary key presses.",
      "*Are all CTAs built to fully function with keyboard and touch in addition to the mouse?* No — Navigation submenus can't be opened with a keyboard. They only open when hovered on using a mouse.",
      "*Is tabbing order predictable, logical, and intuitive?* No — The layout of the news section on desktop is kind of chaotic. It doesn't help that you can't see the focus at all.",
      "*Are buttons, links, and other CTAs designed to consider both hover and focus states?* No — The navigation doesn't have focus states.",
      "*Is the focus indicator clearly visible when active elements receive focus?* No — There are no focus indicators for any element on the page.",
      "*Is there a skip-to-main-content link provided?* No — There is no skip link present.",
    ],
  },
  { type: "p", text: "As you can see from the results, the homepage is a nightmare for keyboard users. I find that UIs that fail keyboard interaction heuristics typically perform poorly on all other heuristics as well." },
  { type: "p", text: "Because the heuristics map to a WCAG spec, it makes it very easy to complete an Accessibility Conformance Report or VPAT based on these findings." },

  { type: "h2", text: "Design" },
  { type: "p", text: "Designers find it easier to learn accessibility through this method. I usually structure my Figma files to reflect the heuristics when designing for accessibility. When PMs, engineers, and designers all approach accessibility the same way heuristically, anyone can easily look at an annotated Figma file and understand what's going on." },
  { type: "p", text: "Here I am annotating screenshots of the UI to show how this looks in practice. I'm using the CVS Annotation Kit which is very useful for design handoffs." },
  { type: "figure", src: `${IMG}/annotation-skip-link.webp`, width: 1482, height: 630, alt: "Figma annotation adding a Skip To Main Content link at the top of the JCK homepage, with notes saying it should move the user to the first slide of the slideshow.", caption: "Annotating a skip link with the CVS Annotation Kit" },
  { type: "figure", src: `${IMG}/annotation-focus-order.webp`, width: 1482, height: 630, alt: "Figma annotation numbering the tab order across the news grid, running top to bottom and then left to right to suit the masonry layout.", caption: "Annotating focus order" },
  { type: "figure", src: `${IMG}/annotation-links.webp`, width: 1482, height: 630, alt: "Figma annotation of an article card marking two links: the whole card as one tab stop, and the author's name as a second.", caption: "Annotating links to reduce tab stops" },

  { type: "h2", text: "Conclusion" },
  { type: "p", text: "I started building an online guide to make this information available to the public. It's on hold for now, but I may finish it one day. Using this system, I strongly believe that any team can adopt good, efficient, accessibility practices if given the time and space to do so." },
  { type: "p", text: "Key outcomes:" },
  {
    type: "ul",
    items: [
      "Created a heuristic system that allows teams to easily understand accessibility.",
      "Simplified accessibility analysis that can be used by virtually anyone that wants to learn.",
      "Made accessibility in the product life cycle customizable based on product needs and team skill levels.",
    ],
  },
];
