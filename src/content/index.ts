import type { Block } from "@/lib/types";
import { body as designSystemsBody } from "./accessible-design-systems";
import { body as axisBody } from "./axis-a11y";
import { body as generativeBody } from "./generative-ui";
import { body as loopBody } from "./human-in-the-loop";
import { body as inferenceBody } from "./inference-lab";
import { body as jewelryBody } from "./jewelry-app";
import { body as kontextureBody } from "./kontexture-ui";
import { body as trustBody } from "./trust-as-resource";
import { body as ttBody } from "./tt-auditor";

/** Full text by project id. Kept out of projects.ts so client components do not ship it. */
export const bodies: Record<string, Block[]> = {
  "axis-a11y": axisBody,
  "inference-lab": inferenceBody,
  "jewelry-app": jewelryBody,
  "kontexture-ui": kontextureBody,
  "trust-as-resource": trustBody,
  "tt-auditor": ttBody,
  "generative-ui": generativeBody,
  "accessible-design-systems": designSystemsBody,
  "human-in-the-loop": loopBody,
};

const WORDS_PER_MINUTE = 230;

/** Reading time for the prose only: references and captions are not read start to finish. */
export function minutesToRead(blocks: Block[]): number {
  const words = blocks
    .flatMap((block) => (block.type === "ol" || block.type === "ul" ? block.items : block.type === "p" || block.type === "h2" || block.type === "h3" || block.type === "quote" ? [block.text] : []))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
