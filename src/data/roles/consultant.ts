import { RoleData } from "./types";

export const consultant: RoleData = {
  slug: "consultant",
  title: "Consultant",
  hook: "McKinsey\u2019s newest associate isn\u2019t human.",
  icon: "\uD83D\uDCBC",
  actOne: `Your firm has an AI strategy deck. You've used Copilot to clean up a slide. Maybe you've prompted ChatGPT for a framework.\n\nMost consultants think of AI as a productivity boost \u2014 faster research, quicker first drafts, a better intern.`,
  actTwoCards: [
    {
      headline:
        "McKinsey\u2019s Lilli turns a prompt into a client-ready deck",
      body: "75% of McKinsey\u2019s 43,000 employees use Lilli monthly. 500,000+ prompts per month. Each session eliminates ~6 minutes of manual work. At scale: 50,000+ consultant hours redeployed per month.",
    },
    {
      headline:
        "BCG built 36,000 custom AI tools. 80% by frontline consultants.",
      body: "Deckster optimizes slide decks. GENE handles knowledge synthesis. PRIME writes performance reviews. BCG hired 1,000 new people just for AI services demand.",
    },
    {
      headline:
        "Ex-McKinsey consultants are training AI to replace entry-level roles",
      body: "~150 former MBB consultants were contracted to train AI models on the exact tasks that junior associates do: research synthesis, slide creation, data analysis.",
    },
    {
      headline: "The pyramid is becoming an obelisk",
      body: "McKinsey is planning layoffs of up to 10% in non-client-facing roles. Starting salaries frozen for three years. Harvard Business Review says the traditional consulting pyramid \u2014 lots of juniors, few seniors \u2014 is flattening.",
    },
    {
      headline: "",
      body: "\u201CMcKinsey projects 45% of current consulting work activities could be automated by generative AI.\u201D",
    },
  ],
  actThreeWorkflows: {
    intro: "Workflows AI takes over in 12 months:",
    workflows: [
      "Client-ready slide decks generated from a single prompt",
      "Market research synthesized from thousands of sources in minutes",
      "Due diligence documents analyzed across entire data rooms",
      "First-draft proposals and engagement letters",
      "Knowledge search across decades of past engagements",
    ],
    closer:
      "What stays yours: Client relationships, strategic synthesis, organizational politics, senior judgment. But the 50% of your week that\u2019s research, slide-building, and data analysis? That\u2019s the shift.",
  },
  demoSetup:
    "Watch AI write an executive summary recommending whether a mid-market manufacturing firm should acquire a competitor.",
  demoSystemPrompt:
    "You are a senior consultant at a top-tier strategy firm writing an executive summary for a client. A mid-market industrial manufacturer ($180M revenue, 12% EBITDA margins) is considering acquiring a smaller competitor ($45M revenue, 8% EBITDA margins) that would give them access to the EV supply chain. Write a concise executive summary (300-400 words) with a clear recommendation, covering: strategic rationale, key risks, valuation considerations, integration complexity, and next steps. Use consulting-quality structure with a governing thought, supporting arguments, and a clear so-what. Be specific with financial logic.",
};
