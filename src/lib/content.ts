/**
 * Single source of truth for all portfolio content.
 * Rendered by the site AND serialized into the agent's grounding context,
 * so the pages and the AI never drift apart.
 */

export type ProjectSlug = "argus" | "nebula-ai" | "atlas-ai" | "testmatrix-ai";

export type SkillItem = {
  name: string;
  in?: readonly ProjectSlug[];
  note?: string;
};

export type SkillGroup = {
  group: string;
  items: readonly SkillItem[];
};

const skills: readonly SkillGroup[] = [
  {
    group: "Generative AI",
    items: [
      { name: "LLMs", in: ["argus", "nebula-ai", "atlas-ai", "testmatrix-ai"] },
      { name: "Retrieval-Augmented Generation (RAG)", in: ["nebula-ai"] },
      { name: "AI Agents", in: ["nebula-ai"] },
      { name: "Multi-Agent Systems", in: ["nebula-ai"] },
      { name: "LangGraph", in: ["nebula-ai"] },
      { name: "LangChain", in: ["nebula-ai"] },
      { name: "Model Context Protocol (MCP)" },
      { name: "Prompt Engineering", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "Tool Calling", in: ["nebula-ai"] },
      { name: "Structured Outputs", in: ["testmatrix-ai"] },
      { name: "Multimodal AI", in: ["nebula-ai"] },
      { name: "Speech-to-Text", in: ["nebula-ai"] },
      { name: "Text-to-Speech", in: ["nebula-ai"] },
    ],
  },
  {
    group: "Retrieval",
    items: [
      { name: "Vector Databases (Qdrant)", in: ["nebula-ai"] },
      { name: "Semantic Search", in: ["nebula-ai"] },
      { name: "Hybrid Search", in: ["nebula-ai"] },
      { name: "BM25", in: ["nebula-ai"] },
      { name: "BGE-M3 Embeddings", in: ["nebula-ai"] },
      { name: "Reciprocal Rank Fusion", in: ["nebula-ai"] },
      { name: "Reranking", in: ["nebula-ai"] },
      { name: "Chunking", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "Document Parsing", in: ["atlas-ai", "nebula-ai"] },
      { name: "OCR", in: ["nebula-ai"] },
    ],
  },
  {
    group: "Evaluation",
    items: [
      { name: "LLM Evaluation", in: ["testmatrix-ai"] },
      { name: "Hallucination Detection", in: ["testmatrix-ai"] },
      { name: "Guardrails", in: ["testmatrix-ai"] },
      { name: "Human-in-the-Loop Review", in: ["testmatrix-ai"] },
    ],
  },
  {
    group: "Languages & Backend",
    items: [
      { name: "Python", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "C", in: ["argus"] },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "FastAPI", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "REST APIs", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "Async Programming", in: ["nebula-ai"] },
      { name: "Pydantic", in: ["nebula-ai", "testmatrix-ai"] },
      { name: "SQLAlchemy", in: ["nebula-ai"] },
      { name: "WebSockets", in: ["nebula-ai"] },
      { name: "PostgreSQL", in: ["nebula-ai"] },
      { name: "Redis" },
      { name: "Firebase" },
      { name: "React", in: ["nebula-ai", "testmatrix-ai"] },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Docker", in: ["nebula-ai"] },
      { name: "CI/CD" },
      { name: "pytest", in: ["nebula-ai"] },
      { name: "Ollama", in: ["nebula-ai"] },
      { name: "Amazon Bedrock", in: ["testmatrix-ai"] },
      { name: "AWS", in: ["testmatrix-ai"] },
      { name: "Linux", in: ["nebula-ai"] },
      { name: "Nginx", in: ["nebula-ai"] },
      { name: "Git" },
      { name: "Claude Code", note: "used to build this portfolio" },
    ],
  },
];

export const profile = {
  name: "Kaustubh Watane",
  role: "AI Engineer",
  company: "GE HealthCare",
  location: "Bengaluru, India",
  email: "watanekaustubh@gmail.com",
  phone: "+91 9421027834",
  linkedin: "https://www.linkedin.com/in/kaustubh-watane-6135b41a3",
  github: "https://github.com/kaustubh812",
  resumeFile: "/resume.pdf",
  headline: "I build AI that ships — and stays shipped.",
  subline:
    "Building and owning production, on-premise GenAI systems at GE HealthCare — RAG, LangGraph and local-LLM tools for specs, verification and code understanding.",
  summary:
    "AI Engineer at GE HealthCare building and owning three production, on-premise GenAI systems on a regulated medical-device network. Delivers RAG, LangGraph and local-LLM tools that engineering teams rely on for specs, verification and code understanding. Full-stack ownership across architecture, backend, frontend, and deployment.",
  philosophy:
    "Across GE HealthCare's regulated medical-device network, the core architecture pairs on-premise local-LLM and vector infrastructure (Ollama, Qdrant, BGE-M3, LangGraph) with layered deterministic checks, document-grounded retrieval, and approved-service integration (Amazon Bedrock on TestMatrix AI) — running cheap rule checks before LLM calls and backing every workflow with validation, RBAC, audit logs, and human-in-the-loop review.",
  seeking:
    "Open to IC roles on strong AI/GenAI teams — owning a retrieval system, generation pipeline or agent platform end-to-end (architecture, eval harness, roadmap). Bengaluru, or remote/hybrid within India. The work he wants is the unglamorous half of applied AI: retrieval failure modes, structured-output reliability, layered hallucination defense, eval-first iteration.",
  about: [
    "I'm an AI Engineer at GE HealthCare building and owning production, on-premise GenAI systems on a regulated medical-device network — covering local-LLM code intelligence, hybrid-search RAG workspaces, document automation, and medical-device verification tooling.",
    "My work centres on retrieval done right — hybrid search with BM25 and BGE-M3 in Qdrant, reciprocal rank fusion, reranking, and source-grounded answers — alongside LangGraph and LangChain orchestration, voice workflows, hallucination detection, guardrails, and human-in-the-loop review.",
    "Before focusing on Generative AI, I completed a B.Tech in Electronics and Telecommunication (Government College of Engineering, Karad) and a PG Diploma in Embedded Systems Design at C-DAC ACTS, Pune — which gives me fluency all the way down the stack, from GPU inference and backend APIs to C/C++ codebases and medical-device systems.",
  ],
  stats: [
    { value: "3", label: "production, on-premise GenAI systems at GE HealthCare" },
    { value: "50%+", label: "engineering-team adoption of Nebula AI" },
    { value: "30%+", label: "measured efficiency gain on Nebula AI" },
    { value: "<1s", label: "voice-agent response latency" },
  ],
  experience: [
    {
      role: "AI Engineer (Trainee)",
      company: "GE HealthCare",
      location: "Bengaluru, India",
      period: "Aug. 2025 — Present",
      summary:
        "Building and owning GenAI systems on a regulated medical-device network: Argus (AI code intelligence for C/C++), Nebula AI (enterprise RAG and voice workspace), Atlas (document automation and section-by-section migration), and TestMatrix AI (IEC 62304 / FDA 21 CFR Part 820 test case generation).",
    },
  ],
  education: [
    {
      degree: "PG Diploma in Embedded Systems Design",
      school: "C-DAC ACTS, Pune",
      period: "Aug. 2024 — Mar. 2025",
      note: "Grade A",
    },
    {
      degree: "B.Tech, Electronics and Telecommunication",
      school: "Government College of Engineering, Karad",
      period: "Jun. 2019 — Jun. 2023",
      note: "CGPA: 7.83/10",
    },
  ],
  certifications: [
    {
      name: "Building AI Products: Architecture and Orchestration Professional Certificate",
      focus: "AI system architecture · agent orchestration · LLM application design",
    },
    {
      name: "Microsoft Azure AI Essentials Professional Certificate",
      focus: "Azure AI services · cloud AI/ML deployment · responsible AI",
    },
  ],
  skills,
} as const;

export type DiagramLane = {
  title: string;
  nodes: { label: string; sub?: string }[];
};

export type Project = {
  slug: ProjectSlug;
  index: string;
  org: "GE HealthCare" | "Personal";
  confidential: boolean;
  title: string;
  tagline: string;
  description: string;
  period: string;
  role: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  problem: string;
  approach: string[];
  diagram: { title: string; lanes: DiagramLane[] };
  decisions: { title: string; body: string }[];
  outcomes: string[];
  links?: { label: string; href: string }[];
  /** Extra technical depth for the agent's grounding context — not rendered on pages. */
  agentNotes?: string[];
};

export const projects: Project[] = [
  {
    slug: "argus",
    index: "01",
    org: "GE HealthCare",
    confidential: true,
    title: "Argus",
    tagline: "AI code intelligence for C/C++ codebases on local LLMs",
    description:
      "Desktop AI code-intelligence app for regulated C/C++ engineering teams — combining natural-language querying on local LLMs, architecture visualization, static analysis, and source diff comparison in one tool.",
    period: "Aug. 2025 — present",
    role: "AI Engineer — GE HealthCare",
    stack: ["C/C++", "Local LLMs", "Static Analysis", "Codebase Visualization"],
    metrics: [
      { value: "C / C++", label: "natural-language codebase querying" },
      { value: "Local LLMs", label: "on-premise desktop inference" },
      { value: "All-in-one", label: "query, architecture, static analysis & diff" },
    ],
    problem:
      "Understanding large C/C++ codebases on a regulated medical-device network normally requires switching across separate search, architecture diagramming, static analysis, and diff-review tools — while external cloud coding assistants cannot touch proprietary source.",
    approach: [
      "Enabled engineers to query C/C++ codebases in natural language through a desktop application powered by local LLMs.",
      "Made overall system structure visible with codebase visualization and architecture views.",
      "Brought static analysis directly into the same application, removing the need to switch between separate tools.",
      "Streamlined review of changes between source versions with built-in diff comparison.",
    ],
    diagram: {
      title: "Unified C/C++ code-intelligence desktop workflow on local LLMs",
      lanes: [
        {
          title: "Codebase",
          nodes: [
            { label: "C/C++ source", sub: "multiple versions" },
            { label: "Static analysis", sub: "integrated checks" },
          ],
        },
        {
          title: "Inspect",
          nodes: [
            { label: "Architecture views", sub: "system structure visualization" },
            { label: "Diff comparison", sub: "source version changes" },
          ],
        },
        {
          title: "Reason",
          nodes: [{ label: "Local LLMs", sub: "on-premise inference" }],
        },
        {
          title: "Deliver",
          nodes: [
            { label: "Desktop app", sub: "natural-language Q&A + analysis" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: "Local LLMs inside a desktop application",
        body: "Running inference on local LLMs keeps proprietary C/C++ medical-device code on-premise while giving engineers fast natural-language codebase exploration.",
      },
      {
        title: "One workspace instead of separate tools",
        body: "Bringing static analysis, codebase visualization, architecture views, and diff comparison into the same app as natural-language querying eliminates context switching during code investigation and review.",
      },
    ],
    outcomes: [
      "Enabled engineers to query C/C++ codebases in natural language on local LLMs.",
      "Unified architecture visualization, static analysis, and source diff comparison inside one desktop app.",
    ],
    agentNotes: [
      "Argus is an AI Code Intelligence desktop application at GE HealthCare focused on C/C++ codebases and local LLMs.",
      "Core capabilities: natural-language querying of C/C++ codebases on local LLMs, codebase visualization and architecture views, integrated static analysis in the same app (removing tool switching), and diff comparison across source versions.",
    ],
  },
  {
    slug: "nebula-ai",
    index: "02",
    org: "GE HealthCare",
    confidential: true,
    title: "Nebula AI",
    tagline: "A secure, on-premise enterprise AI workspace",
    description:
      "On-premise RAG assistant grown into a full enterprise AI workspace — hybrid search (BM25 + BGE-M3 in Qdrant) with rank fusion and reranking, voice-driven LangGraph/LangChain workflows, RBAC, and audit logs. Adopted by 50%+ of the engineering team.",
    period: "Aug. 2025 — present",
    role: "Sole engineer — architecture, backend, frontend, deployment",
    stack: [
      "RAG",
      "LangGraph",
      "LangChain",
      "Qdrant",
      "FastAPI",
      "React",
      "Ollama",
      "PostgreSQL",
    ],
    metrics: [
      { value: "50%+", label: "engineering-team adoption" },
      { value: "30%+", label: "measured efficiency gain" },
      { value: "<1s", label: "voice-agent response latency" },
      { value: "100%", label: "on-premise — zero cloud calls" },
    ],
    problem:
      "GE HealthCare engineers needed a single assistant to query internal specs, procedures, and standards on a regulated medical-device network where no data may leave the premises. Answers had to handle exact part numbers accurately and trace cleanly back to source links, with enterprise access controls and traceability.",
    approach: [
      "Gave teams a single on-premise RAG assistant answering from internal specifications, with direct source links on claims.",
      "Improved part-number and technical identifier retrieval using hybrid search (BM25 + BGE-M3 embeddings in Qdrant), reciprocal rank fusion, and cross-encoder reranking.",
      "Enabled voice-driven task and event creation by orchestrating LangGraph and LangChain workflows with sub-second streaming voice latency.",
      "Secured enterprise usage with role-based access controls (RBAC) and audit logs for full activity traceability.",
    ],
    diagram: {
      title: "Retrieval & agentic workflow — grounded answers with RBAC and audit logs",
      lanes: [
        {
          title: "Ingest",
          nodes: [
            { label: "Internal specs", sub: "procedures · standards" },
            { label: "Parse + chunk", sub: "structure-aware splitting" },
          ],
        },
        {
          title: "Index",
          nodes: [
            { label: "BGE-M3 in Qdrant", sub: "dense vector recall" },
            { label: "BM25 index", sub: "exact part-number recall" },
          ],
        },
        {
          title: "Retrieve & Orchestrate",
          nodes: [
            { label: "Rank fusion + reranking", sub: "RRF + cross-encoder" },
            { label: "LangGraph & LangChain", sub: "voice tasks & event workflows" },
          ],
        },
        {
          title: "Serve & Govern",
          nodes: [
            { label: "On-prem LLM (Ollama)", sub: "source-linked answers" },
            { label: "RBAC + audit logs", sub: "full activity traceability" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: "Hybrid search (BM25 + BGE-M3) with rank fusion and reranking",
        body: "Engineering specs are dense with part numbers, standard IDs, and acronyms that pure dense embeddings blur together. Pairing BM25 sparse matching with BGE-M3 dense vectors in Qdrant, fusing via reciprocal rank fusion, and scoring with a reranker improved part-number retrieval and earned team trust.",
      },
      {
        title: "Everything on-premise",
        body: "Inference runs on local GPUs via Ollama, embeddings run in-house, and the stack deploys with Docker behind Nginx on the corporate LAN — keeping internal specifications strictly on-premise.",
      },
      {
        title: "Voice workflows plus RBAC & audit logging",
        body: "Orchestrating LangGraph and LangChain workflows enabled voice-driven task and event creation under a second of latency, while role-based access controls and audit logs satisfied regulated-team governance requirements.",
      },
    ],
    outcomes: [
      "Adopted by over 50% of the engineering team, with a measured 30%+ efficiency improvement.",
      "Delivered a single on-premise RAG assistant with source links, improved part-number retrieval, voice-driven task/event workflows, RBAC, and full audit traceability.",
      "Owned end-to-end across architecture, FastAPI backend, React frontend, and Docker/Nginx deployment.",
    ],
    agentNotes: [
      "Multimodal inputs: text, voice and vision. Voice transcription runs on faster-whisper locally; images are understood via llama3.2-vision plus EasyOCR; documents are parsed structure-aware with Docling.",
      "Retrieval detail: BM25 sparse and BGE-M3 dense results in Qdrant are fused with reciprocal rank fusion (RRF), then re-scored by a bge-reranker-v2-m3 cross-encoder with separately calibrated accept thresholds for prose versus tables — directly improving part-number retrieval from internal specs.",
      "Voice & orchestration: real-time streaming STT -> agent -> TTS over WebSockets with sub-second response latency; orchestrates LangGraph and LangChain workflows for voice-driven task and event creation.",
      "Security & production hardening: role-based access controls (RBAC), audit logs for full activity traceability, local inference via Ollama (qwen2.5 family), around 100 unit tests plus red-team scripts, Nginx with TLS, a streaming loop detector, a phantom-citation stripper, and cancel-safe thread persistence.",
    ],
  },
  {
    slug: "atlas-ai",
    index: "03",
    org: "GE HealthCare",
    confidential: true,
    title: "Atlas",
    tagline: "AI-assisted document automation and section-by-section migration",
    description:
      "Automated section-by-section content migration between engineering documents — grounded in structured source parsing, accurate source-to-target section mapping, and post-transfer validation.",
    period: "Aug. 2025 — present",
    role: "AI Engineer — GE HealthCare",
    stack: ["Generative AI", "Document Processing", "Document Parsing", "Validation"],
    metrics: [
      { value: "Section-level", label: "source-to-target mapping" },
      { value: "Parse-grounded", label: "structured source ingestion" },
      { value: "Post-transfer", label: "automated validation step" },
    ],
    problem:
      "Moving content across engineering documents manually is repetitive and error-prone — sections can land in the wrong place, lose structure, or drop critical content during transfer.",
    approach: [
      "Automated section-by-section content migration between documents with an AI-assisted tool.",
      "Grounded each migration in document parsing of the source files rather than treating documents as unstructured text.",
      "Matched every source section to its corresponding target section so content lands in the right place.",
      "Safeguarded output with a validation step that verifies content after mapping and transfer.",
    ],
    diagram: {
      title: "Parse-grounded section-by-section migration with validation",
      lanes: [
        {
          title: "Parse",
          nodes: [
            { label: "Source documents", sub: "input files" },
            { label: "Document parsing", sub: "ground each migration" },
          ],
        },
        {
          title: "Match",
          nodes: [
            { label: "Section matching", sub: "align every source to target" },
          ],
        },
        {
          title: "Migrate",
          nodes: [
            { label: "AI-assisted transfer", sub: "section-by-section migration" },
          ],
        },
        {
          title: "Validate",
          nodes: [
            { label: "Validation step", sub: "verify content post-transfer" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: "Ground migrations in document parsing",
        body: "Parsing source files into explicit sections before running AI-assisted migration preserves document hierarchy and anchors every transfer in the real source structure.",
      },
      {
        title: "Explicit source-to-target matching plus post-transfer validation",
        body: "Mapping every source section to its target prevents misplaced content, and running a dedicated validation pass after mapping and transfer catches discrepancies before output is accepted.",
      },
    ],
    outcomes: [
      "Automated section-by-section content migration between engineering documents.",
      "Grounded transfers in source parsing with explicit section mapping and post-transfer content validation.",
    ],
    agentNotes: [
      "Atlas (Document Automation) at GE HealthCare automates section-by-section content migration between documents using an AI-assisted tool.",
      "Workflow: grounds each migration in document parsing of the source files, matches every source section to its target so content lands in the right place, and safeguards output with a validation step that verifies content after mapping and transfer.",
    ],
  },
  {
    slug: "testmatrix-ai",
    index: "04",
    org: "GE HealthCare",
    confidential: true,
    title: "TestMatrix AI",
    tagline: "Full-stack compliance-grade V&V test generation for medical devices",
    description:
      "Full-stack (React, FastAPI, database) medical-device verification tool generating cases compliant with IEC 62304 and FDA 21 CFR Part 820 — reducing hallucination risk with rule checks, a second LLM pass, and Amazon Bedrock integration before human review.",
    period: "Aug. 2025 — present",
    role: "Full-stack owner — React, FastAPI, database, LLM validation pipeline",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Amazon Bedrock",
      "IEC 62304",
      "FDA 21 CFR Part 820",
    ],
    metrics: [
      { value: "IEC 62304", label: "and FDA 21 CFR Part 820 compliant" },
      { value: "Full stack", label: "React, FastAPI & database" },
      { value: "Two-pass", label: "rule checks + second LLM pass" },
    ],
    problem:
      "Verification & validation for medical devices requires exhaustive, precisely formatted test cases compliant with IEC 62304 and FDA 21 CFR Part 820. Naive LLM generation produces plausible-looking output with hallucinations or formatting gaps that force reviewers to fix rather than approve.",
    approach: [
      "Owned the full stack — React frontend, FastAPI backend, and database — of the medical-device verification tool.",
      "Produced verification test cases compliant with IEC 62304 and FDA 21 CFR Part 820.",
      "Reduced hallucination risk with deterministic rule checks and a second LLM verification pass before human review.",
      "Integrating Amazon Bedrock, the approved LLM service, into the generation pipeline.",
    ],
    diagram: {
      title: "Full-stack verification pipeline — rule checks & second LLM pass before human review",
      lanes: [
        {
          title: "App & Input",
          nodes: [
            { label: "React + FastAPI + DB", sub: "full-stack verification app" },
            { label: "Device requirements", sub: "chunked & context-budgeted" },
          ],
        },
        {
          title: "Generate",
          nodes: [
            { label: "Generation pipeline", sub: "integrating Amazon Bedrock" },
            { label: "Compliance contract", sub: "IEC 62304 / 21 CFR Part 820" },
          ],
        },
        {
          title: "Verify",
          nodes: [
            { label: "Deterministic rule checks", sub: "lexical, regex & guardrails" },
            { label: "Second LLM pass", sub: "verification before review" },
          ],
        },
        {
          title: "Review",
          nodes: [
            { label: "Human review queue", sub: "audit-ready test cases" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: "Rule checks plus a second LLM pass before human review",
        body: "Deterministic rule checks (lexical overlap, structural schema, guardrails) catch objective failures cheaply, and a second LLM pass reviews the generated cases before they ever reach a human reviewer.",
      },
      {
        title: "Integrating Amazon Bedrock as the approved LLM service",
        body: "Wiring the generation pipeline into Amazon Bedrock aligns the verification tool with the organization's approved LLM service while preserving the full React, FastAPI, and database validation architecture.",
      },
    ],
    outcomes: [
      "Delivered full-stack ownership across React, FastAPI, and database for medical-device V&V test generation.",
      "Produced test cases compliant with IEC 62304 and FDA 21 CFR Part 820, gated by rule checks and a second LLM pass prior to human review.",
    ],
    agentNotes: [
      "Full-stack ownership across React frontend, FastAPI backend, and database; integrating Amazon Bedrock, the approved LLM service, into the generation pipeline.",
      "Layered defense pipeline: a deterministic lexical hallucination filter (identifier tokens in generated steps must appear in retrieved context; suppression list keeps domain verbs like verify/measure from false-positiving; 0.88 overlap threshold) -> a second LLM verification pass / two-call judge (advisory) -> a regex/structural quality gate that hard-fails on missing fields, coverage gaps or duplicate IDs -> five guardrails (PII, injection, toxicity, secrets, language) with medical-domain false-positive suppression so terms like 'syringe' or 'patient ID' don't block legitimate test cases -> a seven-metric weighted evaluation where faithfulness carries the highest weight (0.25) -> a human review queue.",
      "Strict structured JSON output via Pydantic schemas (with centralized <think>-block stripping and three-layer JSON extraction: strip think-blocks, strip markdown fences, extract the outermost balanced object).",
      "Chunking is sentence-aware and token-budgeted (~220 tokens with 50-token overlap, word-level fallback for oversize sentences); context packs are budgeted to 8k tokens with tiktoken.",
      "When a reviewer requests regeneration, the entire pipeline re-runs in a single database transaction replacing prior verification/quality/eval/guardrail rows so the audit trail always reflects the current asset.",
    ],
  },
];

/** Serialize everything the agent is allowed to know into one grounding document. */
export function buildAgentContext(): string {
  const p = profile;
  const lines: string[] = [
    `# ${p.name} — ${p.role} at ${p.company}`,
    ``,
    `Location: ${p.location} · Phone: ${p.phone} · Email: ${p.email} · LinkedIn: ${p.linkedin} · GitHub: ${p.github}`,
    ``,
    `## Summary`,
    p.summary,
    ``,
    `## About`,
    ...p.about,
    ``,
    `## Experience`,
    ...p.experience.map(
      (e) => `- ${e.role}, ${e.company}, ${e.location} (${e.period}): ${e.summary}`
    ),
    ``,
    `## Key numbers`,
    ...p.stats.map((s) => `- ${s.value} — ${s.label}`),
    ``,
    `## Projects`,
  ];
  for (const pr of projects) {
    lines.push(
      ``,
      `### ${pr.title} (${pr.org}, ${pr.period}) — ${pr.tagline}`,
      `Role: ${pr.role}`,
      `Stack: ${pr.stack.join(", ")}`,
      `Problem: ${pr.problem}`,
      `Approach: ${pr.approach.join(" ")}`,
      `Key decisions: ${pr.decisions.map((d) => `${d.title} — ${d.body}`).join(" | ")}`,
      `Outcomes: ${pr.outcomes.join(" ")}`,
      `Metrics: ${pr.metrics.map((m) => `${m.value} ${m.label}`).join("; ")}`
    );
    if (pr.agentNotes?.length) {
      lines.push(`Technical depth: ${pr.agentNotes.join(" ")}`);
    }
    if (pr.links?.length) {
      lines.push(
        `Links: ${pr.links.map((l) => `${l.label}: ${l.href}`).join(", ")}`
      );
    }
  }
  lines.push(
    ``,
    `## Engineering philosophy`,
    p.philosophy,
    ``,
    `## What he's looking for`,
    p.seeking
  );
  lines.push(
    ``,
    `## Skills`,
    ...p.skills.map(
      (s) => `- ${s.group}: ${s.items.map((i) => i.name).join(", ")}`
    ),
    ``,
    `## Education`,
    ...p.education.map((e) => `- ${e.degree}, ${e.school} (${e.period}) — ${e.note}`),
    ``,
    `## Professional certifications`,
    ...p.certifications.map((c) => `- ${c.name} — ${c.focus}`)
  );
  return lines.join("\n");
}
