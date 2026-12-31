const createEmptyCaseStudy = () => ({
  tldr: "",
  highlights: [],
  problem: "",
  contribution: [],
  solution: "",
  stackNotes: [],
  decisions: [],
  evidence: [],
  outcome: "",
  limitations: "",
  architecture: "",
  evidenceLinks: [],
  limitationItems: [],
  deferredItems: [],
  availabilityNote: "",
});

export const projects = [
  {
    slug: "palander",
    title: "Palander",
    summary:
      "Full-stack execution planner organizing domains, objectives, recurring tasks, and calendar timelines over FastAPI and PostgreSQL.",
    status: "in-progress",
    featured: true,
    role: "Solo Author",
    timeline: "",
    stack: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React",
      "TypeScript",
      "Docker",
    ],
    thumbnail: "/projects/palander/walkthrough.gif",
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    links: {
      demo: "",
      repo: "https://github.com/Trevor5008/Palander",
    },
    caseStudy: {
      tldr: "Execution planner that ties daily tasks and recurring events to long-term objectives, built on FastAPI, PostgreSQL, and React.",
      highlights: [
        "185 backend · 63 frontend tests · 3-job CI",
        "Pal AI co-pilot with diff-manifest staging",
        "Scoped recurring edits & mobile PWA",
      ],
      availabilityNote:
        "Palander currently runs locally via Docker Compose with a one-command synthetic demo. There is no public hosted demo, and no GitHub Release or GHCR container tag has been published yet.",
      problem:
        "Solo operators juggling engineering and coursework end up with tasks scattered across calendars, to-do lists, and notes, breaking links to bigger goals and recurring commitments.",
      contribution: [
        "Sole product and engineering owner: scoped the product, designed the PostgreSQL schema, and built the FastAPI backend and React PWA.",
        "Built Pal AI co-pilot with ScheduleDiffBatch preview/commit, pgvector syllabus retrieval, scoped recurrence, and paste/PDF schedule import.",
        "Set up verification: 185 backend tests (with offline golden eval), 63 frontend tests, 3-job CI, and dependency audits.",
      ],
      solution:
        "Users organize work by domain and objective, run the day from a dark-first Daily timeline and execution pane, review objectives with Pal in Planning, and import recurring schedules from text or PDF.",
      architecture:
        "A React 19 PWA calls FastAPI over HttpOnly cookie auth, backed by PostgreSQL 16 (with pgvector) and Alembic. Pal's agent pipeline pairs a deterministic context assembler with ScheduleDiffBatch preview/commit so AI proposals never write silently.\n\nRecurring items store one RRULE per series with per-date occurrence overrides.",
      stackNotes: [
        {
          tech: "FastAPI, SQLAlchemy & Alembic",
          why: "Typed API contracts, link validation, recurrence expansion, and versioned migrations.",
        },
        {
          tech: "PostgreSQL 16",
          why: "Relational ownership rules and unique per-date occurrence records.",
        },
        {
          tech: "React 19 & TypeScript",
          why: "Daily, Planning, Weekly, and Monthly views with scoped recurrence editing.",
        },
        {
          tech: "Docker Compose & GitHub Actions",
          why: "Backend, frontend, and container health checks on every push and pull request.",
        },
      ],
      decisions: [
        {
          title: "Retire in-app notes (v0.12)",
          options:
            "Keep built-in notes, or limit Palander to dated execution.",
          choice:
            "Removed notes in migration 008 with an export path, leaving long-form writing to tools like Obsidian.",
          tradeoff: "Lost inline journaling; gained a smaller, clearer product.",
        },
        {
          title: "Store recurrence rules, not rows",
          options:
            "Create a row for every future date, or store one RRULE per series.",
          choice:
            "Stored RRULEs on each series, kept per-date changes in occurrence tables, and required an explicit edit scope.",
          tradeoff:
            "More complex expansion and UI, but bounded storage and no ambiguous edits.",
        },
        {
          title: "Synthetic local demo over a hosted sandbox",
          options:
            "Host a shared demo database, or ship a one-command local seed.",
          choice:
            "Built a reset script that seeds synthetic data anchored to a fixed date.",
          tradeoff:
            "Reviewers run Docker locally, but no shared state or personal data is exposed.",
        },
      ],
      evidence: [
        {
          src: "/projects/palander/hero.png",
          alt: "Palander dark-first Daily workspace on December 16, 2026 showing Sleep, Deep work block, and Team sync on the timeline beside Time blocks, Today, Overdue, and Completed tasks.",
          caption:
            "Daily view: dark-first timeline beside Today, Overdue, and Time blocks.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/walkthrough.gif",
          alt: "Animated walkthrough of Palander showing Daily view, Planning, Pal co-pilot, Diff Manifest, recurrence modal, schedule import, and mobile monthly dot-grid.",
          caption:
            "Walkthrough: Daily, Planning, Pal, diff manifest, recurrence, import, and mobile.",
          width: 1280,
          height: 720,
        },
        {
          src: "/projects/palander/planning.png",
          alt: "Palander Planning view displaying the Live Objectives Board grouped by domain alongside the Pal co-pilot panel.",
          caption:
            "Planning view: active objectives by domain alongside the Pal workspace.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/pal-planning.png",
          alt: "Palander Planning view focused on the Pal co-pilot chat composer with syllabus PDF attachment and paste controls.",
          caption:
            "Pal co-pilot: chat composer with syllabus PDF/paste attachment.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/diff-manifest.png",
          alt: "Palander Diff Manifest drawer expanded in Planning showing a staged CREATE task proposal with Preview, Apply, and Dismiss actions.",
          caption:
            "Diff manifest: staged proposals require Preview and Apply before DB writes.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/recurrence.png",
          alt: "Palander event and recurrence modal displaying domain selection, schedule timing, and recurrence frequency controls.",
          caption:
            "Recurring modal: frequency, overdue policy, and occurrence vs series scope.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/schedule-import.png",
          alt: "Palander Import schedule modal on the Paste text tab showing synthetic Chemistry Lab and Team Sync rows ready to extract.",
          caption:
            "Schedule import: pasted text becomes recurring calendar entries to review.",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/palander/mobile-daily.png",
          alt: "Palander mobile PWA Daily view showing Schedule, Tasks, and Pal tabs above the timeline on a phone viewport.",
          caption:
            "Mobile Daily: Schedule, Tasks, and Pal tabs in PWA layout.",
          width: 1170,
          height: 1992,
        },
        {
          src: "/projects/palander/mobile-month.png",
          alt: "Palander mobile PWA Monthly view showing the dot-grid calendar and selected-day event list.",
          caption:
            "Mobile Monthly: dot-grid calendar and selected-day agenda.",
          width: 1170,
          height: 1992,
        },
      ],
      evidenceLinks: [
        {
          label: "Full case-study source",
          url: "https://github.com/Trevor5008/Palander/blob/main/docs/portfolio-case-study.md",
          note: "Every claim mapped to code, migrations, and tests.",
        },
        {
          label: "Setup & test log",
          url: "https://github.com/Trevor5008/Palander/blob/main/docs/clean-checkout.md",
          note: "Clean-checkout steps and recorded test runs.",
        },
        {
          label: "CI workflow",
          url: "https://github.com/Trevor5008/Palander/blob/main/.github/workflows/ci.yml",
          note: "Backend, frontend, and Docker Compose jobs.",
        },
        {
          label: "Architecture & data flow",
          url: "https://github.com/Trevor5008/Palander/blob/main/docs/data-flow.md",
          note: "Request paths, schema links, and recurrence scopes.",
        },
        {
          label: "Dependency audit",
          url: "https://github.com/Trevor5008/Palander/blob/main/docs/dependency-audit.md",
          note: "Backend and frontend audit results and accepted risks.",
        },
        {
          label: "Demo walkthrough & reset",
          url: "https://github.com/Trevor5008/Palander/blob/main/docs/demo/walkthrough.md",
          note: "One-command synthetic seed, walkthrough, and capture notes.",
        },
      ],
      outcome:
        "Ships daily execution, planning, recurrence, schedule import, Pal diff staging, and mobile PWA—verified by 185 backend and 63 frontend tests in CI.",
      limitations: "",
      limitationItems: [
        "No hosted demo, tagged release, or published container image yet.",
        "PDF import reads text-based PDFs only, and reminders aren't shown in the UI.",
        "Broad UI regression still relies on seeded demo capture alongside unit tests.",
      ],
      deferredItems: [
        "Sprint 2 (draft, not committed): simpler Daily and Overdue lists and bulk overdue cleanup.",
        "First tagged release and GHCR container publish (deferred backlog item).",
        "Social OAuth/MFA and user preferences/settings page (backlog).",
      ],
    },
  },
  {
    slug: "rsa-learning-lab",
    title: "RSA Learning Lab",
    summary:
      "Interactive cryptography workbench demonstrating step-by-step RSA key generation, modular arithmetic, and textbook-versus-production security boundaries.",
    status: "live",
    featured: true,
    role: "Solo Author",
    timeline: "",
    stack: ["React", "TypeScript", "Flask", "SymPy", "Pytest", "Vitest"],
    thumbnail: "/projects/rsa-learning-lab/preview.gif",
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    links: {
      demo: "https://rsa-cipher-demo.onrender.com",
      repo: "https://github.com/Trevor5008/rsa-cipher-demo",
    },
    caseStudy: {
      tldr: "Interactive lab that shows every step of RSA, from key generation to decryption, and why textbook RSA isn't secure.",
      highlights: [
        "Live demo on Render",
        "83 backend · 66 frontend tests",
        "Automated axe-core accessibility checks",
      ],
      problem:
        "Cryptography courses often jump from modular-arithmetic definitions straight to library calls. Students rarely get to inspect intermediate values like n, φ(n), and d, see how bad parameters fail, or watch textbook RSA leak patterns in plaintext.",
      contribution: [
        "Built the Flask and SymPy teaching API for key generation, encryption, and decryption, with clear validation messages and 4096-bit limits.",
        "Rebuilt the frontend in strict TypeScript as a three-step guided workspace with worked examples, trace tables, and one-click round trips.",
        "Wrote the companion RSA math reference and verified the app with 83 backend and 66 frontend tests, including accessibility checks.",
      ],
      solution:
        "Learners pick preset or custom primes and watch n, φ(n), and d derive live. Encrypting shows the arithmetic for each character in a trace table, and the result passes straight into decryption to confirm the round trip. Keyboard support and screen-reader announcements cover every step.",
      stackNotes: [
        {
          tech: "React 18 & TypeScript",
          why: "Typed contracts across the key, encrypt, and decrypt steps in one accessible workspace.",
        },
        {
          tech: "Flask, Gunicorn & SymPy",
          why: "Arbitrary-precision primality checks, modular inverses, and exponentiation behind bounded endpoints.",
        },
        {
          tech: "Pytest, Vitest & axe-core",
          why: "Validation edge cases, round-trip workflows, and automated accessibility checks.",
        },
      ],
      decisions: [
        {
          title: "Send big integers as decimal strings",
          options: "JSON numbers, hex/Base64 encodings, or decimal strings.",
          choice:
            "Serialized every RSA value as a decimal string, capped at 4096 bits.",
          tradeoff:
            "No precision loss past JavaScript's 2^53 limit, and values match the on-screen math, at the cost of slightly larger payloads.",
        },
        {
          title: "Teach textbook RSA, with warnings",
          options:
            "Hide patterns behind OAEP padding, or encrypt each character directly.",
          choice:
            "Encrypted each character's code point and showed how repeated letters produce repeated ciphertext.",
          tradeoff:
            "The math stays transparent and hand-checkable, so the cipher is for learning only.",
        },
        {
          title: "One service for the app and API",
          options:
            "Separate frontend and API services, or Flask serving both.",
          choice:
            "Flask and Gunicorn serve the built frontend and the API from one Render service.",
          tradeoff:
            "No CORS rules or URL drift, but no CDN caching and free-tier cold starts.",
        },
      ],
      evidence: [],
      outcome:
        "Live at rsa-cipher-demo.onrender.com with 83 backend and 66 frontend tests passing, plus documented mobile and keyboard-only walkthroughs.",
      limitations:
        "Implements unpadded textbook RSA strictly for education, so it isn't for real secrets. Inputs are capped at 1,000 characters and 4096 bits, repository CI is still to come, and free-tier hosting can take about 30 seconds to wake.",
    },
  },
  {
    slug: "stacktrack",
    title: "StackTrack",
    summary:
      "Offline-first mobile blackjack bankroll and live-session tracker with SQLite persistence, table-rule analysis, and risk-of-ruin heuristics.",
    status: "in-progress",
    featured: true,
    role: "Solo Author",
    timeline: "",
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    thumbnail: "",
    links: {
      demo: "",
      repo: "https://github.com/Trevor5008/StackTrack",
    },
    caseStudy: createEmptyCaseStudy(),
  },
  {
    slug: "critical-materials-recovery",
    title: "Critical Materials Recovery",
    summary:
      "Contract-driven decision-support prototype linking DLA PUB LOG catalog records to USGS critical-mineral references with deterministic rule traces.",
    status: "in-progress",
    featured: false,
    role: "Team Project — Schema, Ingestion, and Decision-Support Lead",
    timeline: "",
    stack: ["Python", "Pydantic", "JSON Schema", "Streamlit"],
    thumbnail: "",
    links: {
      demo: "",
      repo: "https://github.com/hmedi028/Critical-Materials-Recovery-Capstone-Project",
    },
    caseStudy: createEmptyCaseStudy(),
  },
  {
    slug: "market-sentiment-analysis",
    title: "Market Sentiment Analysis",
    summary:
      "Reproducible news-ingestion and FinBERT sentiment pipeline examining coverage, sentiment signals, and short-term market behavior.",
    status: "in-progress",
    featured: false,
    role: "Team Lead and Project Manager",
    timeline: "",
    stack: ["Python", "FinBERT", "pandas", "Parquet"],
    thumbnail: "",
    links: {
      demo: "",
      repo: "https://github.com/Trevor5008/market-sentiment-analysis",
    },
    caseStudy: createEmptyCaseStudy(),
  },
  {
    slug: "f1-podium-prediction",
    title: "F1 Podium Prediction",
    summary:
      "Binary podium classification pipeline comparing three machine learning models against a held-out 2024 Formula 1 season.",
    status: "in-progress",
    featured: false,
    role: "Solo Author",
    timeline: "",
    stack: ["Python", "pandas", "scikit-learn", "XGBoost"],
    thumbnail: "",
    links: {
      demo: "",
      repo: "https://github.com/Trevor5008/f1-podium-prediction",
    },
    caseStudy: createEmptyCaseStudy(),
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
