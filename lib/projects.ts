type Metric = {
  figure: string;
  label: string;
  detail: string;
  context?: string;
};

type ArchitectureStage = {
  name: string;
  role: string;
  technology: "web" | "api" | "queue" | "worker" | "data";
};

type Project = {
  slug: string;
  name: string;
  tagline: string;
  repository: string;
  architectureSource: string;
  verificationSource: string;
  problem: string;
  solution: string;
  metrics: readonly Metric[];
  stages: readonly ArchitectureStage[];
  flow: readonly string[];
  challenges: readonly { title: string; text: string }[];
  performance: string;
  testing: string;
  screenshot: {
    src: string;
    alt: string;
    caption: string;
    source: string;
    width: number;
    height: number;
  };
};

export const projects = [
  {
    slug: "devrank",
    name: "DevRank",
    tagline: "Role-Based Developer Evaluation Platform",
    repository: "https://github.com/darsh73an/devrank",
    architectureSource:
      "https://github.com/darsh73an/devrank/blob/main/docs/ARCHITECTURE.md",
    verificationSource:
      "https://github.com/darsh73an/devrank/blob/main/docs/R7-RELEASE.md",
    problem:
      "Developer evidence is scattered across repositories and coding platforms, making it hard to compare candidates consistently or explain a score.",
    solution:
      "DevRank collects and verifies evidence across nine linkable platforms, scores it against four role-specific rulesets, and lets candidates control what recruiters see.",
    metrics: [
      {
        figure: "81.8%",
        label: "Fewer simulated provider API requests",
        context: "Warm Redis cache",
        detail:
          "Warm Redis cache in a five-candidate local workload with simulated providers. Requests fell from 55 to 10.",
      },
      {
        figure: "1 / 100",
        label: "Evaluations / concurrent requests",
        context: "Controlled same-candidate test",
        detail:
          "In a controlled same-candidate test, 100 concurrent requests triggered one persisted run, one queued job, and one execution.",
      },
      {
        figure: "870+",
        label: "Passing automated tests",
        detail:
          "Resume snapshot covering scoring, authentication, consent, security, and background worker recovery.",
      },
    ],
    stages: [
      {
        name: "Next.js",
        role: "Candidate & recruiter workspaces",
        technology: "web",
      },
      { name: "Express", role: "Consent & run admission", technology: "api" },
      {
        name: "Redis / BullMQ",
        role: "Delivery & evidence cache",
        technology: "queue",
      },
      {
        name: "Evaluation worker",
        role: "Collect, score & advise",
        technology: "worker",
      },
      {
        name: "PostgreSQL",
        role: "Evidence, rules & results",
        technology: "data",
      },
    ],
    flow: [
      "The Express API verifies the candidate session and consent, then reserves a run and records queue intent in one PostgreSQL transaction.",
      "A stable BullMQ job ID identifies the delivery. The worker checks consent again and resumes collection from durable checkpoints.",
      "GitHub and GitLab repository evidence goes through provenance, fork, and duplicate-tree checks before it reaches scoring. GitLab collection uses REST and GraphQL.",
      "Versioned role rules produce the score from the evidence snapshot. Advisory feedback runs after the score is saved. Recruiter views enforce sharing choices and support blind review within a job.",
    ],
    challenges: [
      {
        title: "Evidence trust",
        text: "Account ownership proof, verified observations, missing evidence, and measured zero are treated separately. Fork and exact-tree checks prevent duplicate repository signals from inflating a score.",
      },
      {
        title: "Reproducible scoring",
        text: "A run-scoped evidence snapshot and versioned role rules keep scoring deterministic. AI-assisted feedback uses bounded evidence and has no write path to authoritative scores.",
      },
      {
        title: "Candidate privacy",
        text: "Collection, discovery, outreach, contact sharing, and scorecard sharing have independent grants. Blind review uses job-scoped aliases and suppresses identifying fields.",
      },
    ],
    performance:
      "The worker uses candidate-scoped Redis evidence caches with explicit expiry. Repository list and head checks keep reuse tied to the current revision. A database admission lock, stable queue ID, and token-owned worker lease protect different stages from duplicate work.",
    testing:
      "The suite covers versioned scoring, account ownership and authorization, privacy and consent, API contracts, and recovery. Controlled benchmarks exercise simulated provider traffic and concurrent submissions through the real admission and queue paths.",
    screenshot: {
      src: "/projects/devrank-dashboard.webp",
      width: 1280,
      height: 1000,
      alt: "DevRank candidate dashboard showing a role scorecard, evidence breakdown, and evaluation activity.",
      caption:
        "DevRank application screenshot · Candidate dashboard with fixture data",
      source:
        "https://github.com/darsh73an/devrank/blob/main/docs/screenshots/graphite-lime/candidate-dashboard-fixture-dark-1280.png",
    },
  },
  {
    slug: "impactlens",
    name: "ImpactLens",
    tagline: "Code Change Impact Analyzer",
    repository: "https://github.com/darsh73an/ImpactLens",
    architectureSource:
      "https://github.com/darsh73an/ImpactLens#3-architecture",
    verificationSource:
      "https://github.com/darsh73an/ImpactLens/blob/main/docs/day47-verification.md#current-benchmark",
    problem:
      "A line diff shows what changed, but it leaves reviewers to trace which callers, routes, and tests could be affected.",
    solution:
      "ImpactLens pins public GitHub comparisons to exact commits and traces direct and transitive JavaScript and TypeScript dependencies, affected routes, and relevant regression tests.",
    metrics: [
      {
        figure: "41%",
        label: "Lower p95 worker latency",
        context: "Local vs. full indexing · 160 files/revision",
        detail:
          "Versus full indexing in a local benchmark with 160 source files per revision and 20 measured serial jobs per mode. Worker execution through commit fell from 1,279.08 ms to 751.82 ms at p95.",
      },
      {
        figure: "611",
        label: "Automated tests",
        detail:
          "Recorded in the v10 verification run, including the service-backed integration suite.",
      },
      {
        figure: "66",
        label: "Service-backed integration tests",
        detail:
          "Included in the 611-test total. Coverage includes ownership, durable publication, and queue recovery.",
      },
    ],
    stages: [
      { name: "Next.js", role: "Compare & inspect reports", technology: "web" },
      {
        name: "Express",
        role: "Validate and pin GitHub SHAs",
        technology: "api",
      },
      { name: "Redis / BullMQ", role: "Delivery & retry", technology: "queue" },
      {
        name: "Analysis worker",
        role: "Index & trace reverse edges",
        technology: "worker",
      },
      {
        name: "PostgreSQL",
        role: "Graph, snapshots & report",
        technology: "data",
      },
    ],
    flow: [
      "Express resolves branch, tag, or commit references to immutable GitHub SHAs and persists the comparison before BullMQ delivery.",
      "The worker reads pinned Git objects. The TypeScript Compiler API indexes JavaScript and TypeScript in a bounded worker thread, or loads a compatible revision snapshot.",
      "Revision-scoped PostgreSQL graphs store typed consumer-to-dependency edges. Bounded reverse breadth-first search follows incoming edges to identify direct and transitive impact.",
      "The worker derives Express and Next.js route findings, ranks tests by evidence, and computes a deterministic risk score with coverage. It atomically publishes the graphs and report.",
    ],
    challenges: [
      {
        title: "Reproducibility",
        text: "Exact commit pins and a versioned analyzer keep results traceable. Code and evidence links point to the exact revisions used in the comparison.",
      },
      {
        title: "Static evidence",
        text: "The graph records runtime and type-only witnesses separately. Dynamic behavior can remain unresolved, so the report exposes evidence coverage and partial results.",
      },
      {
        title: "Durable execution",
        text: "A PostgreSQL attempt token gates report publication. Redis handles delivery and retry, while reconciliation recovers missing jobs without republishing a committed result.",
      },
    ],
    performance:
      "Reuse a checksummed revision index keyed by repository, commit SHA, analyzer version, and configuration hash. Fall back to full indexing when the snapshot is absent, incompatible, or incomplete. The worker still computes the exact diff and comparison-specific findings.",
    testing:
      "The suite checks dependency and route fixtures, import retargeting, runtime-only paths, risk and test evidence, owner-scoped history, and retry recovery. Service-backed cases cover the Express, PostgreSQL, Redis, and BullMQ path.",
    screenshot: {
      src: "/projects/impactlens-graph.webp",
      width: 1440,
      height: 1100,
      alt: "ImpactLens report showing dependency graph filters, direct dependents, and a shortest runtime path.",
      caption:
        "ImpactLens application screenshot · Dependency report from repository verification",
      source:
        "https://github.com/darsh73an/ImpactLens/blob/main/docs/evidence/day47/desktop-graph-light.png",
    },
  },
] as const satisfies readonly Project[];

export type PortfolioProject = (typeof projects)[number];
export type ProjectSlug = PortfolioProject["slug"];

export const scoreRoles = [
  {
    name: "SDE",
    weights: [
      ["Coding", 40],
      ["Project depth", 25],
      ["Testing, CI & Docker", 20],
      ["GitHub activity", 15],
    ],
  },
  {
    name: "Frontend",
    weights: [
      ["Frameworks", 25],
      ["Deployed projects", 25],
      ["Project depth", 20],
      ["GitHub activity", 15],
      ["Coding", 15],
    ],
  },
  {
    name: "Backend",
    weights: [
      ["API projects", 25],
      ["Project depth", 15],
      ["Database evidence", 15],
      ["Testing, CI & Docker", 15],
      ["GitHub activity", 15],
      ["Coding", 15],
    ],
  },
  {
    name: "Full Stack",
    weights: [
      ["Frameworks", 20],
      ["API projects", 20],
      ["Deployed projects", 15],
      ["Project depth", 15],
      ["Database evidence", 10],
      ["Testing, CI & Docker", 10],
      ["Coding", 10],
    ],
  },
] as const;
