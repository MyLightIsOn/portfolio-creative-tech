import type { Block } from "@/lib/types";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Three months to measurable decline" },
  {
    type: "p",
    text: "At the end of 2021, four endoscopy centres in Poland introduced AI-assisted polyp detection as part of a large clinical trial. After the rollout, colonoscopies were randomly assigned to run with or without AI assistance. That created an accidental experiment. You could watch what happened to the doctors' unassisted performance after they had been working alongside the AI.",
  },
  {
    type: "p",
    text: "Their performance dropped. Budzyń et al. (2025) compared 1,443 non-AI-assisted colonoscopies from the three months before and the three months after the AI was introduced, a window running from September 2021 to March 2022. The adenoma detection rate fell from 28.4% to 22.4%, an absolute decline of 6 percentage points. In the multivariable analysis, exposure to AI was independently associated with lower adenoma detection. Adenoma detection rate is one of the strongest predictors of whether a patient later develops colorectal cancer.",
  },
  {
    type: "diagram",
    name: "hl-decline",
    caption:
      "Unassisted detection fell within three months of AI arriving. Source: Budzyń et al. (2025). The bars start at zero and run to 30%.",
  },
  {
    type: "p",
    text: "Three details make this finding worth talking about. The decline only took three months. It happened to 19 experienced endoscopists, not trainees or new doctors. And nobody designed for it, because the deployment assumed the doctors' baseline skill would sit safely underneath the AI, unchanged, ready whenever the assistance was off.",
  },
  {
    type: "p",
    text: "The study is observational and the authors are careful about mechanism. It might be skill atrophy. It might be a behavioral shift due to doctors learning to let the overlay do the looking. For an AI system designer the distinction matters less than the fact that continuous exposure to the tool changed what the humans could do without it.",
  },
  { type: "h2", text: "The 1983 warning" },
  {
    type: "p",
    text: 'Cognitive psychologist, Lisanne Bainbridge wrote about this phenomenon in her 1983 paper "Ironies of Automation" about industrial process control. Although it was written decades ago, it describes AI products of 2026 with uncomfortable precision.',
  },
  {
    type: "p",
    text: 'The central irony runs like this. Designers automate whatever they can and leave the human to monitor that the automation is working, and to take over when it fails. Both jobs are precisely the ones automation makes people worse at. Skills deteriorate when they are not used, so the operator who has been watching a system run is less capable at the moment of takeover than the operator who was replaced. Vigilance research had already shown that humans cannot maintain effective attention on a source where almost nothing happens. And an operator cannot meaningfully check in real time the decisions of a machine that was installed because it decides better and faster than he or she does. Bainbridge called that last one an impossible task, and noted that "the most successful automated systems... may need the greatest investment in human operator training" (Bainbridge, 1983). By 1997 the field had a full taxonomy for how this plays out in practice, documenting overreliance, complacency, and automation bias across cockpits, control rooms, and intensive care units (Parasuraman & Riley, 1997).',
  },
  {
    type: "diagram",
    name: "hl-ironies",
    caption:
      "Bainbridge’s ironies of automation (1983). Each job handed to the operator is one that automation makes people worse at.",
  },
  {
    type: "p",
    text: "Aviation spent the following decades confirming her. Casner, Geven, Recker, and Schooler (2014) put sixteen airline pilots in a Boeing 747-400 simulator and varied the level of automation. The hand-eye skills survived disuse. Instrument scanning and manual control stayed mostly intact even for pilots who rarely hand-flew. The decay showed up in the cognitive skills. Pilots who rarely hand-flew got worse at navigating without the flight computer, lost track of where the flight stood, and struggled to diagnose failures. Only one of sixteen pilots flew the manual navigation task without error. Task-unrelated thought nearly tripled under full automation, and the pilots who let their minds wander most made the most errors on the cognitive tasks.",
  },
  {
    type: "diagram",
    name: "hl-skills",
    caption:
      "Results from Casner et al. (2014). Automation does not erode skill evenly. The hands remembered; the thinking did not.",
  },
  {
    type: "p",
    text: "Those two results together show a specific pattern. Automation does not erode skill uniformly. It erodes thinking skills first, and thinking is exactly what the human was retained to contribute.",
  },
  { type: "h2", text: "Offloading or erosion" },
  {
    type: "p",
    text: "Humans have always offloaded cognition, and it has mostly been a good trade. Risko and Gilbert (2016) define cognitive offloading as using physical action to reduce the information processing a task demands, and the category includes writing, calculators, GPS, and every reminder you have ever set. Offloading lets people hold long-term goals, coordinate complex work, and achieve things unaided cognition cannot. Sparrow, Liu, and Wegner (2011) showed that when people expect information to remain available, they remember where to find it rather than what it says.",
  },
  {
    type: "p",
    text: "The same literature contains a warning. Offloading decisions are driven by metacognitive judgments about our own abilities, and those judgments are often wrong. People in offloading studies write down items even when their memory for the task is already at the ceiling. Access to search inflates confidence in unaided ability rather than deflating it (Risko & Gilbert, 2016). We offload more than we need to, and we are poor witnesses to what we are losing.",
  },
  {
    type: "p",
    text: "The GenAI-era evidence makes this more measurable. Lee et al. (2025) surveyed 319 knowledge workers about 936 real tasks they had done with generative AI. The strongest predictor of whether someone thought critically about an output was their confidence in the AI, and the relationship was negative. Higher confidence in the tool meant less critical thinking. Higher confidence in one's own ability meant more critical thinking. Majorities reported spending less cognitive effort in every one of the six categories of thinking the study measured, and described their role shifting from doing the work to verifying and stewarding the AI's version of it. Simkute et al. (2025) traced the same shift through studies of AI-assisted programming and named the historical parallel directly. This is Bainbridge's production-to-monitoring move, replayed on knowledge work, with the added twist that automation makes easy tasks easier and hard tasks harder.",
  },
  {
    type: "diagram",
    name: "hl-confidence",
    caption:
      "Findings from Lee et al. (2025). These are self-reports, not measured performance, and the authors do not claim causation.",
  },
  {
    type: "p",
    text: "With that said, the most alarming result in circulation is also the weakest. Kosmyna et al. (2025) measured EEG connectivity in students writing essays with and without ChatGPT and found the weakest neural engagement in the LLM group, along with reduced memory for their own text. The paper is a preprint, it has drawn detailed methodological criticism (Stankovic et al., 2026), and its sample is small. It gets cited as proof that AI damages brains, which claims far more than the study can carry. On its own it is one unreviewed data point, consistent with the same, more documented pattern.",
  },
  {
    type: "p",
    text: "Strip the rhetoric from both camps and the agreement is still broad. Unused skills decay; nobody disputes this. Cognitive work is redistributed by these tools, not eliminated (Tankelevitch et al., 2024). Engagement moderates the loss; the pilots who kept their minds on task performed better, and the workers who trusted their own judgment thought harder. The real question is: does the new work, the verifying and stewarding, exercise the same expertise the old work built?",
  },
  { type: "h2", text: "Deskilling is a design outcome" },
  {
    type: "p",
    text: "The public conversation treats deskilling as a user problem, a failure of discipline, as if the fix were telling people to think harder. [Lab Notes 001](/work/trust-as-resource) made the argument that trust calibration is a design problem wearing a user-problem costume. Deskilling is the same misdiagnosis repeated.",
  },
  {
    type: "p",
    text: "What decays is determined by what the interface asks you to practice. Every interface is a training regime, whether or not anyone designed it as one. A tool that always drafts first trains evaluation and only evaluation. One that presents every output with the same flat confidence trains acceptance, and one that fills every gap teaches the user to stop noticing gaps exist. The model determines none of this. The interaction design does, which means somebody chose it.",
  },
  {
    type: "p",
    text: "The AI system designers who take this seriously have concrete options. Bainbridge's remedies were design remedies. She wanted operators scheduled onto hands-on control, drilled in simulators for the rare failures, and given automation that fails visibly instead of gracefully. Her modern translations are recognizable. Let the human attempt the hard call before the AI shows its answer, the pattern the clinical literature would have wanted in the colonoscopy suite. Surface the model's confidence unevenly, so scrutiny is invited exactly where the system is weak, the calibration argument from [Lab Notes 001](/work/trust-as-resource) applied to skill instead of trust. Build unassisted reps into the workflow and instrument them. The Polish study could only detect deskilling because randomization preserved an unassisted baseline. Most products have no such baseline. Their users' expertise could be draining and no one, including the users, would have the data to notice.",
  },
  {
    type: "diagram",
    name: "hl-regime",
    caption:
      "Every interface is a training regime. The first two columns are the defaults; the third sets Bainbridge’s remedies beside them.",
  },
  {
    type: "p",
    text: "Tankelevitch et al. (2024) point at the deepest version of this. Generative AI shifts the burden of work onto metacognition. The user has to know what they want, judge whether the output is any good, and decide when to rely on it. A system design can support those judgments or quietly make them for you and practitioners can feel the difference. In Shukla et al.'s (2025) analysis of UX designers' own writing about AI tools, a recurring worry was losing exposure to the foundational thinking their judgment was built on.",
  },
  { type: "h2", text: "The part the loop forgot" },
  {
    type: "p",
    text: "An earlier Lab Note, on an AI accessibility auditor called the TT Auditor, ended with an architecture. It could handle roughly four fifths of a structured accessibility audit, and the remaining fifth required human expertise that was not optional. That division of labor is an honest version of human-in-the-loop, but it has a hidden dependency. It assumes the expert stays expert.",
  },
  {
    type: "p",
    text: "The deskilling evidence puts pressure on exactly that assumption. The judgment needed for the residual fifth was built through years of doing the whole audit, including the four fifths the tool now absorbs. The endoscopists in the Polish study were the safety layer for their AI, and three months of assisted work measurably changed what that layer could do alone. Human-in-the-loop assumes the human stays expert, but the loop itself is what erodes the expertise it depends on.",
  },
  {
    type: "diagram",
    name: "hl-dependency",
    caption:
      "Human-in-the-loop assumes the human stays expert. The loop removes the practice that made them one.",
  },
  {
    type: "p",
    text: "None of this argues against the architecture, only that it carries a maintenance cost nobody is budgeting for. If a system consumes expert judgment as its backstop, it should be designed to keep that judgment exercised, the way aviation eventually accepted that automated cockpits require deliberate manual practice. Expertise, like trust, is a resource the system spends. It should be stewarded like one.",
  },
  { type: "h2", text: "In conclusion" },
  {
    type: "p",
    text: "The evidence has real limits. The endoscopy result is observational, from one country, over three months, and cannot separate skill loss from attention shift. Lee et al. measured self-reports, not performance, and say plainly that causation is not established. The EEG work is unreviewed. And no study has measured the thing this article most wants to know and that is whether sustained verification work builds a durable expertise of its own, or whether it is a skill that only functions on top of production experience it no longer renews.",
  },
  {
    type: "p",
    text: "What the evidence does support is a change in where responsibility sits. Deskilling is not a character flaw in users and not an inevitability of the technology. It is an outcome of interaction design decisions that are currently being made by default. A product team that knows what its interface trains, preserves an unassisted baseline, and spends design effort keeping its expert users as experts is maintaining the one component its safety story actually depends on: human expertise itself.",
  },
  {
    type: "p",
    text: "The tools are not going away, and they should not. The doctors detected more adenomas with the AI on. The point is what happens to everyone the day it is off.",
  },
  { type: "h2", text: "References" },
  {
    type: "ref",
    text: "Bainbridge, L. (1983). Ironies of automation. *Automatica, 19*(6), 775–779. [https://doi.org/10.1016/0005-1098(83)90046-8](https://doi.org/10.1016/0005-1098(83)90046-8)",
  },
  {
    type: "ref",
    text: "Budzyń, K., Romańczyk, M., Kitala, D., Kołodziej, P., Bugajski, M., Adami, H. O., et al. (2025). Endoscopist deskilling risk after exposure to artificial intelligence in colonoscopy: A multicentre, observational study. *The Lancet Gastroenterology & Hepatology, 10*(10), 896–903. [https://doi.org/10.1016/S2468-1253(25)00133-5](https://doi.org/10.1016/S2468-1253(25)00133-5)",
  },
  {
    type: "ref",
    text: "Casner, S. M., Geven, R. W., Recker, M. P., & Schooler, J. W. (2014). The retention of manual flying skills in the automated cockpit. *Human Factors, 56*(8), 1506–1516. [https://doi.org/10.1177/0018720814535628](https://doi.org/10.1177/0018720814535628)",
  },
  {
    type: "ref",
    text: "Kosmyna, N., Hauptmann, E., Yuan, Y. T., Situ, J., Liao, X.-H., Beresnitzky, A. V., Braunstein, I., & Maes, P. (2025). *Your brain on ChatGPT: Accumulation of cognitive debt when using an AI assistant for essay writing task* (arXiv:2506.08872). arXiv. [https://doi.org/10.48550/arXiv.2506.08872](https://doi.org/10.48550/arXiv.2506.08872)",
  },
  {
    type: "ref",
    text: "Lee, H.-P. (H.), Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N. (2025). The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers. In *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems.* ACM. [https://doi.org/10.1145/3706598.3713778](https://doi.org/10.1145/3706598.3713778)",
  },
  {
    type: "ref",
    text: "Parasuraman, R., & Riley, V. (1997). Humans and automation: Use, misuse, disuse, abuse. *Human Factors, 39*(2), 230–253. [https://doi.org/10.1518/001872097778543886](https://doi.org/10.1518/001872097778543886)",
  },
  {
    type: "ref",
    text: "Risko, E. F., & Gilbert, S. J. (2016). Cognitive offloading. *Trends in Cognitive Sciences, 20*(9), 676–688. [https://doi.org/10.1016/j.tics.2016.07.002](https://doi.org/10.1016/j.tics.2016.07.002)",
  },
  {
    type: "ref",
    text: "Shukla, P., Bui, P., Levy, S., Kowalski, M., Baigelenov, A., & Parsons, P. (2025). De-skilling, cognitive offloading, and misplaced responsibilities: Potential ironies of AI-assisted design. In *Extended Abstracts of the CHI Conference on Human Factors in Computing Systems (CHI EA '25).* ACM. [https://doi.org/10.1145/3706599.3719931](https://doi.org/10.1145/3706599.3719931)",
  },
  {
    type: "ref",
    text: "Simkute, A., Tankelevitch, L., Kewenig, V., Scott, A. E., Sellen, A., & Rintel, S. (2025). Ironies of generative AI: Understanding and mitigating productivity loss in human-AI interaction. *International Journal of Human–Computer Interaction, 41*(5), 2898–2919. [https://doi.org/10.1080/10447318.2024.2405782](https://doi.org/10.1080/10447318.2024.2405782)",
  },
  {
    type: "ref",
    text: "Sparrow, B., Liu, J., & Wegner, D. M. (2011). Google effects on memory: Cognitive consequences of having information at our fingertips. *Science, 333*(6043), 776–778. [https://doi.org/10.1126/science.1207745](https://doi.org/10.1126/science.1207745)",
  },
  {
    type: "ref",
    text: "Stankovic, M., Hirche, E., Kollatzsch, S., & Doetsch, J. N. (2026). *Comment on: Your brain on ChatGPT: Accumulation of cognitive debt when using an AI assistant for essay writing tasks* (arXiv:2601.00856). arXiv. [https://arxiv.org/abs/2601.00856](https://arxiv.org/abs/2601.00856)",
  },
  {
    type: "ref",
    text: "Tankelevitch, L., Kewenig, V., Simkute, A., Scott, A. E., Sarkar, A., Sellen, A., & Rintel, S. (2024). The metacognitive demands and opportunities of generative AI. In *Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems.* ACM. [https://doi.org/10.1145/3613904.3642902](https://doi.org/10.1145/3613904.3642902)",
  },
];
