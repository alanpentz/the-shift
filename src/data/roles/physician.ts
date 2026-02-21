import { RoleData } from "./types";

export const physician: RoleData = {
  slug: "physician",
  title: "Physician",
  hook: "Your AI scribe already sees 90% of the chart.",
  icon: "\uD83E\uDE7A",
  actOne: `You've seen the headlines. AI can read an X-ray, maybe take notes. Feels like another EHR vendor pitch.\n\nMost physicians think of AI as a documentation tool \u2014 ambient scribes, maybe some imaging triage. Useful but incremental.`,
  actTwoCards: [
    {
      headline:
        "Your AI scribe writes the note before you finish talking",
      body: "Microsoft Dragon Copilot listens to patient conversations and generates clinical notes in real time. Saves 7 minutes per encounter. Physician burnout dropped from 52% to 39% in 30 days.",
    },
    {
      headline:
        "One CT scan. Fourteen conditions. Flagged in seconds.",
      body: "Aidoc\u2019s FDA-cleared AI detects 14 critical findings in a single abdominal CT \u2014 liver injury, bowel obstruction, appendicitis, and more. 150+ US health systems, 1,600+ hospitals worldwide.",
    },
    {
      headline: "1,250+ AI medical devices are already FDA-approved",
      body: "This isn\u2019t experimental. Over 1,250 AI-enabled medical devices have FDA authorization. 873 in imaging alone. The regulatory barrier most doctors assume exists has already fallen.",
    },
    {
      headline:
        "Google\u2019s diagnostic AI outperforms primary care physicians",
      body: "In a randomized study with 105 scenarios, Google\u2019s AMIE matched or outperformed doctors across 29 of 32 clinical metrics. Not deployed yet. But the capability is here.",
    },
    {
      headline: "",
      body: "\u201CAI medical scribe adoption cut documentation time in half and reduced burnout by 13 percentage points in 30 days.\u201D",
    },
  ],
  actThreeWorkflows: {
    intro: "Workflows AI takes over in 12 months:",
    workflows: [
      "Clinical notes written in real-time from patient conversations",
      "CT scans triaged for 14+ critical conditions simultaneously",
      "Medical coding straight from chart to billing in seconds",
      "Patient portal messages drafted and ready for your sign-off",
      "Literature synthesis across thousands of papers for treatment decisions",
    ],
    closer:
      "What stays yours: Clinical judgment, procedures, patient relationships, complex diagnoses. But the 40% of your day that\u2019s documentation, coding, and admin? That\u2019s the shift.",
  },
  demoSetup:
    "Watch AI generate a differential diagnosis and treatment plan from a patient presenting with acute chest pain, shortness of breath, and elevated troponin.",
  demoSystemPrompt:
    "You are an attending physician generating a differential diagnosis and initial treatment plan. A 58-year-old male presents to the ED with acute substernal chest pain radiating to the left arm, shortness of breath, diaphoresis, and elevated troponin I at 2.4 ng/mL (normal <0.04). BP 148/92, HR 104, SpO2 94% on RA. Write a concise clinical assessment (300-400 words) including: top differential diagnoses ranked by likelihood, recommended immediate workup, initial treatment plan, and disposition recommendation. Use clinical language appropriate for an ED note. Be specific with medication dosages and diagnostic orders.",
};
