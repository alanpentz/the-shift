import { RoleData } from "./types";

export const economist: RoleData = {
  slug: "economist",
  title: "Economist",
  hook: "The models run themselves now.",
  icon: "\uD83D\uDCC8",
  actOne: `You've used ChatGPT to brainstorm or draft a paragraph. Maybe you've seen it write passable Python.\n\nMost economists think of AI as a better search engine \u2014 good for literature scans and first drafts, unreliable for anything that requires rigor.`,
  actTwoCards: [
    {
      headline:
        "The World Bank built AI to make your policy analysis faster",
      body: "ImpactAI helps policymakers access development economics research at scale. AI-powered food insecurity predictions. Context-specific LLMs for India, Kenya, and Nigeria. Your research pipeline is being automated.",
    },
    {
      headline:
        "The IMF uses AI to read thousands of budget documents",
      body: "NLP models parse entire national budgets, identifying inconsistencies, duplications, and policy contradictions. Semantic analysis for fiscal policy coherence. Work that took teams weeks runs in hours.",
    },
    {
      headline: "Claude writes better Stata code than most RAs",
      body: "The American Economic Association documents six core AI use cases for economists: ideation, writing, research, data analysis, coding, and mathematical derivations. Claude is the top choice for econometric code.",
    },
    {
      headline:
        "AI agents now run multi-step research workflows",
      body: "NBER research shows economists building agents that autonomously conduct literature reviews, write econometric code, fetch data, and coordinate complex research pipelines. Early stage, but the direction is clear.",
    },
    {
      headline: "",
      body: "\u201CU.S. productivity growth hit 2.7% in 2025 \u2014 nearly double the decade average. The harvest phase of the AI J-curve has begun.\u201D \u2014 Erik Brynjolfsson, Stanford",
    },
  ],
  actThreeWorkflows: {
    intro: "Workflows AI takes over in 12 months:",
    workflows: [
      "Literature reviews across thousands of papers, synthesized and cited",
      "Econometric code written, debugged, and interpreted from plain English",
      "Budget documents parsed for inconsistencies across hundreds of pages",
      "Policy briefs drafted from data inputs and research summaries",
      "Data visualization generated from natural language descriptions",
    ],
    closer:
      "What stays yours: Model design, causal inference, political judgment, institutional knowledge. But the 50% of your week that\u2019s coding, literature scanning, and report drafting? That\u2019s the shift.",
  },
  demoSetup:
    "Watch AI produce a policy brief on the labor market implications of a 25% tariff on semiconductor imports.",
  demoSystemPrompt:
    "You are a senior economist at an international policy organization. Write a concise policy brief (300-400 words) analyzing the labor market implications of a proposed 25% tariff on semiconductor imports to the United States. Cover: immediate employment effects in semiconductor-dependent industries, second-order effects on downstream manufacturers, comparison with historical tariff episodes, and a policy recommendation. Use precise economic language, cite relevant economic mechanisms (elasticities, substitution effects, trade diversion), and structure with clear headings. Be specific with projected magnitudes where possible.",
};
