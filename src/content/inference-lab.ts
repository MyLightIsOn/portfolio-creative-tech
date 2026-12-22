import type { Block } from "@/lib/types";

const IMG = "/work/inference-lab";
const REPO = "https://github.com/MyLightIsOn/agent-workflow-sandbox";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "I work as a creative technologist at Pluralsight, where a lot of my job is building internal AI tools. Every one of those tools raises the same questions before anyone commits to it. How fast is it, what does it cost to run, and is the output good enough?" },
  { type: "p", text: "One of those tools reviews online courses. Pluralsight has written criteria for what a course must meet, and people check each course against them. I was building a tool to help those reviewers go faster by watching the video, reading the course material, and flagging likely issues ahead of time so they know where to look." },
  { type: "p", text: "The hard part was testing ideas. We had no way to track what a model cost, and no way to try a different model or a different set of steps outside the real app. I built many versions inside the app, and every one had to go through code review and a merge before it could be tested properly. That meant each experiment took up my teammates' time, including the experiments that went nowhere." },
  { type: "p", text: "I did not want to keep writing one-off code to answer the same three questions, and I did not want to pay for a service to do part of my job. I already had a side project that was close to what I needed, so I picked it back up." },

  { type: "h2", text: "Where it started" },
  { type: "p", text: "The first version was built with LangChain. I was trying to make parts I could swap, so I could change the model or a step and see what happened. It was very basic, and it could not be customized in any way that mattered." },
  { type: "p", text: "Then I took an AI course on Pluralsight that mentioned n8n, a tool for building automations by connecting boxes on a canvas. That gave me the approach. Instead of swapping parts in code, I would drag them onto a canvas and connect them. I started over in September 2025 with a node editor, and a month later it was running real models. I built it for myself, for two reasons: to compare models on the same workflow, and to have a workflow editor of my own." },

  { type: "h2", text: "What it is" },
  { type: "p", text: "Inference Lab is a visual editor for multi-agent AI workflows. You drag nodes onto a canvas, connect them, and press Run. Agents can call OpenAI, Anthropic, Google AI or a local model through Ollama. Without any API keys, every agent runs in mock mode, so the whole thing can be tried for free." },
  { type: "figure", src: `${IMG}/editor.png`, width: 2880, height: 1800, full: true, alt: "The editor after a run. A palette on the left lists node types under Inputs, Processing, Control flow and Output. On the canvas, a User Query node feeds a Topic Router, which has sent the run down the Weather Info branch to a Weather Agent and a result, leaving the Travel Tips branch unused. A console at the bottom lists each step: the query, the router's decision, the agent's mock response, and Done.", caption: "A router workflow that has just run in mock mode. The console shows which branch the router picked and what each node produced." },
  { type: "p", text: "A workflow is made from ten kinds of node." },
  {
    type: "ul",
    items: [
      "Prompt and Document nodes bring text and files in. A Chunker splits long documents.",
      "Agent nodes call a model. Tool nodes search the web, make HTTP requests or run JavaScript.",
      "Router nodes pick a branch, by keyword, sentiment, a field in the output, or by asking a model to judge. Loop nodes repeat a section until a condition is met.",
      "Memory nodes hold values during a run. Human Review pauses the run until one or more people approve, reject or edit the content.",
      "Result nodes collect what comes out.",
    ],
  },
  { type: "p", text: "Compare Mode runs one workflow against up to four models and puts the outputs side by side. With two models it shows a word or sentence diff. Every run is saved with its outputs, cost and status, and can be rated, exported and restored." },

  { type: "h2", text: "Using it at work" },
  { type: "p", text: "The node set follows the course review work closely. Course material goes in through Document and Chunker nodes. Agents check it against the criteria. A router can send a result one way or another based on a model's judgment. Human Review keeps a person in charge of the decision, which matches the tool I was prototyping: it flags issues, and the reviewers decide." },
  { type: "p", text: "With that in place I could change a prompt, swap a model or rearrange the steps and run it again in minutes, on my own machine, without opening a pull request. Each run gave me latency, token counts and cost for every node." },
  { type: "p", text: "I was not trying to pick a winner myself. Leadership needed to decide whether an AI review tool would save money, and for that they needed to see how the models performed. I used Inference Lab to produce the reports they worked from. The result I care about is the speed. I could get data to the team quickly, and my experiments stopped interrupting other people's work." },

  { type: "h2", text: "Building it to be checked" },
  { type: "p", text: "A report is only useful if the numbers in it are right, so the tool had to show its work. Around the same time I was writing [Trust as a resource AI products borrow and rarely repay](/work/trust-as-resource), which argues that an AI product should earn the trust it asks for by letting people see what it did. I applied that to my own tool." },
  {
    type: "ul",
    items: [
      "The console logs every node as it runs, with its input and output.",
      "The audit trail records each router decision, each human review and each write to memory, and can be exported.",
      "The stats panel shows latency, tokens and estimated cost for every node and every provider.",
      "The memory inspector shows the values a run stored and how they changed.",
    ],
  },
  { type: "p", text: "This paid off first as a debugging tool. At one point a router was sending everything down one branch, and the console is where I saw it. Another time a per-node figure was off, and the logs led me to the cause. Both were bugs that would otherwise have ended up as wrong numbers in a report." },
  { type: "p", text: "It also changed how my teammates treated the tool. They could open the console, read what each step produced, and check the output for themselves. They did not have to take my word for it, and that is what got them to trust it." },

  { type: "h2", text: "How a run works" },
  { type: "p", text: "Under the canvas, a workflow is a graph. Before a run, the nodes are sorted so that each one runs after the nodes it depends on. Nodes that do not depend on each other run at the same time, in waves. Routers and loops are resolved wave by wave, so only the chosen branch is scheduled and a loop's section runs again when it should. A cycle that is not a loop stops the run before it starts, and the console names the nodes involved." },
  { type: "p", text: "A few decisions shaped the rest." },
  {
    type: "ul",
    items: [
      "*Mock mode is the default.* Every template runs without a key. Nobody has to spend money to see how a workflow behaves, and the tests can run every built-in template the same way the Run button does.",
      "*The engine does not depend on the interface.* In April 2026 I pulled the run logic out of React. Each node type now has its own executor, and the interface listens to events from the engine. Adding a node type takes one file and one import.",
      "*Everything stays on your machine.* Run history is a local SQLite file, and API keys are sent only to the provider they belong to. That suited a tool I was using alone at work. It also means keys sit unencrypted in the browser, which rules out a hosted version with live models for now.",
    ],
  },
  { type: "p", text: "After the April work the project sat for a while. When I came back to it in December 2026 to prepare it for release, I found problems I had been working around. Router branches and loop sections were not always scheduled correctly, a run could not be cancelled cleanly, and some failures were not shown. I fixed those, redesigned the interface, moved the user guide into the app and published the code." },

  { type: "h2", text: "Where it is going" },
  { type: "p", text: "The tool started as a workflow editor. The work at Pluralsight showed me that the editor was the smaller half of the problem. Building a workflow is quick. Knowing whether it is any good takes much longer, and one run on one input says very little. The [roadmap](https://github.com/MyLightIsOn/agent-workflow-sandbox/issues/14) is mostly about that, which is why the project is now called Inference Lab." },
  {
    type: "ul",
    items: [
      "Run a workflow over a set of inputs and get a table of outputs, latency, tokens and cost.",
      "Save Compare Mode runs, rate each model's output, and track which model wins over time.",
      "A scoring node that grades an output against a rubric, using a model as the judge or plain rules.",
      "Prompt versions, so each run records which wording produced it.",
    ],
  },
  { type: "p", text: "It has limits today, and the README lists them. The canvas is not saved between sessions, there is no undo, the Database tool returns mock data, and the template called RAG Pipeline does not do retrieval yet. Each of these has an open issue." },

  { type: "h2", text: "What I learned" },
  { type: "p", text: "The hardest part of designing for AI is that the possibilities are close to endless. Every person who builds with these models wants a slightly different set of steps, a different measure of quality, a different tool to call. Even with ten node types, there are many uses this tool cannot cover, and I will not be able to design for all of them." },
  { type: "p", text: `That is why I made it [open source](${REPO}). Other developers can take it and adapt it to their own case instead of starting from nothing, the way I did with LangChain. I hope it is a good foundation for them.` },
];
