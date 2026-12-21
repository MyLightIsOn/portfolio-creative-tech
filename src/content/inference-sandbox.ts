import type { Block } from "@/lib/types";

/**
 * PLACEHOLDER. The facts here come from the repo's README; the case study itself is not written yet.
 * Replace each "To write" paragraph. Inline markup: *italic* and [text](url).
 */
export const body: Block[] = [
  { type: "h2", text: "What it is" },
  { type: "p", text: "Inference Sandbox is a visual editor for multi-agent AI workflows. You build a workflow by connecting nodes on a canvas, run it against real model APIs, and compare the outputs from different providers side by side." },
  { type: "p", text: "It runs workflows on OpenAI, Anthropic, Google AI and local models through Ollama. Every agent starts in mock mode, so the editor works before any API key is added." },

  { type: "h2", text: "The building blocks" },
  { type: "p", text: "A workflow is made from ten kinds of node." },
  { type: "ul", items: ["Prompt, Agent and Tool nodes do the work.", "Router and Loop nodes branch and repeat.", "Document, Chunker and Memory nodes bring in and hold context.", "Human Review pauses a run for a person to decide.", "Result collects what comes out."] },

  { type: "h2", text: "Running and comparing" },
  { type: "ul", items: ["Nodes that do not depend on each other run at the same time.", "Compare Mode runs one workflow against up to four models and shows the outputs side by side.", "Shadow Test Mode diffs a local model against a frontier model.", "Each run records token use and estimated cost for each provider, and is saved to a history that can be rated, exported and restored."] },

  { type: "h2", text: "Why I built it" },
  { type: "p", text: "To write: the question that started the project, and who it is for." },

  { type: "h2", text: "System design decisions" },
  { type: "p", text: "To write: how the executor orders and runs the graph, how routing and human review fit in, and the trade-offs behind them." },

  { type: "h2", text: "What I learned" },
  { type: "p", text: "To write." },
];
