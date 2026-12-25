import type { Block } from "@/lib/types";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "An infinite catalog" },
  {
    type: "p",
    text: "In February 2026 a team at Google Research posted a paper called \"Generative UI: LLMs are Effective UI Generators.\" This is a topic that has been a focus of the HCI community for a long time and for good reason. The idea is that a model should stop answering in text and build the interface instead. Ask about fractals and you get an explorer with sliders. Ask how to teach a five-year-old addition and you get a basketball game with monsters (which is a pretty cool idea that I might explore one day). Each page is written from nothing, from one prompt, in a minute or two.",
  },
  {
    type: "p",
    text: "The results aren't bad. Human raters preferred the generated pages to the usual markdown answer 82.8% of the time. Against pages that freelance web developers spent three to five hours building for the same prompts, the generated ones lost, but they were judged at least comparable in 44% of cases. The authors see a future where people no longer pick from a finite library of applications and instead have \"an infinite catalog, where the right ephemeral interface is generated on the spot tailored for their need\" (Leviathan et al., 2026). That's a very compelling thought.",
  },
  {
    type: "p",
    text: "What caught my attention is the word ephemeral, because human-computer interaction has already tested interfaces that do not hold still. Those experiments have been small. They used menus and toolbars, not whole applications, and they ran from the mid-1980s to about 2010 so at least a few decades of research already. They did not end with a verdict for or against adaptation, but they did end up with a specific account of which kinds of change help people and which cost them. Surprisingly, the Google generative UI paper didn't cite any of it so I'm taking a look myself since we are in an interesting era for AI and UI design engineering.",
  },
  { type: "h2", text: "The 1997 argument" },
  {
    type: "p",
    text: "The clearest statement of the two positions is actually a debate. In 1997 Ben Shneiderman and Pattie Maes argued direct manipulation against software agents in front of two conference audiences, and *interactions* printed excerpts.",
  },
  {
    type: "p",
    text: "Shneiderman wanted interfaces that were \"comprehensible, predictable, and controllable,\" so that people could take responsibility for what they did with them. Maes argued that computing was getting too complex for that. People would have to hand some work to programs that watch what they do and act for them. That sounds like a split between control and delegation, but the two were closer than that. Maes said a user \"must never feel out of control\" and called agents a complement to well-designed interfaces, \"not a replacement.\" Shneiderman conceded \"half a point.\" Adaptation was fine under the hood, the way a car sets its own engine speed, \"as long as it does not interfere with the user's prediction of behavior\" (Shneiderman & Maes, 1997).",
  },
  {
    type: "p",
    text: "So by 1997 both sides agreed on the constraint. The surface a person works on has to stay predictable, and the open question was how much adapting could happen without disturbing it. Shneiderman's closing request was for evidence. He asked the room to \"get past the wishful thinking and be a scientist and report on real users doing real tasks with these systems.\" I wonder if it was as dramatic as it sounds on paper. Anyway, over the next twelve years a handful of researchers did just that and began testing real users on adaptive UIs.",
  },
  { type: "h2", text: "What the menus showed" },
  {
    type: "p",
    text: "The test bed was the humble menu, a component where adaptation seems to belong more naturally than in, say, a form. A menu that learns which commands you use and moves them to the top should save time. Fewer items to scan and a shorter trip for the pointer. On paper it sounds fabulous, but in practice, the results were mixed. At least initially.",
  },
  {
    type: "p",
    text: "Greenberg and Witten got an adaptive menu to work in 1985. Mitchell and Shneiderman reordered a menu by frequency of use in 1989 and found people slower on first exposure, disoriented, and in favor of the fixed version even after practice had closed the speed gap (Sears & Shneiderman, 1994; Gajos et al., 2006). Sears and Shneiderman (1994) then tried something more modest. Their split menu lifts a few of the most-used items into a section at the top and leaves the rest in the usual order. In two workplaces they logged four weeks of font-menu use, rearranged each menu once from those logs, and left it that way for five more weeks. Selection times fell by 17 to 58%, and nine of the thirteen people who answered preferred the split menu. Each menu was built from real use, one person's at one site and a shared group's at the other, and it changed exactly once.",
  },
  {
    type: "p",
    text: "Ten years later, Findlater and McGrenere (2004) ran the comparison that had twenty-seven people using three versions of a split menu. In the static one the top four items never changed. In the adaptable one the person chose the top four. In the adaptive one an algorithm chose, from what had been used most often and most recently, and could change its mind after any selection. The selection sequence came from twenty weeks of one administrative assistant's real use of Microsoft Word.",
  },
  {
    type: "diagram",
    name: "gu-menus",
    caption:
      "Results from Findlater and McGrenere (2004). The static menu had the ideal top four, set from the task in advance, which is hard to do outside a lab. The bars start at zero.",
  },
  {
    type: "p",
    text: "The static menu was faster than the adaptive one in every ordering of the experiment. People who customized their own menu did about as well as the static one. The adaptive menu was also the one most often ranked the most frustrating, and six people complained that it was inconsistent. Still, only four of the twenty-seven wanted the static menu. The other twenty-three wanted a menu shaped to them, and fifteen of those wanted to do the shaping themselves. If you've ever adjusted hot keys on something like VSCode, then you can relate to this.",
  },
  {
    type: "p",
    text: "Findlater, Moffatt, McGrenere and Dawson (2009) later put the mechanism in one sentence. Interfaces that rearrange themselves are rarely faster than static ones \"because the user needs to constantly adapt to the altered layout, wiping out any potential gains.\"",
  },
  { type: "h2", text: "Copy, don't move" },
  {
    type: "p",
    text: "If the story stopped there it would be a simple case against adaptation, but the next studies looked for the adaptations that did work.",
  },
  {
    type: "p",
    text: "Gajos, Czerwinski, Tan and Weld (2006) built three adaptive versions of the Microsoft Word toolbars and tested them against plain Word. They differed mainly in what happened to the rest of the interface when the system promoted a command.",
  },
  {
    type: "diagram",
    name: "gu-designs",
    caption:
      "The three designs tested by Gajos et al. (2006). The one that should have saved the most effort on paper was not the one that helped.",
  },
  {
    type: "p",
    text: "The Moving design promoted only commands buried in pop-up menus, so by a count of clicks it should have saved the most. It was not significantly faster than plain Word. The Split design, which copied commands into a separate toolbar and left everything else alone, was the clear favorite in the first experiment and, in a second with eight expert users, faster than no adaptation. The authors concluded that the \"purely mechanical properties of an adaptive interface are a poor predictor of a user's performance or satisfaction\" and pointed to spatial stability as the reason. The familiar part of the screen did not change, only a clearly marked area did.",
  },
  {
    type: "p",
    text: "Two years later the same group tested the obvious objection, and the result complicates the tidy version of this article. If predictability is what matters, a simple rule a person can hold in their head should beat a smarter algorithm they cannot follow. Gajos, Everitt, Tan, Czerwinski and Weld (2008) compared a predictable toolbar, which held the most recently used commands, with one whose contents were effectively random, at two levels of accuracy.",
  },
  {
    type: "diagram",
    name: "gu-tradeoff",
    caption:
      "Results from Gajos et al. (2008), 23 participants. Accuracy is how often the toolbar held the button that was needed. Ratings are on a seven-point scale.",
  },
  {
    type: "p",
    text: "Accuracy won: raising it from 50% to 70% made people faster. Making the toolbar predictable did not, though it did make them feel more in control. The authors had expected the opposite and stated as much. They also noted that the two qualities touch different parts of the experience, so that \"improvements to one of these factors cannot fully offset the losses to the other.\"",
  },
  {
    type: "p",
    text: "This is the result I would hand to anyone who thinks the old literature says adaptation is bad. A model that guesses well can be worth some opacity. But look at where the guessing happened. It happened inside the split design, in a marked strip, with every original button still in its place. A wrong guess cost a glance and nobody lost their way.",
  },
  {
    type: "p",
    text: "The last study in the line took that as far as it goes. Findlater and her colleagues (2009) left every menu item where it was and changed only the timing. Three predicted items appear the instant the menu opens. The rest fade in over half a second. They called it ephemeral adaptation, which is the word the generative UI paper uses for a very different thing, but that's what they called it. When the predictions were right 79% of the time, people were faster than with a static menu. When they were right half the time, people were no slower overall. A wrong guess still cost the wait for the fade, but nothing had moved, so there was no layout to relearn.",
  },
  {
    type: "p",
    text: "You can try a rough version of the three menus below.",
  },
  {
    type: "diagram",
    name: "gu-trial",
    caption:
      "A toy version of the menu studies, not a replication. Fourteen selections will not prove anything, but the difference between a miss in the moving menu and a miss in the fading one is easy to feel.",
  },
  { type: "h2", text: "Liking it and being faster with it" },
  {
    type: "p",
    text: "One pattern runs through these papers and bears on how generative UI is being judged. What people prefer and what makes them faster come apart, in both directions.",
  },
  {
    type: "p",
    text: "In the 2004 menu study, sixteen of twenty-seven people believed they were most efficient with the adaptable menu. They were not measurably faster with it than with the static one. In the 2009 study, half the participants preferred colored highlighting of the predicted items (obvious accessibility problem, but I digress), which made no overall difference to their speed, over the fading technique that did. And in the ability study in the next section, able-bodied participants were 18% faster with the generated interfaces, rated them the least attractive, and showed no preference for them.",
  },
  {
    type: "p",
    text: "The headline numbers in the Google generative UI paper are preferences. Each comparison went to two raters, who picked a side or called it neutral. The pages were cached, so the minute or two of generation was left out, and the paper describes no task and no second visit (Leviathan et al., 2026). That is a reasonable way to answer the question the paper asks, which is whether a model can produce a page people would choose over a block of text. It says nothing about what happens on the tenth visit, and the menu studies suggest it cannot be assumed.",
  },
  { type: "h2", text: "Where generation won" },
  {
    type: "p",
    text: "The strongest result in this literature is for generated interfaces, and it comes from accessibility. I'm not at all surprised by this.",
  },
  {
    type: "p",
    text: "Gajos, Wobbrock and Weld (2008) worked with eleven people with motor impairments, among them spinal cord injuries, cerebral palsy, muscular dystrophy and Parkinson's. One man moved a trackball with his chin. Each person did a one-time set of pointing, dragging, clicking and list-selection tasks. A system called SUPPLE++ built a model of their movement from that, and then generated dialog boxes laid out to be fastest for that body. The tasks were ordinary ones, among them a font dialog and a print dialog from Word.",
  },
  {
    type: "diagram",
    name: "gu-ability",
    caption:
      "After Gajos, Wobbrock and Weld (2008). The two layouts are schematic, drawn from the paper's description of what the system produced for participants MI02 and MI04, not copied from its figures.",
  },
  {
    type: "p",
    text: "With the interfaces generated for their abilities, these participants were 26.4% faster on average than with the manufacturers' defaults and made 73% fewer errors. The gap between them and the able-bodied participants narrowed by 62%. They rated the generated versions the easiest to use and the least tiring. The man with the chin-operated trackball told the researchers he avoided it for most of his work because the keyboard, though slow, was easier. If more interfaces were like these, he said, he would use it more.",
  },
  {
    type: "p",
    text: "The two layouts in the figure are the part I keep coming back to. One participant moved quickly but could not land on small things, so the system gave him large targets and accepted tabs as the price. Another moved slowly but precisely, so the system put everything on one pane with small targets, which meant fewer trips across the screen. No single design serves both of them. A designer could have made either layout by hand, but not one for every person who needs their own.",
  },
  {
    type: "p",
    text: "Wobbrock, Kane, Gajos, Harada and Froehlich (2011) turned this into a position they called ability-based design. Its second principle is accountability. Designers \"respond to poor performance by changing systems, not users, leaving users as they are.\" Its fourth is transparency, which recommends giving people the means to \"inspect, override, discard, revert, store, retrieve, preview, and test\" whatever adaptations the system makes. The earlier article on [design systems](/work/accessible-design-systems) argued that accessibility fails in the interaction layer that systems never specify. This is that argument from the other side. Here the system specified the interaction layer for each person, and the measured gap closed by more than half.",
  },
  {
    type: "p",
    text: "Two details matter for what comes next. The interface was generated once per person and did not change during the study, so what a participant learned about it stayed true. And the thing it was generated from was a measurement of the person. It was not a guess about what they wanted at the moment.",
  },
  { type: "h2", text: "How often it changes" },
  {
    type: "p",
    text: "Below, I have lined the studies up by how often the layout changed under the person, and by whether the change disturbed what they had already learned. The results actually sort themselves.",
  },
  {
    type: "diagram",
    name: "gu-pace",
    caption:
      "My own arrangement of the studies discussed here. The first four rows are measured results. The last row is the open question.",
  },
  {
    type: "p",
    text: "Gajos et al. (2006) guessed at this themselves. They noticed that the same split menu did well when it adapted once in a whole study or once per session and poorly when it could adapt after every selection, and suspected that a high rate of change works like unpredictability. The exception supports the same reading. They suggest that Greenberg and Witten's 1985 system, which restructured itself after every adaptation, succeeded because of its size. It was a directory with more than a thousand entries, too many for anyone to have built up a memory of where things were. It's a simple case of when nothing has been learned, nothing gets broken.",
  },
  {
    type: "p",
    text: "That exception is where generative UI is today. The prompts the Google paper prints are mostly one-off questions, such as the history of timekeeping or how to make a pizza crust. Nobody has a habit to disturb on a page they will see once, so a fresh interface costs nothing. I think the authors are right about that case.",
  },
  {
    type: "p",
    text: "The risk comes when the same approach moves into things people return to, such as a dashboard, an inbox or a tool they use every working day. The illustrative system prompt in the Google paper tells the model to modify the existing page on a follow-up request, so within one conversation the page carries forward. It also tells the model not to use browser storage. Whatever the reason for that, the effect is a page with no memory of the person once the conversation ends. Each new prompt starts again from nothing, and that is the every-interaction end of the scale, applied to the whole screen instead of the top four items of a menu.",
  },
  {
    type: "p",
    text: "Some current work treats this as the problem to solve. Cao, Jiang and Xia (2025) point out that when an interface is regenerated as code, each revision risks \"a discontinuous transition between generated codebases.\" Their system, Jelly, has the model generate a data model of the task, and the interface is drawn from that, so a change to one part leaves the rest standing. In their study of eight people, the authors report that this gave participants confidence their task structures \"remained intact rather than being unpredictably altered by AI.\" They name the tension in terms the 2008 paper would recognize: \"A key challenge is balancing adaptability and predictability.\"",
  },
  { type: "h2", text: "What I would take from this" },
  {
    type: "p",
    text: "Four things follow for anyone designing with generated interfaces.",
  },
  {
    type: "ol",
    items: [
      "Generate at the slowest pace that does the job. Once per person, or once per task, and then keep it. What a person learns about a screen is worth something only while the screen stays the way they learned it.",
      "When something has to change often, give the change its own marked place and leave the rest alone. Copy, don't move. A model's best guess can sit in a suggestions strip without touching the layout around it.",
      "Let people see and undo what was adapted. This is Wobbrock's transparency principle, and it is also what both sides of the 1997 debate asked for. [Trust](/work/trust-as-resource) depends on a person being able to predict what the system will do next.",
      "Measure the tenth use. First-look preference says whether a page is appealing. Only a returning user doing real work can say whether it is usable, and the two have come apart often enough to check.",
    ],
  },
  {
    type: "p",
    text: "And spend the generation where it has been shown to pay. A model that can write an interface in a minute could write one for a person whose hands, eyes or attention the default design did not have in mind. That is a narrower promise than an infinite catalog. It is also the only version of the promise that has been tested with the people it was for and held up.",
  },
  { type: "h2", text: "Limits" },
  {
    type: "p",
    text: "These were small studies, from eight participants to a few dozen, done mostly with mice, menus and toolbars, and published between 1994 and 2009. The adaptive algorithms were simple rules, and in the accuracy studies the predictions were scripted to hit a set rate. A current model may well predict better than a most-recently-used list, and the 2008 result says accuracy counts for a lot. Findlater and McGrenere's static menu was also given the ideal contents in advance, which flatters it.",
  },
  {
    type: "p",
    text: "The larger gap is on the other side. I could not find a study that has people use a generated interface repeatedly, over days, for work they care about, and measures what they can do. Until someone runs it, the claim that regeneration will hurt returning users is a prediction from menus, and the claim that it will not is a hope. The old studies do not settle the matter for generative UI. They do say which experiment to run and what to watch for.",
  },
  { type: "h2", text: "References" },
  {
    type: "ref",
    text: "Cao, Y., Jiang, P., & Xia, H. (2025). Generative and malleable user interfaces with generative and evolving task-driven data model. In *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems.* ACM. [https://doi.org/10.1145/3706598.3713285](https://doi.org/10.1145/3706598.3713285)",
  },
  {
    type: "ref",
    text: "Findlater, L., & McGrenere, J. (2004). A comparison of static, adaptive, and adaptable menus. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 89–96). ACM. [https://doi.org/10.1145/985692.985704](https://doi.org/10.1145/985692.985704)",
  },
  {
    type: "ref",
    text: "Findlater, L., Moffatt, K., McGrenere, J., & Dawson, J. (2009). Ephemeral adaptation: The use of gradual onset to improve menu selection performance. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1655–1664). ACM. [https://doi.org/10.1145/1518701.1518956](https://doi.org/10.1145/1518701.1518956)",
  },
  {
    type: "ref",
    text: "Gajos, K. Z., Czerwinski, M., Tan, D. S., & Weld, D. S. (2006). Exploring the design space for adaptive graphical user interfaces. In *Proceedings of the Working Conference on Advanced Visual Interfaces* (pp. 201–208). ACM. [https://doi.org/10.1145/1133265.1133306](https://doi.org/10.1145/1133265.1133306)",
  },
  {
    type: "ref",
    text: "Gajos, K. Z., Everitt, K., Tan, D. S., Czerwinski, M., & Weld, D. S. (2008). Predictability and accuracy in adaptive user interfaces. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1271–1274). ACM. [https://doi.org/10.1145/1357054.1357252](https://doi.org/10.1145/1357054.1357252)",
  },
  {
    type: "ref",
    text: "Gajos, K. Z., Wobbrock, J. O., & Weld, D. S. (2008). Improving the performance of motor-impaired users with automatically-generated, ability-based interfaces. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1257–1266). ACM. [https://doi.org/10.1145/1357054.1357250](https://doi.org/10.1145/1357054.1357250)",
  },
  {
    type: "ref",
    text: "Leviathan, Y., Valevski, D., Kalman, M., Lumen, D., Segalis, E., Molad, E., Pasternak, S., Natchu, V., Nygaard, V., Venkatachary, S., Manyika, J., & Matias, Y. (2026). *Generative UI: LLMs are effective UI generators* (arXiv:2604.09577). arXiv. [https://arxiv.org/abs/2604.09577](https://arxiv.org/abs/2604.09577)",
  },
  {
    type: "ref",
    text: "Sears, A., & Shneiderman, B. (1994). Split menus: Effectively using selection frequency to organize menus. *ACM Transactions on Computer-Human Interaction, 1*(1), 27–51. [https://doi.org/10.1145/174630.174632](https://doi.org/10.1145/174630.174632)",
  },
  {
    type: "ref",
    text: "Shneiderman, B., & Maes, P. (1997). Direct manipulation vs. interface agents. *interactions, 4*(6), 42–61. [https://doi.org/10.1145/267505.267514](https://doi.org/10.1145/267505.267514)",
  },
  {
    type: "ref",
    text: "Wobbrock, J. O., Kane, S. K., Gajos, K. Z., Harada, S., & Froehlich, J. (2011). Ability-based design: Concept, principles and examples. *ACM Transactions on Accessible Computing, 3*(3), Article 9. [https://doi.org/10.1145/1952383.1952384](https://doi.org/10.1145/1952383.1952384)",
  },
];
