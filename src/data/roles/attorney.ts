import { RoleData } from "./types";

export const attorney: RoleData = {
  slug: "attorney",
  title: "Attorney",
  hook: "AI passed the bar. Now it\u2019s practicing.",
  icon: "\u2696\uFE0F",
  actOne: `You've probably heard of ChatGPT. Maybe you've asked it to summarize something or draft an email.\n\nMost attorneys think of AI as a research shortcut \u2014 a faster way to find case law, a rough draft generator that needs heavy editing, a novelty that hallucinates citations.`,
  actTwoCards: [
    {
      headline: "Harvey AI reviews contracts faster than your associates",
      body: "Allen & Overy\u2019s 3,500 lawyers ran 40,000+ queries in its first pilot. 94.8% accuracy on document Q&A \u2014 exceeding human lawyer performance. $8 billion valuation. Your competitors are already using this.",
    },
    {
      headline:
        "CoCounsel plans and executes legal research autonomously",
      body: "Thomson Reuters\u2019 agentic AI doesn\u2019t just search Westlaw. It builds a multi-step research plan, executes it, cites sources, and delivers a finished memo. One prompt in, research report out.",
    },
    {
      headline: "EvenUp writes demand letters from case files",
      body: "2,000+ PI firms. 200,000 cases resolved. $10 billion in damages secured. Firms tripled drafting output without adding headcount.",
    },
    {
      headline:
        "eDiscovery AI reviews 10,000 documents while you sleep",
      body: "Relativity\u2019s AI identifies privilege, extracts facts, builds chronologies. FedRAMP authorized. The document review associate role is already shrinking.",
    },
    {
      headline: "",
      body: "\u201CAI adoption among legal professionals jumped from 19% to 79% in a single year.\u201D \u2014 Clio 2024 Study",
    },
  ],
  actThreeWorkflows: {
    intro: "Workflows AI takes over in 12 months:",
    workflows: [
      "First-draft briefs, motions, and memos from a single prompt",
      "Full case research plans executed and cited without supervision",
      "Document review across 10,000+ files with privilege flagging",
      "Contract redlining against your firm\u2019s standards",
      "Demand letter generation from raw case files",
    ],
    closer:
      "What stays yours: Client judgment, courtroom advocacy, negotiation, strategic counsel. But the 60% of your week that\u2019s research, drafting, and review? That\u2019s the shift.",
  },
  demoSetup:
    "Watch AI draft a client memo analyzing whether a non-compete clause is enforceable under the FTC\u2019s 2024 rule.",
  demoSystemPrompt:
    "You are a senior associate at a law firm drafting an internal client memo. Write a concise, professional analysis (300-400 words) of whether a standard non-compete clause in an employment agreement is enforceable following the FTC's 2024 Non-Compete Clause Rule. Address the current legal landscape, key exceptions, and practical advice for the client. Use proper legal memo format with clear headings. Be substantive and specific, not generic.",
};
