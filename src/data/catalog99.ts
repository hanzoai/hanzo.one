/**
 * Canonical 99-App Hanzo Open Intelligence OS Catalog.
 * Sourced verbatim from hanzoai/hips (origin/main:app-marketing-catalog.json) — 11 suites x 9 apps.
 *
 * Truthful release status (verified 2026-11-29):
 * - 'live' (10): live today across Hanzo hosts
 * - 'beta' (89): shipping through the 99-app progressive Beta program at hanzo.app/beta (pick 3, unlock +1/day)
 */

export const PLATFORM_METRICS = {
  hipsCount: 369,
  appsCount: 99,
  suitesCount: 11,
  appsPerSuite: 9,
  chainId: 36963,
  chainName: "Hanzo Network",
  verifiedAt: "2026-11-29",
} as const;

export const CATALOG_SUITES = [
  "Intelligence",
  "Office",
  "Personal",
  "Design & Photography",
  "Film & Music",
  "Development",
  "Automation",
  "Sales & Commerce",
  "Business Operations",
  "Finance & Analytics",
  "Science & Engineering"
] as const;

export type CatalogSuite = (typeof CATALOG_SUITES)[number];
export type AppStatus = "live" | "beta";
export type AppTier = "free" | "founders";

export interface SuiteMeta {
  number: number;
  id: string;
  name: string;
  catalogSuite: CatalogSuite;
  tagline: string;
}

export const CATALOG_SUITE_META: readonly SuiteMeta[] = [
  {
    "number": 1,
    "id": "intelligence",
    "name": "Intelligence",
    "catalogSuite": "Intelligence",
    "tagline": "Think further. Know more. Do anything."
  },
  {
    "number": 2,
    "id": "office",
    "name": "Office",
    "catalogSuite": "Office",
    "tagline": "Great ideas deserve great tools."
  },
  {
    "number": 3,
    "id": "personal",
    "name": "Personal",
    "catalogSuite": "Personal",
    "tagline": "More life. Less busywork."
  },
  {
    "number": 4,
    "id": "design-and-photography",
    "name": "Design and Photography",
    "catalogSuite": "Design & Photography",
    "tagline": "Imagination has no limits."
  },
  {
    "number": 5,
    "id": "film-and-music",
    "name": "Film and Music",
    "catalogSuite": "Film & Music",
    "tagline": "Make something worth experiencing."
  },
  {
    "number": 6,
    "id": "development",
    "name": "Development",
    "catalogSuite": "Development",
    "tagline": "Build anything. Deploy anywhere."
  },
  {
    "number": 7,
    "id": "automation",
    "name": "Automation",
    "catalogSuite": "Automation",
    "tagline": "Make intelligence work for you."
  },
  {
    "number": 8,
    "id": "sales-and-commerce",
    "name": "Sales and Commerce",
    "catalogSuite": "Sales & Commerce",
    "tagline": "Build better relationships. Grow better businesses."
  },
  {
    "number": 9,
    "id": "business-operations",
    "name": "Business Operations",
    "catalogSuite": "Business Operations",
    "tagline": "Great minds. Working together."
  },
  {
    "number": 10,
    "id": "finance-and-analytics",
    "name": "Finance and Analytics",
    "catalogSuite": "Finance & Analytics",
    "tagline": "Clarity changes everything."
  },
  {
    "number": 11,
    "id": "science-and-engineering",
    "name": "Science and Engineering",
    "catalogSuite": "Science & Engineering",
    "tagline": "Discover what comes next."
  }
];

export const SUITE_TAGLINES: Record<CatalogSuite, string> = {
  "Intelligence": "Think further. Know more. Do anything.",
  "Office": "Great ideas deserve great tools.",
  "Personal": "More life. Less busywork.",
  "Design & Photography": "Imagination has no limits.",
  "Film & Music": "Make something worth experiencing.",
  "Development": "Build anything. Deploy anywhere.",
  "Automation": "Make intelligence work for you.",
  "Sales & Commerce": "Build better relationships. Grow better businesses.",
  "Business Operations": "Great minds. Working together.",
  "Finance & Analytics": "Clarity changes everything.",
  "Science & Engineering": "Discover what comes next."
};

export const CATALOG_DISCLOSURES = {
  familiarAlternatives: "Category positioning targets only; not a claim of verified feature parity, drop-in replacement, or third-party endorsement.",
  externalStandards: "Interoperability target only (affiliation: interoperable_target_only). Hanzo AI claims no official membership, endorsement, certification, or standards-body authority.",
  coCreation: "Participation is optional, does not grant arbitrary repository write access, and carries no guaranteed compensation without an approved funded program and an accepted deliverable.",
} as const;

export const CO_CREATION_PROGRAM = {
  tagline: "Made for you. Built with you.",
  role: "Co-scientist",
  contributeUrl: "https://hanzo.ai/contribute",
  contributionTypes: [
  "product idea",
  "bug report",
  "HIP improvement",
  "code contribution",
  "model improvement",
  "research discovery",
  "compute contribution",
  "security improvement",
  "translation",
  "documentation",
  "application improvement"
] as readonly string[],
  disclosure: "Participation is optional, does not grant arbitrary repository write access, and carries no guaranteed compensation without an approved funded program and an accepted deliverable.",
} as const;

export interface CatalogApp {
  number: number;
  id: string;
  name: string;
  suite: CatalogSuite;
  suiteDisplay: string;
  hip: string;
  hipUrl: string;
  detailsUrl: string;
  appUrl: string;
  contributeUrl: string;
  status: AppStatus;
  tier: AppTier;
  tagline: string;
  summary: string;
  familiarAlternatives: readonly string[];
}

export const FOUNDERS_OFFER = {
  plan: "founders-edition",
  name: "Founders Edition",
  priceUsd: 99,
  priceLabel: "$99",
  billing: "one-time",
  checkoutBaseUrl: "https://hanzo.ai/pay/confirm/card?plan=founders-edition",
  betaBaseUrl: "https://hanzo.app/beta",
  scope:
    "Named-user lifetime access to Hanzo first-party applications as released (personal and commercial use).",
  excludes: [
    "metered inference",
    "hosted compute",
    "hosted storage",
    "third-party services",
    "additional seats",
  ] as readonly string[],
  excludesSummary:
    "Metered AI inference, hosted compute, hosted storage, third-party services, and additional seats billed separately.",
  betaSummary:
    "Includes priority access to the 99-app progressive Beta program (pick your first 3 beta apps, then unlock +1/day).",
} as const;

export const CATALOG_APPS: readonly CatalogApp[] = [
  {
    "number": 1,
    "id": "chat",
    "name": "Hanzo Chat",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1419",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1419-hanzo-chat",
    "detailsUrl": "https://hanzo.ai/chat",
    "appUrl": "https://hanzo.app/chat",
    "contributeUrl": "https://hanzo.app/chat?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "A conversation can change everything.",
    "summary": "Multi-model AI chat workspace with persistent threads, artifacts, and tool execution.",
    "familiarAlternatives": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ]
  },
  {
    "number": 2,
    "id": "bot",
    "name": "Hanzo Bot",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1107",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1107-bot-runs-on-a-surface",
    "detailsUrl": "https://hanzo.ai/bot",
    "appUrl": "https://hanzo.app/bot",
    "contributeUrl": "https://hanzo.app/bot?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Always there. Always ready.",
    "summary": "Autonomous AI teammates with dedicated wallets, messaging channels, and scoped permissions.",
    "familiarAlternatives": [
      "OpenClaw",
      "Poe bots",
      "Telegram bots"
    ]
  },
  {
    "number": 3,
    "id": "agents",
    "name": "Hanzo Agents",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1210",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1210-agents-define-run-keep",
    "detailsUrl": "https://hanzo.ai/agents",
    "appUrl": "https://hanzo.app/agents",
    "contributeUrl": "https://hanzo.app/agents?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Put intelligence to work.",
    "summary": "Define, orchestrate, and supervise multi-agent swarms with typed tool policies.",
    "familiarAlternatives": [
      "CrewAI",
      "AutoGen",
      "LangGraph"
    ]
  },
  {
    "number": 4,
    "id": "models",
    "name": "Hanzo Models",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1211",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1211-ai-the-model-api",
    "detailsUrl": "https://hanzo.ai/models",
    "appUrl": "https://hanzo.app/models",
    "contributeUrl": "https://hanzo.app/models?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "A world of intelligence.",
    "summary": "Unified local and hosted model hub for discovering, running, and benchmarking weights.",
    "familiarAlternatives": [
      "Ollama",
      "LM Studio",
      "Hugging Face"
    ]
  },
  {
    "number": 5,
    "id": "memory",
    "name": "Hanzo Memory",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-0526",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0526-semantic-memory",
    "detailsUrl": "https://hanzo.ai/memory",
    "appUrl": "https://hanzo.app/memory",
    "contributeUrl": "https://hanzo.app/memory?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Never lose the thread.",
    "summary": "Semantic long-term memory with local-first sync and scoped recall across apps.",
    "familiarAlternatives": [
      "Mem0",
      "Zep",
      "Mem"
    ]
  },
  {
    "number": 6,
    "id": "search",
    "name": "Hanzo Search",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1147",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1147-search-hybrid-retrieval",
    "detailsUrl": "https://hanzo.ai/search",
    "appUrl": "https://hanzo.app/search",
    "contributeUrl": "https://hanzo.app/search?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Find what matters.",
    "summary": "Hybrid full-text and vector search across workspaces, documents, and code.",
    "familiarAlternatives": [
      "Glean",
      "Algolia",
      "Perplexity"
    ]
  },
  {
    "number": 7,
    "id": "knowledge",
    "name": "Hanzo Knowledge",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1260",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1260-knowledge",
    "detailsUrl": "https://hanzo.ai/knowledge",
    "appUrl": "https://hanzo.app/knowledge",
    "contributeUrl": "https://hanzo.app/knowledge?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Everything you know. Connected.",
    "summary": "Structured org wiki and RAG knowledge bases with live collaborative editing.",
    "familiarAlternatives": [
      "Notion Wiki",
      "Confluence",
      "Guru"
    ]
  },
  {
    "number": 8,
    "id": "voice",
    "name": "Hanzo Voice",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-1420",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1420-hanzo-voice",
    "detailsUrl": "https://hanzo.ai/voice",
    "appUrl": "https://hanzo.app/voice",
    "contributeUrl": "https://hanzo.app/voice?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Just say it.",
    "summary": "Real-time bidirectional speech interface with low-latency synthesis and transcription.",
    "familiarAlternatives": [
      "Wispr Flow",
      "Superwhisper",
      "voice assistants"
    ]
  },
  {
    "number": 9,
    "id": "translate",
    "name": "Hanzo Translate",
    "suite": "Intelligence",
    "suiteDisplay": "Intelligence",
    "hip": "HIP-0516",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0516-translate",
    "detailsUrl": "https://hanzo.ai/translate",
    "appUrl": "https://hanzo.app/translate",
    "contributeUrl": "https://hanzo.app/translate?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Beyond words. Beyond borders.",
    "summary": "Context-aware neural translation across documents, interfaces, and live conversations.",
    "familiarAlternatives": [
      "DeepL",
      "Google Translate"
    ]
  },
  {
    "number": 10,
    "id": "docs",
    "name": "Hanzo Docs",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1421",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1421-hanzo-docs",
    "detailsUrl": "https://hanzo.ai/docs",
    "appUrl": "https://hanzo.app/docs",
    "contributeUrl": "https://hanzo.app/docs?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make every word count.",
    "summary": "Collaborative rich-text document editor with native OOXML import and export.",
    "familiarAlternatives": [
      "Microsoft Word",
      "Google Docs",
      "Pages"
    ]
  },
  {
    "number": 11,
    "id": "sheets",
    "name": "Hanzo Sheets",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1422",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1422-hanzo-sheets",
    "detailsUrl": "https://hanzo.ai/sheets",
    "appUrl": "https://hanzo.app/sheets",
    "contributeUrl": "https://hanzo.app/sheets?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "See the story in your numbers.",
    "summary": "High-performance spreadsheet engine with formula recalculation and AI data analysis.",
    "familiarAlternatives": [
      "Microsoft Excel",
      "Google Sheets",
      "Numbers"
    ]
  },
  {
    "number": 12,
    "id": "slides",
    "name": "Hanzo Slides",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1423",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1423-hanzo-slides",
    "detailsUrl": "https://hanzo.ai/slides",
    "appUrl": "https://hanzo.app/slides",
    "contributeUrl": "https://hanzo.app/slides?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make every idea unforgettable.",
    "summary": "Presentation authoring and deck generation with shared design tokens and themes.",
    "familiarAlternatives": [
      "PowerPoint",
      "Keynote",
      "Gamma"
    ]
  },
  {
    "number": 13,
    "id": "pdf",
    "name": "Hanzo PDF",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1424",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1424-hanzo-pdf",
    "detailsUrl": "https://hanzo.ai/pdf",
    "appUrl": "https://hanzo.app/pdf",
    "contributeUrl": "https://hanzo.app/pdf?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every document. In your hands.",
    "summary": "Native PDF viewer, annotator, form filler, and cryptographic document bundler.",
    "familiarAlternatives": [
      "Adobe Acrobat",
      "PDF Expert",
      "Foxit"
    ]
  },
  {
    "number": 14,
    "id": "notes",
    "name": "Hanzo Notes",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1425",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1425-hanzo-notes",
    "detailsUrl": "https://hanzo.ai/notes",
    "appUrl": "https://hanzo.app/notes",
    "contributeUrl": "https://hanzo.app/notes?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Catch every thought.",
    "summary": "Local-first CRDT notes for rapid capture, backlinks, and offline synchronization.",
    "familiarAlternatives": [
      "Apple Notes",
      "Obsidian",
      "Evernote"
    ]
  },
  {
    "number": 15,
    "id": "whiteboard",
    "name": "Hanzo Whiteboard",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1426",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1426-hanzo-whiteboard",
    "detailsUrl": "https://hanzo.ai/whiteboard",
    "appUrl": "https://hanzo.app/whiteboard",
    "contributeUrl": "https://hanzo.app/whiteboard?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Think outside the page.",
    "summary": "Infinite collaborative canvas for diagrams, sticky notes, and visual brainstorming.",
    "familiarAlternatives": [
      "Miro",
      "FigJam",
      "Freeform"
    ]
  },
  {
    "number": 16,
    "id": "forms",
    "name": "Hanzo Forms",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1427",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1427-hanzo-forms",
    "detailsUrl": "https://hanzo.ai/forms",
    "appUrl": "https://hanzo.app/forms",
    "contributeUrl": "https://hanzo.app/forms?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Ask better questions.",
    "summary": "Interactive form and survey builder connected to workspace tables and workflows.",
    "familiarAlternatives": [
      "Typeform",
      "Google Forms",
      "Jotform"
    ]
  },
  {
    "number": 17,
    "id": "publish",
    "name": "Hanzo Publish",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1428",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1428-hanzo-publish",
    "detailsUrl": "https://hanzo.ai/publish",
    "appUrl": "https://hanzo.app/publish",
    "contributeUrl": "https://hanzo.app/publish?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Ready for the world.",
    "summary": "Typesetting and publication studio for books, papers, and print-ready layouts.",
    "familiarAlternatives": [
      "Adobe InDesign",
      "LaTeX",
      "Affinity Publisher"
    ]
  },
  {
    "number": 18,
    "id": "reader",
    "name": "Hanzo Reader",
    "suite": "Office",
    "suiteDisplay": "Office",
    "hip": "HIP-1429",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1429-hanzo-reader",
    "detailsUrl": "https://hanzo.ai/reader",
    "appUrl": "https://hanzo.app/reader",
    "contributeUrl": "https://hanzo.app/reader?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Get more from every page.",
    "summary": "Distraction-free reader for PDFs, papers, ebooks, and annotated research libraries.",
    "familiarAlternatives": [
      "Kindle",
      "Readwise Reader",
      "Zotero"
    ]
  },
  {
    "number": 19,
    "id": "mail",
    "name": "Hanzo Mail",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1430",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1430-hanzo-mail",
    "detailsUrl": "https://hanzo.ai/mail",
    "appUrl": "https://hanzo.app/mail",
    "contributeUrl": "https://hanzo.app/mail?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "A better way to stay connected.",
    "summary": "End-to-end encrypted email client with AI triage, threads, and org routing.",
    "familiarAlternatives": [
      "Gmail",
      "Outlook",
      "Superhuman",
      "Apple Mail"
    ]
  },
  {
    "number": 20,
    "id": "calendar",
    "name": "Hanzo Calendar",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1431",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1431-hanzo-calendar",
    "detailsUrl": "https://hanzo.ai/calendar",
    "appUrl": "https://hanzo.app/calendar",
    "contributeUrl": "https://hanzo.app/calendar?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make time for what matters.",
    "summary": "Scheduling calendar with availability links, team calendars, and automated reminders.",
    "familiarAlternatives": [
      "Google Calendar",
      "Fantastical",
      "Apple Calendar"
    ]
  },
  {
    "number": 21,
    "id": "contacts",
    "name": "Hanzo Contacts",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1432",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1432-hanzo-contacts",
    "detailsUrl": "https://hanzo.ai/contacts",
    "appUrl": "https://hanzo.app/contacts",
    "contributeUrl": "https://hanzo.app/contacts?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every connection counts.",
    "summary": "Unified directory for people, organizations, and agent profiles across workspaces.",
    "familiarAlternatives": [
      "Google Contacts",
      "Apple Contacts",
      "Clay"
    ]
  },
  {
    "number": 22,
    "id": "tasks",
    "name": "Hanzo Tasks",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1160",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1160-todo-work-item-board",
    "detailsUrl": "https://hanzo.ai/tasks",
    "appUrl": "https://hanzo.app/tasks",
    "contributeUrl": "https://hanzo.app/tasks?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Make more of every day.",
    "summary": "Personal and team task lists linked to durable workflows and issue boards.",
    "familiarAlternatives": [
      "Todoist",
      "Things",
      "Microsoft To Do"
    ]
  },
  {
    "number": 23,
    "id": "drive",
    "name": "Hanzo Drive",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1337",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1337-space-workspaces-drives-and-files",
    "detailsUrl": "https://hanzo.ai/drive",
    "appUrl": "https://hanzo.app/drive",
    "contributeUrl": "https://hanzo.app/drive?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Everything in its place.",
    "summary": "Encrypted virtual filesystem and cloud drive with versioning and granular sharing.",
    "familiarAlternatives": [
      "Dropbox",
      "Google Drive",
      "OneDrive"
    ]
  },
  {
    "number": 24,
    "id": "browser",
    "name": "Hanzo Browser",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1417",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1417-hanzo-browser",
    "detailsUrl": "https://hanzo.ai/browser",
    "appUrl": "https://hanzo.app/browser",
    "contributeUrl": "https://hanzo.app/browser?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Discover a more intelligent web.",
    "summary": "AI-native browser shell with isolated profiles, privacy controls, and agent automation.",
    "familiarAlternatives": [
      "Chrome",
      "Safari",
      "Arc",
      "Brave"
    ]
  },
  {
    "number": 25,
    "id": "passwords",
    "name": "Hanzo Passwords",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1433",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1433-hanzo-passwords",
    "detailsUrl": "https://hanzo.ai/passwords",
    "appUrl": "https://hanzo.app/passwords",
    "contributeUrl": "https://hanzo.app/passwords?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Your digital life. Protected.",
    "summary": "Zero-knowledge credential and passkey vault backed by org KMS policies.",
    "familiarAlternatives": [
      "1Password",
      "Bitwarden",
      "Apple Passwords"
    ]
  },
  {
    "number": 26,
    "id": "journal",
    "name": "Hanzo Journal",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1434",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1434-hanzo-journal",
    "detailsUrl": "https://hanzo.ai/journal",
    "appUrl": "https://hanzo.app/journal",
    "contributeUrl": "https://hanzo.app/journal?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "A little space for yourself.",
    "summary": "Private encrypted daily journal with structured prompts and local-first storage.",
    "familiarAlternatives": [
      "Day One",
      "Apple Journal",
      "Journey"
    ]
  },
  {
    "number": 27,
    "id": "budget",
    "name": "Hanzo Budget",
    "suite": "Personal",
    "suiteDisplay": "Personal",
    "hip": "HIP-1435",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1435-hanzo-budget",
    "detailsUrl": "https://hanzo.ai/budget",
    "appUrl": "https://hanzo.app/budget",
    "contributeUrl": "https://hanzo.app/budget?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make every dollar count.",
    "summary": "Personal and household budgeting with automated categorization and cash-flow projections.",
    "familiarAlternatives": [
      "YNAB",
      "Monarch Money",
      "Rocket Money"
    ]
  },
  {
    "number": 28,
    "id": "studio",
    "name": "Hanzo Studio",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-0506",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0506-hanzo-studio-agentic-creative-runtime",
    "detailsUrl": "https://hanzo.ai/studio",
    "appUrl": "https://hanzo.app/studio",
    "contributeUrl": "https://hanzo.app/studio?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Your imagination. In every medium.",
    "summary": "Multi-modal creative studio for video, audio, 3D, and AI-directed production.",
    "familiarAlternatives": [
      "Adobe Creative Cloud",
      "Canva",
      "Runway"
    ]
  },
  {
    "number": 29,
    "id": "design",
    "name": "Hanzo Design",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1416",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1416-hanzo-design",
    "detailsUrl": "https://hanzo.ai/design",
    "appUrl": "https://hanzo.app/design",
    "contributeUrl": "https://hanzo.app/design?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Make the remarkable.",
    "summary": "AI-native 2D interface and vector design canvas with live component systems.",
    "familiarAlternatives": [
      "Figma",
      "Sketch",
      "Penpot"
    ]
  },
  {
    "number": 30,
    "id": "image",
    "name": "Hanzo Image",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1407",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1407-hanzo-image",
    "detailsUrl": "https://hanzo.ai/image",
    "appUrl": "https://hanzo.app/image",
    "contributeUrl": "https://hanzo.app/image?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every pixel. Your imagination.",
    "summary": "Non-destructive raster image editor with layer compositing and generative tools.",
    "familiarAlternatives": [
      "Photoshop",
      "Photopea",
      "GIMP"
    ]
  },
  {
    "number": 31,
    "id": "photo",
    "name": "Hanzo Photo",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1436",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1436-hanzo-photo",
    "detailsUrl": "https://hanzo.ai/photo",
    "appUrl": "https://hanzo.app/photo",
    "contributeUrl": "https://hanzo.app/photo?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "See things differently.",
    "summary": "RAW photo library, color grading, and non-destructive developing suite.",
    "familiarAlternatives": [
      "Lightroom",
      "Capture One",
      "Apple Photos"
    ]
  },
  {
    "number": 32,
    "id": "vector",
    "name": "Hanzo Vector",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1437",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1437-hanzo-vector",
    "detailsUrl": "https://hanzo.ai/vector",
    "appUrl": "https://hanzo.app/vector",
    "contributeUrl": "https://hanzo.app/vector?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Precision meets imagination.",
    "summary": "Precision vector illustration studio with parametric paths and SVG pipelines.",
    "familiarAlternatives": [
      "Illustrator",
      "Affinity Designer",
      "Inkscape"
    ]
  },
  {
    "number": 33,
    "id": "draw",
    "name": "Hanzo Draw",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1438",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1438-hanzo-draw",
    "detailsUrl": "https://hanzo.ai/draw",
    "appUrl": "https://hanzo.app/draw",
    "contributeUrl": "https://hanzo.app/draw?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Let your ideas take shape.",
    "summary": "GPU-accelerated digital painting and sketching canvas with responsive brush engines.",
    "familiarAlternatives": [
      "Procreate",
      "Krita",
      "Fresco"
    ]
  },
  {
    "number": 34,
    "id": "brand",
    "name": "Hanzo Brand",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1439",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1439-hanzo-brand",
    "detailsUrl": "https://hanzo.ai/brand",
    "appUrl": "https://hanzo.app/brand",
    "contributeUrl": "https://hanzo.app/brand?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make your identity unmistakable.",
    "summary": "Centralized brand kit manager for logos, typography, color systems, and guidelines.",
    "familiarAlternatives": [
      "Frontify",
      "Brandfolder",
      "Canva Brand Kit"
    ]
  },
  {
    "number": 35,
    "id": "fonts",
    "name": "Hanzo Fonts",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1440",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1440-hanzo-fonts",
    "detailsUrl": "https://hanzo.ai/fonts",
    "appUrl": "https://hanzo.app/fonts",
    "contributeUrl": "https://hanzo.app/fonts?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Give every word character.",
    "summary": "Font library, variable typography inspector, and glyph authoring utility.",
    "familiarAlternatives": [
      "Glyphs",
      "FontLab",
      "FontBase"
    ]
  },
  {
    "number": 36,
    "id": "assets",
    "name": "Hanzo Assets",
    "suite": "Design & Photography",
    "suiteDisplay": "Design and Photography",
    "hip": "HIP-1441",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1441-hanzo-assets",
    "detailsUrl": "https://hanzo.ai/assets",
    "appUrl": "https://hanzo.app/assets",
    "contributeUrl": "https://hanzo.app/assets?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Creativity, beautifully organized.",
    "summary": "Searchable digital asset management for creative media, textures, and templates.",
    "familiarAlternatives": [
      "Eagle",
      "Adobe Bridge",
      "Bynder"
    ]
  },
  {
    "number": 37,
    "id": "film",
    "name": "Hanzo Film",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1408",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1408-hanzo-film",
    "detailsUrl": "https://hanzo.ai/film",
    "appUrl": "https://hanzo.app/film",
    "contributeUrl": "https://hanzo.app/film?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Your story. Every frame.",
    "summary": "Non-linear video editor with GPU timeline playback and AI-assisted cuts.",
    "familiarAlternatives": [
      "Premiere Pro",
      "Final Cut Pro",
      "DaVinci Resolve"
    ]
  },
  {
    "number": 38,
    "id": "effects",
    "name": "Hanzo Effects",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1409",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1409-hanzo-effects",
    "detailsUrl": "https://hanzo.ai/effects",
    "appUrl": "https://hanzo.app/effects",
    "contributeUrl": "https://hanzo.app/effects?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make the impossible visible.",
    "summary": "Node-based motion graphics, compositing, and visual effects workstation.",
    "familiarAlternatives": [
      "After Effects",
      "Nuke",
      "Fusion"
    ]
  },
  {
    "number": 39,
    "id": "clips",
    "name": "Hanzo Clips",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1410",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1410-hanzo-clips",
    "detailsUrl": "https://hanzo.ai/clips",
    "appUrl": "https://hanzo.app/clips",
    "contributeUrl": "https://hanzo.app/clips?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make every moment count.",
    "summary": "Fast short-form video cutter, captioner, and social aspect-ratio publisher.",
    "familiarAlternatives": [
      "CapCut",
      "OpusClip",
      "VEED"
    ]
  },
  {
    "number": 40,
    "id": "sound",
    "name": "Hanzo Sound",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1411",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1411-hanzo-sound",
    "detailsUrl": "https://hanzo.ai/sound",
    "appUrl": "https://hanzo.app/sound",
    "contributeUrl": "https://hanzo.app/sound?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make something worth hearing.",
    "summary": "Digital audio workstation for multitrack recording, mixing, and mastering.",
    "familiarAlternatives": [
      "Ableton Live",
      "Logic Pro",
      "FL Studio",
      "Pro Tools"
    ]
  },
  {
    "number": 41,
    "id": "dj",
    "name": "Hanzo DJ",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1412",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1412-hanzo-dj",
    "detailsUrl": "https://hanzo.ai/dj",
    "appUrl": "https://hanzo.app/dj",
    "contributeUrl": "https://hanzo.app/dj?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Feel the next beat.",
    "summary": "Live stem mixing, beatmatching, and performance deck controller.",
    "familiarAlternatives": [
      "rekordbox",
      "Serato DJ",
      "Traktor"
    ]
  },
  {
    "number": 42,
    "id": "animate",
    "name": "Hanzo Animate",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1442",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1442-hanzo-animate",
    "detailsUrl": "https://hanzo.ai/animate",
    "appUrl": "https://hanzo.app/animate",
    "contributeUrl": "https://hanzo.app/animate?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Bring imagination to life.",
    "summary": "2D and 3D keyframe animation studio with rigging and procedural timelines.",
    "familiarAlternatives": [
      "Adobe Animate",
      "Toon Boom",
      "Rive"
    ]
  },
  {
    "number": 43,
    "id": "podcast",
    "name": "Hanzo Podcast",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1443",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1443-hanzo-podcast",
    "detailsUrl": "https://hanzo.ai/podcast",
    "appUrl": "https://hanzo.app/podcast",
    "contributeUrl": "https://hanzo.app/podcast?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Give your ideas a voice.",
    "summary": "Multitrack podcast recording, cleanup, chaptering, and distribution studio.",
    "familiarAlternatives": [
      "Riverside",
      "Descript",
      "Adobe Podcast"
    ]
  },
  {
    "number": 44,
    "id": "stream",
    "name": "Hanzo Stream",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1444",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1444-hanzo-stream",
    "detailsUrl": "https://hanzo.ai/stream",
    "appUrl": "https://hanzo.app/stream",
    "contributeUrl": "https://hanzo.app/stream?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Share the moment. Live.",
    "summary": "Low-latency live broadcast composer with scene switching and hardware encoding.",
    "familiarAlternatives": [
      "OBS Studio",
      "Streamlabs",
      "vMix"
    ]
  },
  {
    "number": 45,
    "id": "transcribe",
    "name": "Hanzo Transcribe",
    "suite": "Film & Music",
    "suiteDisplay": "Film and Music",
    "hip": "HIP-1445",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1445-hanzo-transcribe",
    "detailsUrl": "https://hanzo.ai/transcribe",
    "appUrl": "https://hanzo.app/transcribe",
    "contributeUrl": "https://hanzo.app/transcribe?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every word, captured.",
    "summary": "Local and cloud speech-to-text workstation with speaker diarization and subtitles.",
    "familiarAlternatives": [
      "Otter.ai",
      "Trint",
      "Whisper transcription tools"
    ]
  },
  {
    "number": 46,
    "id": "dev",
    "name": "Hanzo Dev",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1330",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1330-dev-the-agent-loop",
    "detailsUrl": "https://hanzo.ai/dev",
    "appUrl": "https://hanzo.app/dev",
    "contributeUrl": "https://hanzo.app/dev?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Build anything.",
    "summary": "Autonomous coding environment with cloud builders, sandboxes, and git integration.",
    "familiarAlternatives": [
      "Claude Code",
      "Codex",
      "Cursor",
      "Windsurf"
    ]
  },
  {
    "number": 47,
    "id": "editor",
    "name": "Hanzo Editor",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1446",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1446-hanzo-editor",
    "detailsUrl": "https://hanzo.ai/editor",
    "appUrl": "https://hanzo.app/editor",
    "contributeUrl": "https://hanzo.app/editor?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Where great code begins.",
    "summary": "Native high-speed code editor with LSP diagnostics and local-first editing.",
    "familiarAlternatives": [
      "VS Code",
      "Zed",
      "Sublime Text"
    ]
  },
  {
    "number": 48,
    "id": "terminal",
    "name": "Hanzo Terminal",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1447",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1447-hanzo-terminal",
    "detailsUrl": "https://hanzo.ai/terminal",
    "appUrl": "https://hanzo.app/terminal",
    "contributeUrl": "https://hanzo.app/terminal?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Power at your fingertips.",
    "summary": "GPU-accelerated tiled terminal workspaces across linked machines and sandboxes.",
    "familiarAlternatives": [
      "iTerm2",
      "Ghostty",
      "Warp"
    ]
  },
  {
    "number": 49,
    "id": "git",
    "name": "Hanzo Git",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1232",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1232-git-repository-hosting",
    "detailsUrl": "https://hanzo.ai/git",
    "appUrl": "https://hanzo.app/git",
    "contributeUrl": "https://hanzo.app/git?contribute=1",
    "status": "beta",
    "tier": "free",
    "tagline": "Every change. Every possibility.",
    "summary": "Self-hosted git repository forge with code review, branches, and signed commits.",
    "familiarAlternatives": [
      "GitHub",
      "GitLab",
      "Gitea"
    ]
  },
  {
    "number": 50,
    "id": "api",
    "name": "Hanzo API",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1448",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1448-hanzo-api",
    "detailsUrl": "https://hanzo.ai/api",
    "appUrl": "https://hanzo.app/api",
    "contributeUrl": "https://hanzo.app/api?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Everything connects.",
    "summary": "Interactive HTTP, gRPC, and GraphQL client for testing and documenting endpoints.",
    "familiarAlternatives": [
      "Postman",
      "Insomnia",
      "Bruno"
    ]
  },
  {
    "number": 51,
    "id": "database",
    "name": "Hanzo Database",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1449",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1449-hanzo-database",
    "detailsUrl": "https://hanzo.ai/database",
    "appUrl": "https://hanzo.app/database",
    "contributeUrl": "https://hanzo.app/database?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Give your data a foundation.",
    "summary": "Visual SQL and DataFusion workbench for querying, browsing, and migrating schemas.",
    "familiarAlternatives": [
      "DBeaver",
      "TablePlus",
      "DataGrip"
    ]
  },
  {
    "number": 52,
    "id": "notebook",
    "name": "Hanzo Notebook",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1450",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1450-hanzo-notebook",
    "detailsUrl": "https://hanzo.ai/notebook",
    "appUrl": "https://hanzo.app/notebook",
    "contributeUrl": "https://hanzo.app/notebook?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Explore ideas. Discover answers.",
    "summary": "Reactive computational notebooks for Python, SQL, and Arrow data exploration.",
    "familiarAlternatives": [
      "Jupyter",
      "Google Colab",
      "Hex"
    ]
  },
  {
    "number": 53,
    "id": "deploy",
    "name": "Hanzo Deploy",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1122",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1122-deploy-gitops-plane",
    "detailsUrl": "https://hanzo.ai/deploy",
    "appUrl": "https://hanzo.app/deploy",
    "contributeUrl": "https://hanzo.app/deploy?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Ready for the world.",
    "summary": "GitOps deployment console for previews, rollbacks, and multi-region releases.",
    "familiarAlternatives": [
      "Vercel",
      "Netlify",
      "Railway",
      "Render"
    ]
  },
  {
    "number": 54,
    "id": "cloud",
    "name": "Hanzo Cloud",
    "suite": "Development",
    "suiteDisplay": "Development",
    "hip": "HIP-1230",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1230-platform-the-container-plane",
    "detailsUrl": "https://hanzo.ai/cloud",
    "appUrl": "https://hanzo.app/cloud",
    "contributeUrl": "https://hanzo.app/cloud?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Intelligence. At any scale.",
    "summary": "Container, VM, and GPU infrastructure control plane for Hanzo Cloud.",
    "familiarAlternatives": [
      "AWS",
      "Google Cloud",
      "Azure",
      "DigitalOcean"
    ]
  },
  {
    "number": 55,
    "id": "flow",
    "name": "Hanzo Flow",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1064",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1064-flow-the-canvas-plane",
    "detailsUrl": "https://hanzo.ai/flow",
    "appUrl": "https://hanzo.app/flow",
    "contributeUrl": "https://hanzo.app/flow?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Make everything flow.",
    "summary": "Visual agentic workflow canvas for chaining models, tools, and event triggers.",
    "familiarAlternatives": [
      "n8n",
      "Zapier",
      "Make"
    ]
  },
  {
    "number": 56,
    "id": "auto",
    "name": "Hanzo Auto",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1063",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1063-auto-flows-that-run-themselves",
    "detailsUrl": "https://hanzo.ai/auto",
    "appUrl": "https://hanzo.app/auto",
    "contributeUrl": "https://hanzo.app/auto?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Let intelligence handle the routine.",
    "summary": "Autonomous background flows that monitor triggers and execute recurring work.",
    "familiarAlternatives": [
      "IFTTT",
      "Power Automate",
      "Zapier"
    ]
  },
  {
    "number": 57,
    "id": "jobs",
    "name": "Hanzo Jobs",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1062",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1062-tasks-the-durable-run",
    "detailsUrl": "https://hanzo.ai/jobs",
    "appUrl": "https://hanzo.app/jobs",
    "contributeUrl": "https://hanzo.app/jobs?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Get the work done.",
    "summary": "Durable distributed job runner with retries, replayable histories, and queues.",
    "familiarAlternatives": [
      "Temporal",
      "Inngest",
      "Trigger.dev"
    ]
  },
  {
    "number": 58,
    "id": "integrations",
    "name": "Hanzo Integrations",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1250",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1250-integrations-the-connection-registry",
    "detailsUrl": "https://hanzo.ai/integrations",
    "appUrl": "https://hanzo.app/integrations",
    "contributeUrl": "https://hanzo.app/integrations?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Better together.",
    "summary": "Connection registry for OAuth apps, webhooks, MCP servers, and API credentials.",
    "familiarAlternatives": [
      "Nango",
      "Pipedream",
      "Workato"
    ]
  },
  {
    "number": 59,
    "id": "mods",
    "name": "Hanzo Mods",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-0528",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0528-mods-the-app-sdk",
    "detailsUrl": "https://hanzo.ai/mods",
    "appUrl": "https://hanzo.app/mods",
    "contributeUrl": "https://hanzo.app/mods?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make it yours.",
    "summary": "Sandboxed WebAssembly app extension and theme studio for customizing Hanzo OS.",
    "familiarAlternatives": [
      "Browser extensions",
      "VS Code extensions",
      "Raycast extensions"
    ]
  },
  {
    "number": 60,
    "id": "builder",
    "name": "Hanzo Builder",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1451",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1451-hanzo-builder",
    "detailsUrl": "https://hanzo.ai/builder",
    "appUrl": "https://hanzo.app/builder",
    "contributeUrl": "https://hanzo.app/builder?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "If you can imagine it, build it.",
    "summary": "Visual full-stack application builder powered by shared declarative UI primitives.",
    "familiarAlternatives": [
      "Retool",
      "Bubble",
      "Lovable"
    ]
  },
  {
    "number": 61,
    "id": "monitor",
    "name": "Hanzo Monitor",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1240",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1240-o11y-the-observability-plane",
    "detailsUrl": "https://hanzo.ai/monitor",
    "appUrl": "https://hanzo.app/monitor",
    "contributeUrl": "https://hanzo.app/monitor?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "See everything that matters.",
    "summary": "Unified observability console for traces, metrics, logs, and uptime alerts.",
    "familiarAlternatives": [
      "Datadog",
      "Grafana",
      "New Relic"
    ]
  },
  {
    "number": 62,
    "id": "approvals",
    "name": "Hanzo Approvals",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1452",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1452-hanzo-approvals",
    "detailsUrl": "https://hanzo.ai/approvals",
    "appUrl": "https://hanzo.app/approvals",
    "contributeUrl": "https://hanzo.app/approvals?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "You're always in control.",
    "summary": "Human-in-the-loop review and policy approval queue for sensitive agent actions.",
    "familiarAlternatives": [
      "Approveit",
      "Power Automate Approvals",
      "approval workflows"
    ]
  },
  {
    "number": 63,
    "id": "scheduler",
    "name": "Hanzo Scheduler",
    "suite": "Automation",
    "suiteDisplay": "Automation",
    "hip": "HIP-1453",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1453-hanzo-scheduler",
    "detailsUrl": "https://hanzo.ai/scheduler",
    "appUrl": "https://hanzo.app/scheduler",
    "contributeUrl": "https://hanzo.app/scheduler?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Right on time. Every time.",
    "summary": "Cron and event-driven execution scheduler across workflows and calendars.",
    "familiarAlternatives": [
      "Cron",
      "Airflow",
      "Quartz Scheduler"
    ]
  },
  {
    "number": 64,
    "id": "crm",
    "name": "Hanzo CRM",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1120",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1120-crm-sales-pipeline",
    "detailsUrl": "https://hanzo.ai/crm",
    "appUrl": "https://hanzo.app/crm",
    "contributeUrl": "https://hanzo.app/crm?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every relationship matters.",
    "summary": "Customer relationship management for companies, contacts, and sales pipelines per org.",
    "familiarAlternatives": [
      "Salesforce",
      "HubSpot",
      "Twenty"
    ]
  },
  {
    "number": 65,
    "id": "commerce",
    "name": "Hanzo Commerce",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1220",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1220-commerce-the-merchant-half",
    "detailsUrl": "https://hanzo.ai/commerce",
    "appUrl": "https://hanzo.app/commerce",
    "contributeUrl": "https://hanzo.app/commerce?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make business beautiful.",
    "summary": "Headless commerce engine for catalogs, carts, subscriptions, and order fulfillment.",
    "familiarAlternatives": [
      "Shopify",
      "Medusa",
      "WooCommerce"
    ]
  },
  {
    "number": 66,
    "id": "pos",
    "name": "Hanzo POS",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1454",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1454-hanzo-pos",
    "detailsUrl": "https://hanzo.ai/pos",
    "appUrl": "https://hanzo.app/pos",
    "contributeUrl": "https://hanzo.app/pos?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Every sale starts here.",
    "summary": "Point-of-sale checkout terminal with inventory sync and hardware payment support.",
    "familiarAlternatives": [
      "Square POS",
      "Toast",
      "Clover"
    ]
  },
  {
    "number": 67,
    "id": "marketing",
    "name": "Hanzo Marketing",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1136",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1136-marketing-lifecycle-email",
    "detailsUrl": "https://hanzo.ai/marketing",
    "appUrl": "https://hanzo.app/marketing",
    "contributeUrl": "https://hanzo.app/marketing?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make your message matter.",
    "summary": "Lifecycle email, audience segmentation, and automated growth journeys.",
    "familiarAlternatives": [
      "Mailchimp",
      "Klaviyo",
      "Customer.io"
    ]
  },
  {
    "number": 68,
    "id": "campaigns",
    "name": "Hanzo Campaigns",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1110",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1110-campaign",
    "detailsUrl": "https://hanzo.ai/campaigns",
    "appUrl": "https://hanzo.app/campaigns",
    "contributeUrl": "https://hanzo.app/campaigns?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Turn attention into action.",
    "summary": "Multi-channel campaign planner with attribution tracking and spend controls.",
    "familiarAlternatives": [
      "Google Ads Manager",
      "Meta Ads Manager",
      "Skai"
    ]
  },
  {
    "number": 69,
    "id": "social",
    "name": "Hanzo Social",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1153",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1153-social-transport-publishing",
    "detailsUrl": "https://hanzo.ai/social",
    "appUrl": "https://hanzo.app/social",
    "contributeUrl": "https://hanzo.app/social?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Be part of the conversation.",
    "summary": "Social publishing calendar for scheduling, drafting, and analyzing cross-network posts.",
    "familiarAlternatives": [
      "Buffer",
      "Hootsuite",
      "Sprout Social"
    ]
  },
  {
    "number": 70,
    "id": "support",
    "name": "Hanzo Support",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1131",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1131-help-support-desk",
    "detailsUrl": "https://hanzo.ai/support",
    "appUrl": "https://hanzo.app/support",
    "contributeUrl": "https://hanzo.app/support?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Be there when it matters.",
    "summary": "Omnichannel customer support help desk with tickets, SLAs, and AI triage.",
    "familiarAlternatives": [
      "Zendesk",
      "Intercom",
      "Freshdesk"
    ]
  },
  {
    "number": 71,
    "id": "booking",
    "name": "Hanzo Booking",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1455",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1455-hanzo-booking",
    "detailsUrl": "https://hanzo.ai/booking",
    "appUrl": "https://hanzo.app/booking",
    "contributeUrl": "https://hanzo.app/booking?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make connecting effortless.",
    "summary": "Client appointment scheduling with service catalogs, deposits, and reminders.",
    "familiarAlternatives": [
      "Calendly",
      "Acuity Scheduling",
      "Booksy"
    ]
  },
  {
    "number": 72,
    "id": "sales",
    "name": "Hanzo Sales",
    "suite": "Sales & Commerce",
    "suiteDisplay": "Sales and Commerce",
    "hip": "HIP-1456",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1456-hanzo-sales",
    "detailsUrl": "https://hanzo.ai/sales",
    "appUrl": "https://hanzo.app/sales",
    "contributeUrl": "https://hanzo.app/sales?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Turn possibilities into progress.",
    "summary": "AI-assisted sales engagement workspace for outreach, call intelligence, and deal rooms.",
    "familiarAlternatives": [
      "Outreach",
      "Salesloft",
      "Apollo"
    ]
  },
  {
    "number": 73,
    "id": "team",
    "name": "Hanzo Team",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1048",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1048-team",
    "detailsUrl": "https://hanzo.ai/team",
    "appUrl": "https://hanzo.app/team",
    "contributeUrl": "https://hanzo.app/team?contribute=1",
    "status": "live",
    "tier": "founders",
    "tagline": "Great minds. Working together.",
    "summary": "Unified organization workspace for channels, threads, issues, projects, and collaboration.",
    "familiarAlternatives": [
      "Slack",
      "Discord",
      "Microsoft Teams"
    ]
  },
  {
    "number": 74,
    "id": "projects",
    "name": "Hanzo Projects",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1457",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1457-hanzo-projects",
    "detailsUrl": "https://hanzo.ai/projects",
    "appUrl": "https://hanzo.app/projects",
    "contributeUrl": "https://hanzo.app/projects?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Bring ambitious ideas to life.",
    "summary": "Cross-functional project tracker with milestones, sprints, timelines, and dependencies.",
    "familiarAlternatives": [
      "Linear",
      "Jira",
      "Asana",
      "Monday.com"
    ]
  },
  {
    "number": 75,
    "id": "hr",
    "name": "Hanzo HR",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1458",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1458-hanzo-hr",
    "detailsUrl": "https://hanzo.ai/hr",
    "appUrl": "https://hanzo.app/hr",
    "contributeUrl": "https://hanzo.app/hr?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Put people first.",
    "summary": "Employee directory, onboarding checklists, time-off tracking, and org charts.",
    "familiarAlternatives": [
      "BambooHR",
      "Rippling",
      "HiBob"
    ]
  },
  {
    "number": 76,
    "id": "recruit",
    "name": "Hanzo Recruit",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1459",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1459-hanzo-recruit",
    "detailsUrl": "https://hanzo.ai/recruit",
    "appUrl": "https://hanzo.app/recruit",
    "contributeUrl": "https://hanzo.app/recruit?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Find your next great teammate.",
    "summary": "Applicant tracking pipeline for job postings, candidate reviews, and interviews.",
    "familiarAlternatives": [
      "Greenhouse",
      "Lever",
      "Ashby"
    ]
  },
  {
    "number": 77,
    "id": "legal",
    "name": "Hanzo Legal",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1135",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1135-legal-documents",
    "detailsUrl": "https://hanzo.ai/legal",
    "appUrl": "https://hanzo.app/legal",
    "contributeUrl": "https://hanzo.app/legal?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Clarity in every agreement.",
    "summary": "Contract drafting, clause libraries, redlining, and legal document management.",
    "familiarAlternatives": [
      "Ironclad",
      "Harvey",
      "Spellbook"
    ]
  },
  {
    "number": 78,
    "id": "sign",
    "name": "Hanzo Sign",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1125",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1125-esign-signatures",
    "detailsUrl": "https://hanzo.ai/sign",
    "appUrl": "https://hanzo.app/sign",
    "contributeUrl": "https://hanzo.app/sign?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make it official.",
    "summary": "Cryptographically verifiable electronic signatures with full document audit trails.",
    "familiarAlternatives": [
      "DocuSign",
      "Adobe Sign",
      "Dropbox Sign"
    ]
  },
  {
    "number": 79,
    "id": "company",
    "name": "Hanzo Company",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1312",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1312-company-the-formation-machine",
    "detailsUrl": "https://hanzo.ai/company",
    "appUrl": "https://hanzo.app/company",
    "contributeUrl": "https://hanzo.app/company?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Build something that lasts.",
    "summary": "Entity formation, corporate filings, registered agent records, and governance workflows.",
    "familiarAlternatives": [
      "Stripe Atlas",
      "Clerky",
      "Doola"
    ]
  },
  {
    "number": 80,
    "id": "captable",
    "name": "Hanzo CapTable",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1111",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1111-captable",
    "detailsUrl": "https://hanzo.ai/captable",
    "appUrl": "https://hanzo.app/captable",
    "contributeUrl": "https://hanzo.app/captable?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Know what you own.",
    "summary": "Equity ledger for cap tables, SAFEs, option grants, and dilution modeling.",
    "familiarAlternatives": [
      "Carta",
      "Pulley",
      "Ledgy"
    ]
  },
  {
    "number": 81,
    "id": "fundraise",
    "name": "Hanzo Fundraise",
    "suite": "Business Operations",
    "suiteDisplay": "Business Operations",
    "hip": "HIP-1460",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1460-hanzo-fundraise",
    "detailsUrl": "https://hanzo.ai/fundraise",
    "appUrl": "https://hanzo.app/fundraise",
    "contributeUrl": "https://hanzo.app/fundraise?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Turn ambition into opportunity.",
    "summary": "Investor data rooms, pitch tracking, and round management for founders.",
    "familiarAlternatives": [
      "Visible",
      "Foundersuite",
      "DocSend"
    ]
  },
  {
    "number": 82,
    "id": "accounting",
    "name": "Hanzo Accounting",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1001",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1001-ledger-double-entry-ledger",
    "detailsUrl": "https://hanzo.ai/accounting",
    "appUrl": "https://hanzo.app/accounting",
    "contributeUrl": "https://hanzo.app/accounting?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Everything adds up.",
    "summary": "Double-entry bookkeeping ledger with chart of accounts and reconciliation.",
    "familiarAlternatives": [
      "QuickBooks",
      "Xero",
      "FreshBooks"
    ]
  },
  {
    "number": 83,
    "id": "finance",
    "name": "Hanzo Finance",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1461",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1461-hanzo-finance",
    "detailsUrl": "https://hanzo.ai/finance",
    "appUrl": "https://hanzo.app/finance",
    "contributeUrl": "https://hanzo.app/finance?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "See the bigger picture.",
    "summary": "Financial planning, forecasting, scenario modeling, and KPI dashboards.",
    "familiarAlternatives": [
      "Runway",
      "Pigment",
      "Anaplan"
    ]
  },
  {
    "number": 84,
    "id": "billing",
    "name": "Hanzo Billing",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1462",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1462-hanzo-billing",
    "detailsUrl": "https://hanzo.ai/billing",
    "appUrl": "https://hanzo.app/billing",
    "contributeUrl": "https://hanzo.app/billing?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Get paid. Simply.",
    "summary": "Automated invoicing, usage metering, and subscription billing operations.",
    "familiarAlternatives": [
      "Stripe Billing",
      "Chargebee",
      "Recurly"
    ]
  },
  {
    "number": 85,
    "id": "payments",
    "name": "Hanzo Payments",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-0018",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0018-payment-processing-standard",
    "detailsUrl": "https://hanzo.ai/payments",
    "appUrl": "https://hanzo.app/payments",
    "contributeUrl": "https://hanzo.app/payments?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Value moves with you.",
    "summary": "Multi-rail payment processing for cards, bank transfers, and digital assets.",
    "familiarAlternatives": [
      "Stripe Payments",
      "Adyen",
      "PayPal"
    ]
  },
  {
    "number": 86,
    "id": "treasury",
    "name": "Hanzo Treasury",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1221",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1221-treasury-the-reserve-fund",
    "detailsUrl": "https://hanzo.ai/treasury",
    "appUrl": "https://hanzo.app/treasury",
    "contributeUrl": "https://hanzo.app/treasury?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Stay in command of your capital.",
    "summary": "Cash management, reserves, liquidity routing, and multi-currency payouts.",
    "familiarAlternatives": [
      "Modern Treasury",
      "Kyriba",
      "Trovata"
    ]
  },
  {
    "number": 87,
    "id": "insights",
    "name": "Hanzo Insights",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1405",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1405-unified-global-analytics",
    "detailsUrl": "https://hanzo.ai/insights",
    "appUrl": "https://hanzo.app/insights",
    "contributeUrl": "https://hanzo.app/insights?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "See what others miss.",
    "summary": "Unified product and business analytics with funnels, cohorts, and experiments.",
    "familiarAlternatives": [
      "PostHog",
      "Mixpanel",
      "Amplitude",
      "Google Analytics"
    ]
  },
  {
    "number": 88,
    "id": "erp",
    "name": "Hanzo ERP",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1463",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1463-hanzo-erp",
    "detailsUrl": "https://hanzo.ai/erp",
    "appUrl": "https://hanzo.app/erp",
    "contributeUrl": "https://hanzo.app/erp?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Your entire business. In harmony.",
    "summary": "Integrated enterprise resource planning across inventory, procurement, and operations.",
    "familiarAlternatives": [
      "NetSuite",
      "SAP Business One",
      "Odoo"
    ]
  },
  {
    "number": 89,
    "id": "supply",
    "name": "Hanzo Supply",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1464",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1464-hanzo-supply",
    "detailsUrl": "https://hanzo.ai/supply",
    "appUrl": "https://hanzo.app/supply",
    "contributeUrl": "https://hanzo.app/supply?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Keep everything moving.",
    "summary": "Supply chain visibility for vendors, purchase orders, logistics, and fulfillment.",
    "familiarAlternatives": [
      "SAP Ariba",
      "Coupa",
      "project44"
    ]
  },
  {
    "number": 90,
    "id": "data",
    "name": "Hanzo Data",
    "suite": "Finance & Analytics",
    "suiteDisplay": "Finance and Analytics",
    "hip": "HIP-1465",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1465-hanzo-data",
    "detailsUrl": "https://hanzo.ai/data",
    "appUrl": "https://hanzo.app/data",
    "contributeUrl": "https://hanzo.app/data?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Make the complex clear.",
    "summary": "High-speed analytical data workbench built on Arrow, Polars, and DataFusion.",
    "familiarAlternatives": [
      "Tableau Prep",
      "Alteryx",
      "DuckDB tooling"
    ]
  },
  {
    "number": 91,
    "id": "research",
    "name": "Hanzo Research",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1334",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1334-research-unified-runtime",
    "detailsUrl": "https://hanzo.ai/research",
    "appUrl": "https://hanzo.app/research",
    "contributeUrl": "https://hanzo.app/research?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Follow your curiosity.",
    "summary": "Unified research runtime tracking datasets, runs, evaluations, and verifiable claims.",
    "familiarAlternatives": [
      "Elicit",
      "ResearchRabbit",
      "Open Science Framework"
    ]
  },
  {
    "number": 92,
    "id": "science",
    "name": "Hanzo Science",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1403",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1403-autonomous-scientific-research-protocol",
    "detailsUrl": "https://hanzo.ai/science",
    "appUrl": "https://hanzo.app/science",
    "contributeUrl": "https://hanzo.app/science?contribute=1",
    "status": "live",
    "tier": "free",
    "tagline": "Discover what comes next.",
    "summary": "Autonomous scientific discovery console for hypotheses, studies, machines, and schedules.",
    "familiarAlternatives": [
      "AI co-scientist platforms",
      "laboratory research software",
      "experiment orchestrators"
    ]
  },
  {
    "number": 93,
    "id": "train",
    "name": "Hanzo Train",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1333",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1333-train-one-endpoint-for-training",
    "detailsUrl": "https://hanzo.ai/train",
    "appUrl": "https://hanzo.app/train",
    "contributeUrl": "https://hanzo.app/train?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Build better intelligence.",
    "summary": "Distributed model training and fine-tuning workbench with checkpoint lineage.",
    "familiarAlternatives": [
      "Axolotl",
      "NVIDIA NeMo",
      "Hugging Face training tools"
    ]
  },
  {
    "number": 94,
    "id": "eval",
    "name": "Hanzo Eval",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-0129",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-0129-eval-the-judgment-plane",
    "detailsUrl": "https://hanzo.ai/eval",
    "appUrl": "https://hanzo.app/eval",
    "contributeUrl": "https://hanzo.app/eval?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Know how good it really is.",
    "summary": "Systematic model evaluation suite with frozen gates, rubrics, and regressions.",
    "familiarAlternatives": [
      "LangSmith",
      "Braintrust",
      "DeepEval",
      "Weights & Biases evaluations"
    ]
  },
  {
    "number": 95,
    "id": "3d",
    "name": "Hanzo 3D",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1466",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1466-hanzo-3d",
    "detailsUrl": "https://hanzo.ai/3d",
    "appUrl": "https://hanzo.app/3d",
    "contributeUrl": "https://hanzo.app/3d?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Give imagination another dimension.",
    "summary": "Real-time 3D scene modeling, shading, and WebGPU asset authoring studio.",
    "familiarAlternatives": [
      "Blender",
      "Cinema 4D",
      "Maya"
    ]
  },
  {
    "number": 96,
    "id": "cad",
    "name": "Hanzo CAD",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1467",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1467-hanzo-cad",
    "detailsUrl": "https://hanzo.ai/cad",
    "appUrl": "https://hanzo.app/cad",
    "contributeUrl": "https://hanzo.app/cad?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Engineer what's next.",
    "summary": "Parametric solid modeling and engineering CAD studio for manufacturing workflows.",
    "familiarAlternatives": [
      "AutoCAD",
      "Fusion",
      "SolidWorks",
      "FreeCAD"
    ]
  },
  {
    "number": 97,
    "id": "games",
    "name": "Hanzo Games",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1468",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1468-hanzo-games",
    "detailsUrl": "https://hanzo.ai/games",
    "appUrl": "https://hanzo.app/games",
    "contributeUrl": "https://hanzo.app/games?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Create worlds worth exploring.",
    "summary": "Interactive 2D and 3D game development studio with physics and live scenes.",
    "familiarAlternatives": [
      "Unity",
      "Godot",
      "Unreal Engine"
    ]
  },
  {
    "number": 98,
    "id": "simulate",
    "name": "Hanzo Simulate",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1469",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1469-hanzo-simulate",
    "detailsUrl": "https://hanzo.ai/simulate",
    "appUrl": "https://hanzo.app/simulate",
    "contributeUrl": "https://hanzo.app/simulate?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Explore the possible.",
    "summary": "Physics and multi-agent simulation environment for testing complex systems.",
    "familiarAlternatives": [
      "MATLAB Simulink",
      "AnyLogic",
      "Ansys"
    ]
  },
  {
    "number": 99,
    "id": "maps",
    "name": "Hanzo Maps",
    "suite": "Science & Engineering",
    "suiteDisplay": "Science and Engineering",
    "hip": "HIP-1470",
    "hipUrl": "https://hips.hanzo.ai/docs/hip-1470-hanzo-maps",
    "detailsUrl": "https://hanzo.ai/maps",
    "appUrl": "https://hanzo.app/maps",
    "contributeUrl": "https://hanzo.app/maps?contribute=1",
    "status": "beta",
    "tier": "founders",
    "tagline": "Discover a world of possibilities.",
    "summary": "Vector cartography, geospatial layers, and offline-capable interactive mapping.",
    "familiarAlternatives": [
      "ArcGIS",
      "QGIS",
      "Mapbox",
      "Google Earth"
    ]
  }
];

export const LIVE_APPS_COUNT = CATALOG_APPS.filter((app) => app.status === "live").length;
export const BETA_APPS_COUNT = CATALOG_APPS.filter((app) => app.status === "beta").length;

export function formatAppNumber(num: number): string {
  return String(num).padStart(2, "0");
}
