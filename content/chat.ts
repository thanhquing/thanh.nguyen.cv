// Scripted answers for the "Ask my portfolio" console. Every fact comes from the CVs (see profile.ts).
// An answer is a list of parts: streamed text, or a tool call that renders a generative UI card,
// the same shape as an AG-UI run (TEXT_MESSAGE_CONTENT / TOOL_CALL_START … END).

import type { TenantId } from "./profile";

export type UiCard =
  | { kind: "projects"; items: { title: string; body: string; tags: string[] }[] }
  | { kind: "timeline" }
  | { kind: "stack" }
  | { kind: "apps" }
  | { kind: "contact" }
  | { kind: "metrics"; items: { value: string; label: string }[] };

export type Part = { type: "text"; text: string } | { type: "tool"; name: string; card: UiCard };

export type Prompt = { id: string; label: string; keywords: string[]; answer: Part[] };

const pillarlabProjects: UiCard = {
  kind: "projects",
  items: [
    {
      title: "AI chat client",
      body: "AG-UI over SSE: streamed text, tool calls and generative UI cards, smoothed by a typewriter buffer.",
      tags: ["SSE", "AG-UI", "React"],
    },
    {
      title: "Program Chat SDK",
      body: "An iframe embed of about 22 KiB, so partners such as Honda run the assistant on their own sites.",
      tags: ["Embed", "iframe", "Security"],
    },
    {
      title: "Multi-tenant frontend",
      body: "One build serves every partner program, with branding, theme and locale resolved at runtime.",
      tags: ["Theming", "i18n", "Runtime config"],
    },
    {
      title: "AI-assisted team model",
      body: "A CLAUDE.md / AGENTS.md rule book, 16 living architecture docs and lint-enforced boundaries.",
      tags: ["Claude Code", "Codex", "Cursor"],
    },
  ],
};

const common = (tenant: TenantId): Prompt[] => [
  {
    id: "work",
    label: "Where have you worked?",
    keywords: ["work", "experience", "company", "career", "job", "worked", "ringkas", "hdwebsoft"],
    answer: [
      {
        type: "text",
        text: {
          lead: "8+ years, all on React products. Five of them leading a frontend team of 12+ at HDWEBSOFT, and since October 2024 at Ringkas, a fintech and AI company:",
          frontend:
            "8+ years with React and TypeScript: web and React Native apps for international clients at HDWEBSOFT, then AI and fintech products at Ringkas since October 2024:",
          fullstack: "8+ years shipping web products, from an outsourcing company where I led a 12+ engineer team to fintech and AI at Ringkas:",
        }[tenant],
      },
      { type: "tool", name: "show_timeline", card: { kind: "timeline" } },
    ],
  },
  {
    id: "stack",
    label: "What's your stack?",
    keywords: ["stack", "tech", "skill", "language", "framework", "react", "next", "tools"],
    answer: [
      {
        type: "text",
        text: {
          lead: "React, Next.js and TypeScript every day, with React Query and Zustand for state. Around that: architecture, performance and the AI tooling my team works with.",
          frontend:
            "React, Next.js and TypeScript, with React Query and Zustand for state and Tailwind for UI. Plus React Native for mobile, and enough Node.js to ship the API side when needed.",
          fullstack: "React and TypeScript on the front, Node.js and Python on the back, PostgreSQL and AWS underneath.",
        }[tenant],
      },
      { type: "tool", name: "show_stack", card: { kind: "stack" } },
    ],
  },
  {
    id: "apps",
    label: "Show me your apps",
    keywords: ["app", "apps", "tool", "side", "project", "jobradar", "dualmouse", "store", "mac"],
    answer: [
      {
        type: "text",
        text: "Outside work I build small Mac apps that I use myself. Two of them are in my App Store:",
      },
      { type: "tool", name: "show_apps", card: { kind: "apps" } },
    ],
  },
  {
    id: "contact",
    label: "How can I reach you?",
    keywords: ["contact", "email", "reach", "hire", "cv", "resume", "linkedin", "phone", "talk"],
    answer: [
      { type: "text", text: "Email is fastest. My CV and LinkedIn are here too:" },
      { type: "tool", name: "show_contact", card: { kind: "contact" } },
    ],
  },
];

export const prompts: Record<TenantId, Prompt[]> = {
  lead: [
    {
      id: "pillarlab",
      label: "What did you build at Pillarlab?",
      keywords: ["pillarlab", "build", "built", "ai", "chat", "sdk", "recent", "now"],
      answer: [
        {
          type: "text",
          text: "I started the Pillarlab frontend from scratch in March 2026. The pieces I'm proudest of:",
        },
        { type: "tool", name: "show_projects", card: pillarlabProjects },
        {
          type: "text",
          text: "I also own frontend security there: model output is hardened against XSS and data exfiltration, tokens stay in memory, and the embed keeps its storage isolated.",
        },
      ],
    },
    {
      id: "lead",
      label: "How do you lead a team?",
      keywords: ["lead", "team", "manage", "mentor", "leadership", "process", "review"],
      answer: [
        {
          type: "text",
          text: "At HDWEBSOFT I led 12+ frontend engineers across six client products: planning, onboarding, code reviews and pairing, and one set of conventions for every project. Now I write the rules down where AI agents can read them too, and back them with lint, so every engineer's agent ships code the same way.",
        },
        {
          type: "tool",
          name: "show_metrics",
          card: {
            kind: "metrics",
            items: [
              { value: "12+", label: "engineers led" },
              { value: "6", label: "client products" },
              { value: "16", label: "living architecture docs" },
              { value: "180+", label: "Vitest suites" },
            ],
          },
        },
      ],
    },
    ...common("lead"),
  ],
  frontend: [
    {
      id: "pillarlab",
      label: "What did you build at Pillarlab?",
      keywords: ["pillarlab", "build", "built", "ai", "chat", "sdk", "recent", "now"],
      answer: [
        {
          type: "text",
          text: "The frontend of Pillarlab, Ringkas's AI unit, since March 2026. The pieces I'm proudest of:",
        },
        { type: "tool", name: "show_projects", card: pillarlabProjects },
        {
          type: "text",
          text: "I also own frontend security: model output is hardened against XSS and data exfiltration, tokens stay in memory, and the embed keeps its storage isolated.",
        },
      ],
    },
    {
      id: "performance",
      label: "How do you keep apps fast?",
      keywords: ["fast", "performance", "speed", "slow", "bundle", "optimi", "render", "lazy", "virtual"],
      answer: [
        {
          type: "text",
          text: "By measuring first, then cutting what the user doesn't need yet. On app.pillarlab.ai that meant lazy-loaded routes, a separate bundle for the embed, history that pages in as you scroll up, and server state cached in React Query, so long conversations stay quick. Beyond that: list virtualization, render optimization and bundle-size budgets.",
        },
        {
          type: "tool",
          name: "show_metrics",
          card: {
            kind: "metrics",
            items: [
              { value: "~22 KiB", label: "chat SDK embed" },
              { value: "8+", label: "years with React and TypeScript" },
              { value: "2", label: "markets shipping independently" },
              { value: "iOS + Android", label: "React Native apps for clients" },
            ],
          },
        },
      ],
    },
    ...common("frontend"),
  ],
  fullstack: [
    {
      id: "pillarlab",
      label: "What are you building now?",
      keywords: ["pillarlab", "build", "built", "ai", "chat", "sdk", "recent", "now"],
      answer: [
        {
          type: "text",
          text: "Real-time streaming web clients over SSE for our AI chat products, plus work on the Python services behind them. Also a multi-tenant web platform and an embeddable chat SDK of about 22 KB that partner companies run on their own sites.",
        },
        { type: "tool", name: "show_projects", card: pillarlabProjects },
      ],
    },
    {
      id: "backend",
      label: "What backend work have you done?",
      keywords: ["backend", "api", "node", "python", "database", "sql", "aws", "serverless", "graphql"],
      answer: [
        {
          type: "text",
          text: "On the mortgage platform for Indonesia and Saudi Arabia I build and maintain Node.js and GraphQL APIs on AWS serverless with PostgreSQL: business logic, access control, migrations and unit tests. I also integrated AWS services for document storage and processing, and contribute to Python services with FastAPI.",
        },
        {
          type: "tool",
          name: "show_metrics",
          card: {
            kind: "metrics",
            items: [
              { value: "2", label: "markets: Indonesia and Saudi Arabia" },
              { value: "8+", label: "years shipping web products" },
              { value: "12+", label: "engineers led before" },
              { value: "20+", label: "people in my current team" },
            ],
          },
        },
      ],
    },
    ...common("fullstack"),
  ],
};

export const fallback: Part[] = [
  {
    type: "text",
    text: "This console replays prepared answers, so it can't answer that one yet. Try one of the questions below, or email me and I'll reply myself.",
  },
];

export function matchPrompt(list: Prompt[], input: string): Prompt | undefined {
  const words = input.toLowerCase();
  let best: { p: Prompt; score: number } | undefined;
  for (const p of list) {
    const score = p.keywords.filter((k) => words.includes(k)).length;
    if (score > 0 && (!best || score > best.score)) best = { p, score };
  }
  return best?.p;
}
