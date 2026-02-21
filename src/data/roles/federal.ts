import { RoleData } from "./types";

export const federal: RoleData = {
  slug: "federal",
  title: "Federal Government",
  hook: "200,000 regulations. One AI reviewed them all.",
  icon: "\uD83C\uDFDB\uFE0F",
  actOne: `Your agency probably sent around a memo about "responsible AI use." Maybe you've tried the chatbot.\n\nMost federal employees think of AI as a glorified autocomplete \u2014 useful for emails, risky for anything official, years away from real deployment.`,
  actTwoCards: [
    {
      headline:
        "USAi gives every federal agency free access to Claude, GPT, and Gemini",
      body: "GSA launched USAi in August 2025. Twenty-plus agencies now have secure, FedRAMP-aligned access to frontier AI models. No procurement needed. The barrier you thought existed is gone.",
    },
    {
      headline:
        "DOGE reviewed 200,000 federal regulations with one AI tool",
      body: "At HUD: 1,083 regulatory sections analyzed in under two weeks. At CFPB: responsible for 100% of deregulations. The accuracy is debatable. The speed is not.",
    },
    {
      headline: "The IRS AI handles 3 million taxpayer questions",
      body: "Ask IRS resolved 90% of queries and cut call center volume by 40%. The FDA\u2019s AI assistant Elsa reads, writes, and processes internal documents. The State Department\u2019s StateChat is training diplomats at embassies.",
    },
    {
      headline: "Federal AI use cases grew 9x in one year",
      body: "GAO tracked 32 generative AI use cases across agencies in 2023. By 2024: 282. Document processing leads at 54% of adoption. 90% of agencies are using or planning AI.",
    },
    {
      headline: "",
      body: "\u201CGenerative AI use across federal agencies increased ninefold in a single year.\u201D \u2014 GAO 2025",
    },
  ],
  actThreeWorkflows: {
    intro: "Workflows AI takes over in 12 months:",
    workflows: [
      "Regulatory text analyzed and flagged across entire agency rulesets",
      "FOIA requests processed with automated PII redaction",
      "Policy memos drafted from templates and prior documents",
      "Meeting notes summarized and action items extracted",
      "Public inquiries answered with 90%+ resolution rates",
    ],
    closer:
      "What stays yours: Political judgment, stakeholder management, interagency coordination, policy nuance. But the 50% of your week that\u2019s document processing, summarization, and correspondence? That\u2019s the shift.",
  },
  demoSetup:
    "Watch AI draft a regulatory impact assessment for a proposed rule change to federal telework policy.",
  demoSystemPrompt:
    "You are a GS-14 policy analyst at a federal agency drafting a regulatory impact assessment. Write a concise RIA (300-400 words) for a proposed rule change that would limit federal telework to 2 days per week for all GS-12 and above employees. Cover: affected population, estimated cost savings from reduced office space vs. productivity impacts, stakeholder analysis (unions, agency heads, OMB), compliance burden, and a preliminary recommendation. Use proper federal document conventions and cite relevant executive orders. Be specific with projected figures.",
};
