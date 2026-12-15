# How Swedish companies are using AI for coding and daily work

- **Date:** 2026-10-01
- **Type:** primary-source research and harness recommendations
- **Geographic emphasis:** Sweden, with one global software-delivery study used as a comparison
- **Status:** evidence snapshot, not a claim that every employee or Swedish company works this way

## Executive answer

The clearest Swedish pattern is not “everyone is vibe coding.” It is a progression from approved assistants inside existing work tools, through repeatable task-specific workflows, to tightly controlled agents. Large companies can fund the platform, legal, security and enablement work needed to move further along that progression. Small companies often start with ready-made tools for text, administration or a narrowly valuable business process, and are more constrained by skills, integration, data quality and access to sustained expert help.

The national baseline matters. In 2025, 35.0% of Swedish enterprises with at least 10 employees reported using at least one of eight broad AI technology categories. Usage was 30.8% among small enterprises, 49.6% among medium enterprises and 71.9% among large enterprises. These figures are self-reported, exclude firms with fewer than 10 employees from the main survey, cover much more than generative AI or coding, and have a time-series break between 2021 and 2023. They therefore show an adoption gap, not the prevalence of coding agents. Among firms that considered AI but did not adopt it, 74.7% cited lack of relevant expertise; the most common reported purposes among adopters were marketing/sales and administration/management. ([SCB 2025 report](https://www.scb.se/contentassets/13819b76125e4a43b496ffc3b22d36ec/fd9901_2025a01_br_nvftbr2501eng.pdf), [SCB 2026 synthesis](https://www.scb.se/en/finding-statistics/statistics-by-subject-area/research-and-the-digital-society/ovrigt/artificial-intelligence-in-sweden/pong/statistical-news/artificial-intelligence-in-sweden-2026/))

The strongest transferable findings are:

1. **The scarce skill is increasingly specification and verification, not typing code.** Spotify reports that effective prompts describe an end state, state preconditions, include examples, define success as tests, and keep each task bounded. Its experience also shows that agents need deterministic feedback from formatters, builds and tests before a pull request exists. ([Spotify context engineering](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2), [Spotify verification loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3))
2. **AI amplifies the delivery system around it.** Spotify's 2026 quality review says the increased volume of change outpaced some verification controls even though its incident review had not identified AI-authored code as a material direct contributor. DORA's 2025 survey likewise found positive associations with throughput and product performance but a negative association with delivery stability, and argues that platforms, testing and fast feedback determine whether local gains become organizational gains. These are observational and company-internal findings, not randomized causal estimates. ([Spotify quality review](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity), [DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report))
3. **Successful adoption is a team capability.** Scania made enterprise AI licenses broadly available but paired that with legal/security guardrails and team-based onboarding. SEB split its general-purpose rollout between GitHub tools for developers and Microsoft 365 Copilot for non-developers. Neither case establishes a causal productivity number, but both show that the unit of change is the workflow and team, not an isolated prompt course. ([Scania case](https://openai.com/index/scania/), [SEB Q4 2025 transcript](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/A9991A2999126B98C1258D8F0032ABC1/%24FILE/SEB_Q4_2025_transcript.pdf))
4. **Governance is being embedded into delivery rather than left as a policy document.** Spotify limits agent tools and runs agents in restricted containers; Lovable describes risk-classifying pull requests and requiring human review for high-risk work; H&M reports a group structure for ethical AI with board reporting; Ericsson reports a cross-functional responsible-AI program. ([Spotify verification loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3), [Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable), [H&M 2025 report](https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-sustainability-report-2025.pdf), [Ericsson 2025 annual report](https://www.ericsson.com/492f5d/assets/local/investors/documents/2025/annual-report-2025-en.pdf))
5. **For a reusable harness, the highest-value investments are a single real verification gate, explicit authority boundaries, versioned context, risk-based human review, and measurements of outcomes and rework.** More agents should come later, after those foundations are measurable.

## Research method and evidence rules

This report answers: how are corporations using AI in daily software development and knowledge work; which human skills and workflows recur; and which practices should transfer into this repository's reusable harness?

Only sources that own or directly observed the claim were used: company engineering posts and reports, official company statements, government statistics and reports, official regulator guidance, and vendor case studies that quote the customer. Vendor case studies are treated as jointly produced first-party evidence but also as marketing material. Job advertisements are evidence of intended capability and hiring direction, not evidence that a workflow is already deployed.

Evidence labels used below:

- **Deployed:** the company says the workflow or tool is in use.
- **Pilot/rollout:** the company says it is testing or rolling out the practice; scale may be partial.
- **Direction signal:** a partnership, job description or future plan; it must not be read as adoption evidence.
- **Inference:** a conclusion drawn across sources; it is explicitly separated from the evidence.

Company-reported adoption, time saved, pull-request counts and productivity estimates were not independently audited for this research. They are useful operational evidence, but comparisons across companies are unsafe because the denominators, task mixes and measurement methods differ.

## Swedish evidence: large-company practices

### Spotify: coding agents as a platform capability

**Evidence status: deployed at scale; unusually detailed first-party engineering evidence.**

Spotify's June 2026 account reported that more than 99% of engineers used AI coding tools weekly, 94% said AI made them more productive, and pull-request frequency had increased 76%, with the “vast majority” of pull requests authored by a developer working with an AI agent. These are Spotify's internal usage, survey and repository measures; the publication does not establish that AI alone caused the PR increase or that PR count equals customer value. ([Spotify, June 2026](https://www.engineering.atspotify.com/2026/6/code-with-claude-coding-is-no-longer-the-constraint))

The important story is the surrounding system. Spotify first used deterministic Fleet Management/Fleetshift automation for repeated changes. It then inserted a coding agent only for the code transformation while retaining repository targeting, pull-request creation, review and production merge infrastructure. Its internal CLI could select agents/models, call formatting and linting through MCP, judge diffs, upload logs and capture traces. By November 2025, Spotify said teams had merged more than 1,500 agent-generated pull requests and estimated 60–90% time savings for the reported migration class. The agent was also exposed through Slack and GitHub Enterprise so an interactive agent could gather task context before handing a prompt to the coding agent. ([Spotify Honk part 1](https://www.engineering.atspotify.com/2025/11/spotifys-background-coding-agent-part-1))

Spotify's context-engineering guidance is concrete:

- describe the desired end state rather than over-prescribing steps;
- state when the agent must not act because a precondition is absent;
- supply representative code examples;
- make the goal verifiable, ideally with tests;
- ask for one change at a time;
- ask the agent what the prompt was missing, then improve the reusable prompt;
- version-control large static prompts so they can be tested and evaluated;
- expose only necessary tools, because each tool expands unpredictability.

Spotify implemented a constrained `verify` abstraction over heterogeneous build systems, a limited Git interface that could forbid pushing or changing origins, and an allowlisted shell. It intentionally required callers or separate workflow agents to condense relevant context before execution instead of giving the coding agent broad search access. ([Spotify Honk part 2](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2))

The verification design combines deterministic checks and a model-based scope check. Relevant format, build and test verifiers run before a pull request can open; failures return compact diagnostics. A later LLM judge compares the prompt with the diff to catch out-of-scope changes. Spotify reported that this judge vetoed about one quarter of thousands of sessions and that the agent corrected course about half of those times, but it also stated that it had not yet invested in judge evals. The agent itself had limited repository and verifier access and ran in a container with few binaries and virtually no access to surrounding systems. ([Spotify Honk part 3](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3))

Spotify's September 2026 quality review is the most useful caution. It reported that an automated dependency upgrade passed checks but failed in production, and that the increased volume of change grew faster than some review, testing, rollout and observability controls. Spotify responded with stronger safeguards, rollback capacity, broader quality signals and scheduling automated changes during owning teams' working hours. Its incident review had not found AI-authored code to be a material direct contributor so far, while complexity and PR size were warning signals still under observation. ([Spotify quality review](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity))

**Transferable lesson:** a coding agent becomes dependable through the delivery platform: bounded context, small authority, deterministic verification, traceability, safe rollout and feedback from production. Prompting is one component, not the system.

### Scania: team-based adoption with early guardrails

**Evidence status: deployed enterprise assistant; qualitative outcomes.**

Scania described making ChatGPT Enterprise licenses widely available so engineering and operations teams could experiment. Legal and security functions were involved from the outset and published clear guidelines. Scania required onboarding by whole teams rather than isolated individuals, then integrated AI use into lean and continuous-improvement processes. The source reports strong bottom-up demand and early gains in productivity, quality and operational workflows but gives no adoption denominator, controlled comparison or quantified saving; agent capabilities and deeper workflow integration were still described as exploration in November 2025. ([OpenAI/Scania case, 2025-11-19](https://openai.com/index/scania/))

**Transferable lesson:** train a working team on one shared workflow and its guardrails, then let that team improve the workflow together. Individual prompt fluency without shared review and data rules is brittle.

### SEB: separate developer and knowledge-work lanes in a regulated bank

**Evidence status: pilot-to-production transition and active rollout; benefits not quantified.**

SEB's Q4 2025 reporting said it scaled some early AI use cases from pilots into production, continued rolling out GitHub tools to developers and Microsoft 365 Copilot to non-developers, and intended to focus next on process-heavy operations and customer-facing capabilities. Its quarterly report separately described the rollout as having commenced for relevant staff with “promising efficiency gains,” but did not publish the measurement or a causal estimate. ([SEB Q4 2025 transcript](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/A9991A2999126B98C1258D8F0032ABC1/%24FILE/SEB_Q4_2025_transcript.pdf), [SEB Q4 2025 report](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/817B05C9C774AF2BC1258D8E001CE841/%24FILE/Q425_Quarterly_report.pdf))

SEB's 2025 annual report named AI work in HR, risk management, transaction monitoring, financial-crime prevention and Know Your Customer analysis. This establishes a broad portfolio in sensitive workflows, but the annual-report wording does not disclose model choices, human-review design, error rates or production coverage. ([SEB Annual Report 2025](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/DDD5BF8FF91FEE99C1258DAE003E11E6/%24FILE/SEB_Annual_Report_2025_A4_ENG.pdf))

**Transferable lesson:** use separate, approved lanes for coding and general knowledge work, while central governance and a common measurement method span both. A financial institution's public disclosure is necessarily less implementation-specific than Spotify's engineering blog; absence of detail is not evidence of absence.

### Klarna: broad employee access plus product automation

**Evidence status: deployed, high self-reported adoption; older snapshot and vendor/press evidence.**

In May 2024 Klarna said 90% of staff were using generative AI daily. OpenAI's customer account says Klarna made ChatGPT Enterprise available to all employees and observed use from software building to customer service; it also lists function-level adoption in communications, marketing and legal. The same account reports first-month customer-service metrics including 2.3 million conversations, a 25% reduction in repeat inquiries and resolution time falling from 11 minutes to under two. These are Klarna/OpenAI-reported measures from 2024 and should not be treated as current 2026 staffing or service guarantees. ([Klarna newsroom, 2024-05-14 entry](https://www.klarna.com/international/press/), [OpenAI/Klarna case](https://openai.com/index/klarna/))

**Transferable lesson:** broad experimentation can reveal use cases quickly, but strong headline metrics from a supplier case study need a date, denominator and durability check before becoming a harness target.

### Sandvik Coromant: AI inside the existing sales workflow

**Evidence status: deployed knowledge-work assistant; vendor-authored customer case.**

Sandvik Coromant used Microsoft Copilot for Sales inside Outlook, Teams and Dynamics 365 for email summaries and drafts, contact updates, meeting recaps, opportunity summaries and customer context. Its representatives reported an average 20 minutes saved per day on email summaries, reduction of adding a CRM note from at least three minutes to about 10 seconds, and daily improvement to customer-data maintenance. The case was published in July 2024 and is Microsoft-authored, so the figures should be treated as customer-reported task measurements rather than independent organizational ROI. ([Microsoft/Sandvik Coromant case](https://www.microsoft.com/en/customers/story/1785448033474736158-sandvik-coromant-microsoft-copilot-for-sales-discrete-manufacturing-en-sweden))

**Transferable lesson:** the most repeatable knowledge-work gains come from placing AI where the source data and next action already live, rather than asking employees to move material into a separate public chatbot.

### H&M and Ericsson: governance structures, plus direction signals

**Evidence status: governance deployed; engineering use cases vary from current programs to future direction.**

H&M's 2025 annual report says the group has a data-protection and ethical-AI structure with regular management and board reporting. Its prior corporate-governance report describes policies, regional data-privacy roles, required data-protection training for office employees and store managers, and a Business Tech team providing group-wide support for ethical AI. This is governance evidence, not evidence of a particular coding assistant or adoption rate. ([H&M 2025 report](https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-sustainability-report-2025.pdf), [H&M 2024 governance report](https://hmgroup.com/wp-content/uploads/2025/03/HM-Group-Corporate-governance-report-2024.pdf))

Ericsson's 2025 annual report says a dedicated cross-functional responsible-AI program is anchored in its technology policy and applies foundational requirements to employees engaged with AI. In February 2026 Ericsson and Mistral announced co-development aimed at legacy-code translation, AI-assisted 6G research and custom agents for complex Networks workflows. That partnership is a concrete program and intended use-case portfolio, not proof that all three workflows were in daily production at publication time. ([Ericsson Annual Report 2025](https://www.ericsson.com/492f5d/assets/local/investors/documents/2025/annual-report-2025-en.pdf), [Ericsson–Mistral announcement, 2026-02-19](https://www.ericsson.com/en/news/2026/2/mistral-ai-and-ericsson-partner-to-drive-ai-innovation-in-telecom))

Volvo Cars' September 2026 Applied AI Lead advertisement is an additional **direction signal**, not deployment evidence. It describes a desired capability spanning requirements, architecture, source code, CI/CD, testing, documentation and operational data, with RAG/Graph-RAG, agentic workflows, evaluation, observability, secure deployment and responsible-AI practices. The breadth is useful because it shows the role companies are starting to hire for: an AI engineer who joins knowledge, workflow, evaluation and operations rather than only writing prompts. ([Volvo Cars job description](https://jobs.volvocars.com/job/Gothenburg-Software-Engineer-40531/1428206033/))

## Swedish evidence: small companies and startups

### What the national SME case studies actually show

**Evidence status: six anonymized cases based on 2024/2025 fieldwork; useful for patterns, not company identification.**

Tillväxtverket commissioned interviews and case studies covering Swedish SMEs and deliberately reports them by company type rather than name. The report says SMEs mainly sought efficiency in existing processes, needed practical and continuing support, and wanted sector-specific networks. It also found that competence in procurement, information security, confidentiality and law mattered, although most interviewed firms prioritized immediate operational concerns. ([Tillväxtverket SME report, pp. 43–44](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf))

The cases show materially different maturity levels:

- An approximately 20-person automotive supplier put AI-generated sales and marketing text into operation, but its demand-forecasting tool never became reliable enough for practical use and internal knowledge retrieval remained exploratory. It cited lack of continuity in external support and internal capability as constraints. ([Tillväxtverket SME report, pp. 44–45](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf))
- An approximately 200-person packaging company used AI in order processing and reported saving 3–5 hours per work week. Targeted training and practical examples improved acceptance, while integration with existing systems was harder than expected. ([Tillväxtverket SME report, pp. 45–46](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf))
- A two-person design company used AI for multilingual product and marketing text, customer communication, analysis and integrations with ecommerce/CRM systems, but depended on costly external expertise and struggled to find tools suited to its visual needs. ([Tillväxtverket SME report, pp. 47–48](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf))
- A 26-person manufacturer had only experimented with language models for internal policy and survey documents, while a roughly 40-person architecture firm limited use to tests and workshops and cited competence, creative control, data-security and confidentiality concerns. Neither case supports a claim of broad production adoption. ([Tillväxtverket SME report, pp. 48, 50–51](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf))

**Transferable lesson:** an SME should start with one measurable process where data and review are manageable. A cheap prototype is not a successful deployment if predictions are unreliable, integration is unfinished, or nobody can maintain it after external support ends.

### Lovable: an advanced practitioner workflow inside a Swedish startup

**Evidence status: deployed by one named engineer; not a company-wide policy or benchmark.**

A Lovable engineer described moving from plan mode and conventional review in January 2026 to a task-writing agent, multiple implementation/review agents and 10-PR stacks by June. He reported growing from 20–30 to more than 150 merged pull requests in a productive week. He also described a markdown risk policy that classifies diffs and metadata, deterministic enforcement through GitHub rules, mandatory human review for high-risk changes, specialized local review agents, fresh context per task and small stacked PRs. The author explicitly says his token spending and workflow are unusually aggressive and that outcome, not token consumption or PR volume, is what matters. ([Lovable practitioner report, 2026-07-03](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable))

The same account contains two cautions particularly relevant to a harness: a 6,000-line pull request passed AI review but revealed new real issues after it was split, and AI review quality was said to drop with large changes; human attention moved toward architecture decisions, RFCs/ADRs and high-risk changes, but the author had no settled answer for preserving the learning and knowledge diffusion previously supplied by human code review. ([Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable))

**Transferable lesson:** use this as an upper-bound experiment, not a default operating model. Its durable ideas are risk routing, small changes, fresh context, specialized reviews, deterministic enforcement and deliberate human attention. The extreme throughput and spend are not appropriate success metrics for most teams.

### Kbag: a micro-business builds a software-enabled operation

**Evidence status: deployed product described in a vendor story; outcome not independently verified.**

A Stockholm-area groundworks operator and a technically experienced collaborator used Lovable to build the first version of an address-based pricing and routing platform in three weeks for roughly $500 in tool cost. The resulting system integrates live vehicle data and gives customers, drivers and dispatchers distinct views; the company says it grew from one to five trucks within three months. The story is useful because domain expertise and architecture remained human inputs while AI reduced implementation cost. It is a Lovable customer story, however, and does not provide an independent financial audit, code-quality assessment or ongoing maintenance cost. ([Lovable/Kbag case, 2026-09-10](https://lovable.dev/blog/kbag-logistics))

**Transferable lesson:** AI can lower the cost of making a narrow internal or customer-facing tool, but a domain model, integration design, operational ownership and production controls remain necessary.

## What people need to learn

The recurring skill is better described as **AI-assisted work design** than prompt engineering. Prompt wording matters, but value depends on framing, context, evidence, authority, review and improvement.

| Skill | Observable behavior | Why it matters |
|---|---|---|
| AI literacy and data judgment | Knows approved tools, classifies data before sharing it, recognizes hallucination and bias risks, and knows when a human decision is mandatory | Swedish employers control workplace processing; IMY warns that public services without an appropriate data-processing agreement can put an employer in conflict with GDPR, and recommends employer-controlled procurement, configuration and policy. ([IMY generative-AI/GDPR guidance](https://www.imy.se/globalassets/dokument/rapporter/gdpr-vid-anvandning-av-generativ-ai_imy-2024-9162.pdf)) |
| Outcome specification | States the problem, acceptance examples, constraints, preconditions, non-goals and denied behavior | Spotify found outcome-oriented prompts, preconditions, examples and tests more reliable than vague or exhaustively prescriptive prompts. ([Spotify context engineering](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2)) |
| Context engineering | Selects only relevant code, decisions, examples and interfaces; keeps reusable knowledge versioned; starts fresh context for separate tasks | More context is not automatically better. Both Spotify and the Lovable practitioner reduce or partition context to improve predictability. ([Spotify context engineering](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2), [Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable)) |
| Verification literacy | Turns requirements into tests, runs the real repository gate, reads failures, tests denied/error paths and separates “builds” from “is correct” | Spotify's deterministic verifiers prevent a PR from opening on formatter/build/test failure, while its own production incident shows that passing available checks is not sufficient. ([Spotify verification loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3), [Spotify quality review](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity)) |
| Architecture and review judgment | Reviews boundaries, data flow, security, operational effects and rollback rather than only syntax; challenges oversized changes | Faster code creation increases the value of design and verification. Lovable routes human attention to architecture/high-risk decisions and distrusts very large PRs. ([Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable)) |
| Agent orchestration | Splits independent tasks, gives each worker a bounded goal and fresh context, uses durable artifacts, and keeps overlapping writes serialized | Specialized workers can reduce context competition, but each agent and tool also expands cost and failure surface; Spotify deliberately constrains its agent. ([Spotify context engineering](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2)) |
| Risk-based delegation | Grants the minimum tool authority, escalates sensitive changes, and keeps merging, production access and secrets outside ordinary agent reach | Spotify's sandbox and limited Git/tool interfaces and Lovable's risk lanes are two implementations of the same control principle. ([Spotify verification loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3), [Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable)) |
| Evaluation and measurement | Baselines cycle time, acceptance, rework, incidents and human corrections; evaluates prompts/models on representative tasks | DORA describes AI as an amplifier and finds that delivery stability can decline without strong systems; Spotify says structured evals were still a needed investment. ([DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), [Spotify verification loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3)) |
| Team learning | Shares patterns, failed prompts, examples and guardrails; onboards whole teams; keeps experts available after pilots | Scania used team onboarding, while Tillväxtverket's SME cases repeatedly identify internal competence and continuity of support as constraints. ([Scania case](https://openai.com/index/scania/), [Tillväxtverket SME report](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf)) |

AI literacy is also an organizational obligation, not merely a career preference. The European Commission's current FAQ says AI Act Article 4 has applied since 2 February 2025; after the July 2026 amendment, providers and deployers still must take measures supporting staff AI literacy, while no specific “sufficient” level is prescribed. Supervision and enforcement began in August 2026. This report is not legal advice; a Swedish employer should map its own role and systems with qualified counsel. ([European Commission AI literacy FAQ](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers))

## A practical corporate operating model

The evidence supports a four-lane model. This is an inference and recommendation, not a description of one company's policy.

| Lane | Example work | Agent authority | Required control |
|---|---|---|---|
| 1. Assist | Draft, summarize, explain, search approved knowledge | Read approved sources; no external action | Human verifies sources and final output; data classification applies |
| 2. Local change | Write tests, documentation, small refactors, analysis | Edit an isolated branch/worktree and run approved local tools | Deterministic verification; human owns the result |
| 3. Proposed change | Multi-file feature or migration that opens a PR | Create commits/PRs through constrained interfaces; no direct production authority | Risk classification, independent review, CI, security checks and explicit ownership |
| 4. Controlled automation | Repeated fleet changes or narrow business processes | Background execution in a sandbox with narrowly scoped credentials | Precondition checks, evaluation set, full trace, rollback, budgets, monitoring and human escalation |

Knowledge work can use the same lanes. Drafting an internal memo is Lane 1; updating an approved CRM record might be Lane 2; sending a customer communication or changing a financial workflow is at least Lane 3; autonomous customer or production actions belong in Lane 4 only after the organization has evidence, controls and accountable owners.

## Recommendations for this AI harness

### Priority 0: preserve and deepen the safety spine

1. **Keep one definition of done.** The harness should expose the repository's real `node scripts/verify.mjs` gate through a narrow verifier interface and must not let an agent substitute its own summary for the exit code. Return compact failure evidence to the agent and retain the full log for the human.
2. **Make authority explicit per workflow.** Define read, local-write, Git, network, secret, pull-request and publication capabilities separately. Default to read-only; allow only one scoped writer when files overlap; keep push, merge, release and production actions outside ordinary coding-agent authority.
3. **Add a risk declaration before action.** Classify changes by security boundary, data sensitivity, production impact, ownership, reversibility and size. High-risk work should always require human review; low-risk work still requires the verification gate.
4. **Treat instructions as versioned code.** Store reusable prompts, skills, examples, preconditions and failure cases in the repository. Each workflow should name its inputs, expected artifact, verifier and termination condition.
5. **Adopt an employer-controlled data rule.** Do not place secrets, personal data, customer data or proprietary code into an unapproved service. Record approved tools, accounts, retention/training settings, processor agreements and allowed data classes. IMY specifically recommends employer control, procurement for intended use and appropriate processor agreements for workplace generative AI. ([IMY guidance](https://www.imy.se/globalassets/dokument/rapporter/gdpr-vid-anvandning-av-generativ-ai_imy-2024-9162.pdf))

### Priority 1: make learning and quality measurable

6. **Create a small representative evaluation set.** Include a documentation edit, bounded bug fix, test addition, refactor, denied security path and intentionally impossible task. Score acceptance-test pass rate, out-of-scope edits, human corrections, retries, time, cost and verification result.
7. **Measure flow and quality together.** Baseline lead time, review time, deployment frequency, change-failure rate, recovery time, rework, escaped defects and developer experience before scaling. Do not use tokens, generated lines or pull-request count alone as productivity.
8. **Create a prompt/context improvement loop.** After a task, capture only durable lessons: missing preconditions, useful examples, recurring commands and verifier gaps. Keep transient reasoning and raw conversations out of shared project trackers.
9. **Use independent review selectively.** For material changes, fan out read-only reviews for behavior, architecture/security and maintainability, then deduplicate findings. Reviewers receive the requirement, diff and actual gate evidence rather than the implementer's entire conversational history.
10. **Teach teams with real repository tasks.** Run short sessions in which a whole team scopes, delegates, verifies and reviews one normal change. Keep prompt phrasing secondary to data rules, task boundaries, tests and accountability.

### Priority 2: add autonomy only after evidence

11. **Pilot one background workflow.** Choose a repetitive, reversible maintenance task with strong existing tests. Run it in an isolated environment, prohibit publication, compare against a human baseline and require manual acceptance until the eval results are stable.
12. **Add model routing after task data exists.** Use smaller/cheaper models for bounded extraction or boilerplate only when evaluation shows they are adequate; reserve stronger models for ambiguous planning and review. A Spotify practitioner reported a 90% Claude Code token reduction by routing bulk reading and boilerplate writing through cheaper Portal workers, but that is one internal experiment rather than a general cost guarantee. ([Spotify Portal experiment, 2026-09-03](https://www.engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90))
13. **Do not copy high-throughput agent swarms by default.** Add parallel workers only for independent read-only analysis or clearly partitioned changes. The Lovable experience is valuable for risk controls and context partitioning, not as evidence that every team should target hundreds of PRs per week.
14. **Connect agents to a stable internal platform, not every underlying tool.** Give agents small operations such as `verify`, `search-approved-docs` or `propose-change`; keep build-system variation, credentials, logging and policy behind those interfaces. This is the architectural pattern common to Spotify's verifier and Scania's centrally enabled rollout.

## Twelve-week learning roadmap

### Weeks 1–2: safe individual use

- Learn the approved-tool and data-classification policy.
- Practice a five-part request: objective, relevant context, constraints/non-goals, acceptance examples and required evidence.
- Use AI for explanation, summarization and drafting on non-sensitive material; verify every factual output against the source.
- Keep a short failure log: missing context, invented fact, wrong assumption, unsafe suggestion or unusable format.

**Exit evidence:** complete the same three tasks with repeatable prompts and no policy violation; explain when not to use the tool.

### Weeks 3–4: supervised coding

- Work only on small, reversible tasks in a non-default branch or isolated worktree.
- Ask for tests or acceptance evidence before implementation.
- Inspect every diff; learn to reject unrelated refactoring and disabled tests.
- Run the repository's real verification gate and preserve its output.

**Exit evidence:** three accepted small changes with green verification, no out-of-scope edits and a written explanation of the human review.

### Weeks 5–6: context engineering

- Map the minimum files, architecture decisions, examples and commands needed for a task.
- Write preconditions and explicit stop conditions.
- Turn one repeated task into a versioned skill or prompt with examples and a verification contract.
- Compare a minimal context package with a broad one using the same task.

**Exit evidence:** the reusable instruction succeeds on multiple representative examples and fails safely when a precondition is absent.

### Weeks 7–8: review, security and governance

- Practice threat modeling for agent tool access and untrusted repository/input content.
- Test denied paths: secret access, unsafe command, unauthorized network/publication, invalid input and missing ownership.
- Perform separate behavior and security reviews from fresh context.
- Learn the organization's incident, rollback and personal-data escalation paths.

**Exit evidence:** a red-team fixture proves the workflow refuses or safely contains prohibited actions.

### Weeks 9–10: orchestration

- Delegate independent discovery and review tasks to separate read-only workers.
- Use durable, small artifacts for scope, plan, evidence and findings.
- Keep a single writer for overlapping code.
- Set retry, token/time and termination limits.

**Exit evidence:** a multi-step workflow completes one medium task with less context duplication and no authority expansion compared with a single-agent baseline.

### Weeks 11–12: evaluation and operating decision

- Run the representative evaluation set against the current workflow and one proposed change.
- Compare success, correction effort, cost, lead time, rework and developer experience.
- Review failures with developers, security/legal and the business owner.
- Decide to adopt, revise, constrain or stop; publish the evidence and limitations.

**Exit evidence:** a short decision record links every adoption claim to measured results and names the owner, permitted scope and next review date.

## Risks and unanswered questions

- **Selection bias:** companies publish successful or strategically important programs; abandoned pilots and ordinary failures are underrepresented.
- **Measurement mismatch:** weekly users, prompts, pull requests, time saved and customer outcomes are different measures and cannot be combined into a ranking.
- **Self-report and vendor influence:** several cases are written by tool vendors with customer quotes. They are evidence of the reported workflow, not neutral ROI audits.
- **Scale mismatch:** Spotify's platform investment and Lovable's high-token practitioner workflow are not directly transferable to a small Swedish employer.
- **Quality displacement:** code generation can move the bottleneck into review, testing, rollout, observability and incident response; both Spotify and DORA explicitly surface that risk. ([Spotify quality review](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity), [DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report))
- **Skill atrophy and knowledge diffusion:** if agents perform implementation and review, teams need another deliberate mechanism for learning architecture and spreading standards. Lovable's practitioner identifies this as unresolved. ([Lovable practitioner report](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable))
- **Data and labor questions:** privacy, confidentiality, monitoring, intellectual property, employee participation and role redesign need governance before scale. The cited IMY guidance addresses personal-data control; it does not resolve every employment or IP question.
- **Regulatory change:** the AI Act and official guidance are still evolving. Recheck the Commission, Swedish regulators and counsel before using this document as a compliance basis.

## Source register

| Source | Date | Organization/company | Source type | What it supports | Important limitation |
|---|---:|---|---|---|---|
| [SCB: AI use in enterprises 2025](https://www.scb.se/contentassets/13819b76125e4a43b496ffc3b22d36ec/fd9901_2025a01_br_nvftbr2501eng.pdf) | 2025-12-11 | Statistics Sweden | Official statistics/report | Adoption by size, purposes, blockers and survey method | Broad AI categories, self-report, 10+ employees in main sample, time-series break |
| [SCB: AI in Sweden synthesis](https://www.scb.se/en/finding-statistics/statistics-by-subject-area/research-and-the-digital-society/ovrigt/artificial-intelligence-in-sweden/pong/statistical-news/artificial-intelligence-in-sweden-2026/) | 2026-05-21 | Statistics Sweden | Official statistics | National and international context, maturity profiles | Not specific to generative AI or coding |
| [Swedish SMEs' AI competence](https://tillvaxtverket.se/download/18.19d85e0e1961e0c5e2e28ca/1744272027800/Svenska-SMFs-AI-kompetens.pdf) | 2025 | Tillväxtverket; prepared by PA Consulting | Government-commissioned interviews/cases | Six SME journeys, skills and support gaps | Companies anonymized; qualitative sample; authors, not agency, own conclusions |
| [Honk part 1](https://www.engineering.atspotify.com/2025/11/spotifys-background-coding-agent-part-1) | 2025-11-06 | Spotify | Company engineering post | Platform architecture, tools, PR volume and migration estimates | Company-reported; selected workload |
| [Honk part 2](https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2) | 2025-11-24 | Spotify | Company engineering post | Prompt/context practices and constrained tools | Spotify-specific environment |
| [Honk part 3](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) | 2025-12-09 | Spotify | Company engineering post | Verifiers, LLM judge, sandbox and known eval gap | Judge metrics not independently evaluated |
| [Coding is no longer the constraint](https://www.engineering.atspotify.com/2026/6/code-with-claude-coding-is-no-longer-the-constraint) | 2026-06 | Spotify | Company engineering/talk summary | Weekly usage, self-reported productivity and PR frequency | No causal design; PR rate is not value |
| [Spotify quality review](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity) | 2026-09-16 | Spotify | Company executive engineering review | Incidents, verification bottleneck and remediation | Internal classifications and observation window |
| [Scania enterprise case](https://openai.com/index/scania/) | 2025-11-19 | Scania/OpenAI | Vendor case with named company leaders | Team onboarding, guardrails and workflow integration | Vendor-produced; qualitative results |
| [SEB Q4 transcript](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/A9991A2999126B98C1258D8F0032ABC1/%24FILE/SEB_Q4_2025_transcript.pdf) | 2026-01-29 | SEB | Official results transcript | GitHub developer lane, M365 knowledge-work lane, production scaling | No adoption or outcome denominator |
| [SEB Annual Report 2025](https://webapp.sebgroup.com/mb/mblib.nsf/alldocsbyunid/DDD5BF8FF91FEE99C1258DAE003E11E6/%24FILE/SEB_Annual_Report_2025_A4_ENG.pdf) | 2026-03-03 | SEB | Annual report | Sensitive business use-case portfolio | High-level disclosure |
| [Klarna case](https://openai.com/index/klarna/) and [Klarna newsroom](https://www.klarna.com/international/press/) | 2024-05 | Klarna/OpenAI | Vendor case plus company press index | Enterprise access, daily-use snapshot and service metrics | Older marketing evidence; not current 2026 state |
| [Sandvik Coromant case](https://www.microsoft.com/en/customers/story/1785448033474736158-sandvik-coromant-microsoft-copilot-for-sales-discrete-manufacturing-en-sweden) | 2024-07-24 | Sandvik Coromant/Microsoft | Vendor case with customer quotes | Daily sales workflow and task-time measures | Vendor-produced; narrow task measures |
| [H&M Annual Report 2025](https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-sustainability-report-2025.pdf) | 2026-03 | H&M Group | Annual report | Ethical-AI and data-protection governance | Does not establish tool adoption |
| [Ericsson Annual Report 2025](https://www.ericsson.com/492f5d/assets/local/investors/documents/2025/annual-report-2025-en.pdf) | 2026-03-04 | Ericsson | Annual report | Cross-functional responsible-AI governance | High-level disclosure |
| [Ericsson–Mistral partnership](https://www.ericsson.com/en/news/2026/2/mistral-ai-and-ericsson-partner-to-drive-ai-innovation-in-telecom) | 2026-02-19 | Ericsson/Mistral | Company announcement | Intended engineering use cases and co-development | Direction/program evidence, not daily adoption |
| [Volvo Cars Applied AI Lead](https://jobs.volvocars.com/job/Gothenburg-Software-Engineer-40531/1428206033/) | 2026-09 | Volvo Cars | Official job advertisement | Desired AI-native engineering capability | Hiring intent only |
| [Lovable agentic-coding account](https://lovable.dev/blog/85000-in-tokens-later-scaling-agentic-coding-at-lovable) | 2026-07-03 | Lovable | Named practitioner/company blog | Orchestration, risk routing, review and context practices | One unusually high-spend engineer; not company policy |
| [Kbag case](https://lovable.dev/blog/kbag-logistics) | 2026-09-10 | Kbag/Lovable | Vendor customer story | Micro-business build and operational integration | Vendor-produced; outcomes not audited |
| [DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) | 2025-09-23 | Google Cloud DORA | Primary research summary; nearly 5,000 respondents | Industry comparison on adoption, throughput, stability and platforms | Observational relationships, global rather than Swedish |
| [IMY: GDPR and generative AI](https://www.imy.se/globalassets/dokument/rapporter/gdpr-vid-anvandning-av-generativ-ai_imy-2024-9162.pdf) | 2025-02-05 | Swedish Authority for Privacy Protection | Regulator guidance | Employer control, processor agreements, policy and configuration | Written for public-administration guidance; not complete legal advice for every company |
| [European Commission AI literacy FAQ](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) | current at 2026-10-01 | European Commission | Official implementation FAQ | Current Article 4 application and enforcement dates | Guidance can change; consult the binding text and counsel |

## Bottom line

The practical corporate skill stack is: **frame the outcome, supply trusted context, delegate only bounded authority, verify against reality, review by risk, and improve from measured failures**. Sweden's leading examples differ in tool choice, but they converge on those controls. The harness should therefore optimize for trustworthy throughput rather than maximum code generation: one real gate, small auditable tasks, least privilege, versioned knowledge, risk-based human accountability and evidence that survives the demo.
