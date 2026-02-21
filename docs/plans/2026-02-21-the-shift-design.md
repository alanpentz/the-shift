# The Shift - Design Document

**Date:** 2026-02-21
**Author:** Alan Pentz
**Status:** Approved

## Overview

"The Shift" is a mobile-first interactive web app that walks knowledge workers through what AI actually does today and what's coming in 12 months. The goal is to shatter the "AI = smarter Google" mental model by showing specific tools, real data, and a live demo where AI generates a real deliverable from their profession.

**Target audience:** High-end knowledge workers (lawyers, doctors, economists, federal bureaucrats, consultants) who have only used ChatGPT and think of AI as a conversational search engine.

**Core insight:** The capability gap isn't between "AI can't do this" and "AI can do this." It's between "a developer with Claude Code can do this" and "a lawyer sitting at their desk can do this." The tooling barrier is the real story.

**Tone:** Provocative but grounded. Direct, slightly urgent, factual. Let the data be alarming on its own.

**URL/Deployment:** Vercel, public

## Architecture

### Tech Stack
- Next.js 14 (App Router) with TypeScript
- Tailwind CSS (dark editorial aesthetic)
- Framer Motion (animations/transitions)
- Anthropic Claude API (server-side route handler)
- No database, no auth

### API Key & Rate Limiting
- Anthropic API key stored as Vercel environment variable (never client-exposed)
- IP-based rate limiting: 3 demo generations per IP per day
- Server-side API route (`/api/generate`)

### Data Architecture
- Each role is a single TypeScript data file (`/data/roles/[role].ts`)
- Adding a new role = adding one data file + one demo prompt
- Initial roles: Attorney, Physician, Economist/Policy Analyst, Federal Government, Management Consultant

## User Flow

```
Landing/Hero → Role Selection → Act 1 → Act 2 → Act 3 → Live Demo → Closing
```

## Screen-by-Screen Design

### 1. Landing / Hero

Mobile-optimized, full viewport. Dark background with subtle gradient animation.

```
THE SHIFT
Your Role in 2027

AI isn't replacing you. But the way you work
is about to change more than you think.

Pick your profession.
```

### 2. Role Selection

Stacked vertically for mobile. Five full-width cards, tap to select. Each card has a minimal icon, role title, and one-line hook:

| Role | Hook |
|------|------|
| Attorney | "AI passed the bar. Now it's practicing." |
| Physician | "Your AI scribe already sees 90% of the chart." |
| Economist | "The models run themselves now." |
| Federal Government | "200,000 regulations. One AI reviewed them all." |
| Management Consultant | "McKinsey's newest associate isn't human." |

**Design:** Large tap targets (min 48px), generous spacing. Hero title 32px, body 18px. Full viewport, no scroll needed to see cards ideally.

### 3. Act 1 - "What You Think AI Does"

Full-screen dark card. Section header at top, content center, "Continue" button fixed at bottom.

~80 words per role. Conversational, second person, acknowledges their current mental model respectfully. Universal punchline: **"You're thinking about 2023's AI. This is 2026."**

#### Attorney
> You've probably heard of ChatGPT. Maybe you've asked it to summarize something or draft an email.
>
> Most attorneys think of AI as a research shortcut - a faster way to find case law, a rough draft generator that needs heavy editing, a novelty that hallucinates citations.
>
> **You're thinking about 2023's AI. This is 2026.**

#### Physician
> You've seen the headlines. AI can read an X-ray, maybe take notes. Feels like another EHR vendor pitch.
>
> Most physicians think of AI as a documentation tool - ambient scribes, maybe some imaging triage. Useful but incremental.
>
> **You're thinking about 2023's AI. This is 2026.**

#### Economist / Policy Analyst
> You've used ChatGPT to brainstorm or draft a paragraph. Maybe you've seen it write passable Python.
>
> Most economists think of AI as a better search engine - good for literature scans and first drafts, unreliable for anything that requires rigor.
>
> **You're thinking about 2023's AI. This is 2026.**

#### Federal Government
> Your agency probably sent around a memo about "responsible AI use." Maybe you've tried the chatbot.
>
> Most federal employees think of AI as a glorified autocomplete - useful for emails, risky for anything official, years away from real deployment.
>
> **You're thinking about 2023's AI. This is 2026.**

#### Management Consultant
> Your firm has an AI strategy deck. You've used Copilot to clean up a slide. Maybe you've prompted ChatGPT for a framework.
>
> Most consultants think of AI as a productivity boost - faster research, quicker first drafts, a better intern.
>
> **You're thinking about 2023's AI. This is 2026.**

### 4. Act 2 - "What AI Actually Does Today"

Scrollable card stack. Each card is one capability. 4-5 cards per role. Dark background, white text, key numbers in accent color (amber or electric blue). Progress dots at top.

#### Attorney (5 cards)

**Card 1: "Harvey AI reviews contracts faster than your associates"**
> Allen & Overy's 3,500 lawyers ran 40,000+ queries in its first pilot. 94.8% accuracy on document Q&A - exceeding human lawyer performance. $8 billion valuation. Your competitors are already using this.

**Card 2: "CoCounsel plans and executes legal research autonomously"**
> Thomson Reuters' agentic AI doesn't just search Westlaw. It builds a multi-step research plan, executes it, cites sources, and delivers a finished memo. One prompt in, research report out.

**Card 3: "EvenUp writes demand letters from case files"**
> 2,000+ PI firms. 200,000 cases resolved. $10 billion in damages secured. Firms tripled drafting output without adding headcount.

**Card 4: "eDiscovery AI reviews 10,000 documents while you sleep"**
> Relativity's AI identifies privilege, extracts facts, builds chronologies. FedRAMP authorized. The document review associate role is already shrinking.

**Card 5: The stat**
> "AI adoption among legal professionals jumped from 19% to 79% in a single year." - Clio 2024 Study

#### Physician (5 cards)

**Card 1: "Your AI scribe writes the note before you finish talking"**
> Microsoft Dragon Copilot listens to patient conversations and generates clinical notes in real time. Saves 7 minutes per encounter. Physician burnout dropped from 52% to 39% in 30 days.

**Card 2: "One CT scan. Fourteen conditions. Flagged in seconds."**
> Aidoc's FDA-cleared AI detects 14 critical findings in a single abdominal CT - liver injury, bowel obstruction, appendicitis, and more. 150+ US health systems, 1,600+ hospitals worldwide.

**Card 3: "1,250+ AI medical devices are already FDA-approved"**
> This isn't experimental. Over 1,250 AI-enabled medical devices have FDA authorization. 873 in imaging alone. The regulatory barrier most doctors assume exists has already fallen.

**Card 4: "Google's diagnostic AI outperforms primary care physicians"**
> In a randomized study with 105 scenarios, Google's AMIE matched or outperformed doctors across 29 of 32 clinical metrics. Not deployed yet. But the capability is here.

**Card 5: The stat**
> "AI medical scribe adoption cut documentation time in half and reduced burnout by 13 percentage points in 30 days."

#### Economist / Policy Analyst (5 cards)

**Card 1: "The World Bank built AI to make your policy analysis obsolete"**
> ImpactAI helps policymakers access development economics research at scale. AI-powered food insecurity predictions. Context-specific LLMs for India, Kenya, and Nigeria. Your research pipeline is being automated.

**Card 2: "The IMF uses AI to read thousands of budget documents"**
> NLP models parse entire national budgets, identifying inconsistencies, duplications, and policy contradictions. Semantic analysis for fiscal policy coherence. Work that took teams weeks runs in hours.

**Card 3: "Claude writes better Stata code than most RAs"**
> The American Economic Association documents six core AI use cases for economists: ideation, writing, research, data analysis, coding, and mathematical derivations. Claude is the top choice for econometric code.

**Card 4: "AI agents now run multi-step research workflows"**
> NBER research shows economists building agents that autonomously conduct literature reviews, write econometric code, fetch data, and coordinate complex research pipelines. Early stage, but the direction is clear.

**Card 5: The stat**
> "U.S. productivity growth hit 2.7% in 2025 - nearly double the decade average. The harvest phase of the AI J-curve has begun." - Erik Brynjolfsson, Stanford

#### Federal Government (5 cards)

**Card 1: "USAi gives every federal agency free access to Claude, GPT, and Gemini"**
> GSA launched USAi in August 2025. Twenty-plus agencies now have secure, FedRAMP-aligned access to frontier AI models. No procurement needed. The barrier you thought existed is gone.

**Card 2: "DOGE reviewed 200,000 federal regulations with one AI tool"**
> At HUD: 1,083 regulatory sections analyzed in under two weeks. At CFPB: responsible for 100% of deregulations. The accuracy is debatable. The speed is not.

**Card 3: "The IRS AI handles 3 million taxpayer questions"**
> Ask IRS resolved 90% of queries and cut call center volume by 40%. The FDA's AI assistant Elsa reads, writes, and processes internal documents. The State Department's StateChat is training diplomats at embassies.

**Card 4: "Federal AI use cases grew 9x in one year"**
> GAO tracked 32 generative AI use cases across agencies in 2023. By 2024: 282. Document processing leads at 54% of adoption. 90% of agencies are using or planning AI.

**Card 5: The stat**
> "Generative AI use across federal agencies increased ninefold in a single year." - GAO 2025

#### Management Consultant (5 cards)

**Card 1: "McKinsey's Lilli turns a prompt into a client-ready deck"**
> 75% of McKinsey's 43,000 employees use Lilli monthly. 500,000+ prompts per month. Each session eliminates ~6 minutes of manual work. At scale: 50,000+ consultant hours redeployed per month.

**Card 2: "BCG built 36,000 custom AI tools. 80% by frontline consultants."**
> Deckster optimizes slide decks. GENE handles knowledge synthesis. PRIME writes performance reviews. BCG hired 1,000 new people just for AI services demand.

**Card 3: "Ex-McKinsey consultants are training AI to replace entry-level roles"**
> ~150 former MBB consultants were contracted to train AI models on the exact tasks that junior associates do: research synthesis, slide creation, data analysis.

**Card 4: "The pyramid is becoming an obelisk"**
> McKinsey is planning layoffs of up to 10% in non-client-facing roles. Starting salaries frozen for three years. Harvard Business Review says the traditional consulting pyramid - lots of juniors, few seniors - is flattening.

**Card 5: The stat**
> "McKinsey projects 45% of current consulting work activities could be automated by generative AI."

### 5. Act 3 - "What's Coming in 12 Months"

Visual shift - darker background, subtle gradient pulse. 3 cards.

**Card 1: "The people building these systems are telling you" (universal)**
> Dario Amodei, CEO of Anthropic: AI that exceeds the cognitive capabilities of most humans is arriving in late 2026 or early 2027. Sam Altman, CEO of OpenAI: 30-40% of tasks in the economy will be done by AI in the not very distant future. These aren't pundits. They're the ones building it.

**Card 2: "The adoption curve is vertical" (universal)**
> Federal agencies went from 32 to 282 AI use cases in one year. Accounting firm AI adoption jumped from 9% to 41% in one year. Corporate legal AI adoption doubled from 23% to 52% in one year. This isn't a 10-year transition.

**Card 3: Role-specific workflows AI takes over**

**Attorney:**
> **Workflows AI takes over in 12 months:**
> - First-draft briefs, motions, and memos from a single prompt
> - Full case research plans executed and cited without supervision
> - Document review across 10,000+ files with privilege flagging
> - Contract redlining against your firm's standards
> - Demand letter generation from raw case files
>
> **What stays yours:** Client judgment, courtroom advocacy, negotiation, strategic counsel. But the 60% of your week that's research, drafting, and review? That's the shift.

**Physician:**
> **Workflows AI takes over in 12 months:**
> - Clinical notes written in real-time from patient conversations
> - CT scans triaged for 14+ critical conditions simultaneously
> - Medical coding straight from chart to billing in seconds
> - Patient portal messages drafted and ready for your sign-off
> - Literature synthesis across thousands of papers for treatment decisions
>
> **What stays yours:** Clinical judgment, procedures, patient relationships, complex diagnoses. But the 40% of your day that's documentation, coding, and admin? That's the shift.

**Economist / Policy Analyst:**
> **Workflows AI takes over in 12 months:**
> - Literature reviews across thousands of papers, synthesized and cited
> - Econometric code written, debugged, and interpreted from plain English
> - Budget documents parsed for inconsistencies across hundreds of pages
> - Policy briefs drafted from data inputs and research summaries
> - Data visualization generated from natural language descriptions
>
> **What stays yours:** Model design, causal inference, political judgment, institutional knowledge. But the 50% of your week that's coding, literature scanning, and report drafting? That's the shift.

**Federal Government:**
> **Workflows AI takes over in 12 months:**
> - Regulatory text analyzed and flagged across entire agency rulesets
> - FOIA requests processed with automated PII redaction
> - Policy memos drafted from templates and prior documents
> - Meeting notes summarized and action items extracted
> - Public inquiries answered with 90%+ resolution rates
>
> **What stays yours:** Political judgment, stakeholder management, interagency coordination, policy nuance. But the 50% of your week that's document processing, summarization, and correspondence? That's the shift.

**Management Consultant:**
> **Workflows AI takes over in 12 months:**
> - Client-ready slide decks generated from a single prompt
> - Market research synthesized from thousands of sources in minutes
> - Due diligence documents analyzed across entire data rooms
> - First-draft proposals and engagement letters
> - Knowledge search across decades of past engagements
>
> **What stays yours:** Client relationships, strategic synthesis, organizational politics, senior judgment. But the 50% of your week that's research, slide-building, and data analysis? That's the shift.

### 6. Live Demo

Clean screen. Brief setup text, "Generate" button, streaming text area.

**Setup prompts per role:**

| Role | Prompt |
|------|--------|
| Attorney | "Watch AI draft a client memo analyzing whether a non-compete clause is enforceable under the FTC's 2024 rule." |
| Physician | "Watch AI generate a differential diagnosis and treatment plan from a patient presenting with acute chest pain, shortness of breath, and elevated troponin." |
| Economist | "Watch AI produce a policy brief on the labor market implications of a 25% tariff on semiconductor imports." |
| Federal Government | "Watch AI draft a regulatory impact assessment for a proposed rule change to federal telework policy." |
| Consultant | "Watch AI write an executive summary recommending whether a mid-market manufacturing firm should acquire a competitor." |

**Behavior:**
- Tap "Generate" - button shows pulse animation
- Claude API streams response token by token into dark card
- Output: 300-400 words, substantive and role-appropriate
- ~10-15 seconds with streaming
- Below output: "This took 12 seconds. How long would it take you?"
- Rate limit message after 3 uses: "You've seen enough to get the picture."

**API implementation:**
- POST to `/api/generate` with role identifier
- Server-side route handler calls Anthropic API with role-specific system prompt
- Stream response back to client using ReadableStream
- IP-based rate limiting via headers

### 7. Closing

Single full-viewport screen. No buttons. Scroll to reveal.

> Only 21% of workers use AI in their job today.
>
> Only 2% say most of their work is done with AI.
>
> The demo you just saw? That's the floor, not the ceiling. These systems are improving every month.
>
> Matt Shumer compared this moment to February 2020 - the "this seems overblown" phase of something much bigger.
>
> The shift isn't that your role disappears. It's that someone who uses these tools will do in an afternoon what used to take you a week.
>
> The question is whether that someone is you.

Small credit: "Built by Alan Pentz" with link.

## Visual Design

- **Dark editorial, cinematic** - dark backgrounds (#0a0a0a to #1a1a1a), sharp white typography
- **Accent color:** Amber or electric blue for key statistics and numbers
- **Typography:** System font stack or Inter/Geist for clean readability
- **Animations:** Framer Motion - fade-ins, slide-ups, staggered reveals. Subtle, not flashy.
- **Mobile-first:** All designs optimized for phone. Desktop is a nice-to-have.

## File Structure

```
the-shift/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Landing + role selection
│   │   ├── [role]/
│   │   │   └── page.tsx          # Full experience for a role
│   │   └── api/
│   │       └── generate/
│   │           └── route.ts      # Claude API endpoint
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── RoleCard.tsx
│   │   ├── ActOne.tsx
│   │   ├── ActTwo.tsx
│   │   ├── ActThree.tsx
│   │   ├── LiveDemo.tsx
│   │   └── Closing.tsx
│   └── data/
│       └── roles/
│           ├── attorney.ts
│           ├── physician.ts
│           ├── economist.ts
│           ├── federal.ts
│           └── consultant.ts
├── public/
├── docs/
│   └── plans/
│       └── 2026-02-21-the-shift-design.md
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Research Sources

All data in Act 2 and Act 3 comes from verified 2025-2026 sources including:
- Clio Legal Trends Report, Thomson Reuters, Harvey AI, EvenUp, Relativity
- Microsoft Dragon Copilot, Aidoc, FDA AI device database, Google AMIE research
- AEI, AEA, NBER, World Bank, IMF
- GSA USAi, GAO reports, DOGE regulatory tools
- McKinsey, BCG, Bain, HBR, Bloomberg
- Pew Research, St. Louis Fed, Brynjolfsson/Stanford, Gartner, Mercor APEX
- Matt Shumer's viral post, Dario Amodei, Sam Altman, Jensen Huang
