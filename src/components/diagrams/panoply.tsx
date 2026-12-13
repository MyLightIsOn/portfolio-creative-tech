import type { ComponentProps } from "react";
import { Chain } from "./chain";

/** How a Panoply book gets made, as the case study describes it: each step is the input to the next. */
export function PanoplyBook() {
  const steps: ComponentProps<typeof Chain>["steps"] = [
    { name: "Something in her life", holds: "Something her parents tell me, or an event coming up", tag: "Mine", tone: "mine", link: "suggests" },
    { name: "Words and ideas", holds: "What I want her to learn as she reads", tag: "Mine", tone: "mine", link: "written into" },
    { name: "Short sentences", holds: "Bite-sized and suited to her age. The second hardest step", tag: "Mine", tone: "mine", link: "illustrated by" },
    { name: "Pictures", holds: "Generated from style references, edited in Photoshop. The hardest step", tag: "AI and me", tone: "ai", link: "assembled into" },
    { name: "Activities", holds: "Hear it, read it, then show that she understood", tag: "Mine", tone: "mine" },
  ];
  const legend: ComponentProps<typeof Chain>["legend"] = [
    { tone: "mine", label: "Authored by me" },
    { tone: "ai", label: "Made with AI" },
  ];
  return <Chain title="From something in her life to a book" legend={legend} steps={steps} />;
}
