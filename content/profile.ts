// All facts come from the user's three CVs in ../InterviewSpecs/CV/chung (NguyenTuanThanh_CV_FrontendLead.html,
// NguyenTuanThanh_Frontend_CV.html, NguyenTuanThanh_CV_Fullstack.html). Don't add claims that aren't in them.

export type TenantId = "fullstack" | "lead" | "frontend";

export type Job = {
  company: string;
  kind: string;
  period: string;
  role: string;
  team?: string;
  products?: string;
  groups: { title?: string; links?: string[]; period?: string; points: string[] }[];
  stack: string;
};

export type Tenant = {
  id: TenantId;
  path: string;
  label: string;
  title: string;
  headline: string;
  summary: string;
  contactTitle: string;
  cv: string;
  jobs: Job[];
  skills: [string, string][];
};

export const person = {
  name: "Thanh Nguyen",
  latinName: "Ethan Nguyen",
  avatar: "/me/avatar.jpg",
  city: "Ho Chi Minh City, Vietnam",
  shortCity: "Ho Chi Minh City",
  email: "thanhquing@gmail.com",
  github: "https://github.com/thanhquing",
  linkedin: "https://www.linkedin.com/in/thanh-nguyen-4a1a59224",
  education:
    "Bachelor of Engineering in Software Engineering, Posts and Telecommunications Institute of Technology (PTITHCM), 2018",
  english: "Fluent, spoken and written",
};

const earlyJob: Job = {
  company: "Continuous Improvement Consulting",
  kind: "Consulting",
  period: "2018",
  role: "Software Engineer",
  products: "VFCS (vfcs.vn)",
  groups: [
    {
      points: [
        "Built features end-to-end across React frontend and Java Spring backend: RESTful API endpoints, Redux state management, and reusable UI components from Figma specs.",
      ],
    },
  ],
  stack: "React, Redux, Java Spring",
};

const projects = {
  homemeta: {
    title: "HomeMeta",
    period: "Dec 2021 – Oct 2024",
    links: ["homemeta.io"],
    points: [
      "Frontend Lead for a US real estate SaaS platform with analytics dashboards. Turned requirements into technical specs and assigned frontend tasks across property analysis, mapping and campaign management. Built features with React, TypeScript, React Query and Zustand.",
    ],
  },
  crowdclip: {
    title: "CrowdClip",
    period: "Jun 2020 – Dec 2022",
    links: ["crowdclip.com"],
    points: [
      "Led frontend development for a SaaS video editing platform that lets users create and share clips featuring specific players. Built editing features with React, Redux and Konva.js.",
    ],
  },
  serif: {
    title: "Serif",
    period: "Dec 2020 – Dec 2021",
    points: ["Led React development for live streaming, video calls, chat and user matching with Agora and Socket.IO."],
  },
  toku: {
    title: "Toku",
    links: ["tokusystems.com"],
    points: [
      "Built a SaaS platform with CRM dashboards for the oil and gas industry using React and Angular.",
    ],
  },
  responsum: {
    title: "Responsum Health",
    links: ["responsumhealth.com"],
    points: [
      "Built the iOS and Android apps with React Native for a healthcare platform serving clinics.",
    ],
  },
};

const hdwebsoftBase = {
  company: "HDWEBSOFT",
  kind: "Software outsourcing",
  period: "2019 – 2024",
  role: "Frontend Developer, then Frontend Tech Lead",
  team: "Team of 12+",
  stack: "React, TypeScript, Next.js, Gatsby, Angular, React Native, Redux, Zustand, React Query, Konva.js, Socket.IO, Agora",
};

const lead: Tenant = {
  id: "lead",
  path: "/lead",
  label: "Frontend Lead",
  title: "Frontend Lead",
  headline: "I lead frontend teams and build real-time AI interfaces with React and Next.js.",
  contactTitle: "Looking for a frontend lead?",
  summary:
    "Frontend lead with 8+ years building SaaS products in React and Next.js, including 3+ years leading a frontend team of 12+ engineers. I combine hands-on architecture (real-time AI chat over SSE, CRM dashboards, multi-tenant platforms, embeddable SDKs) with growing engineers, setting standards and turning business goals into delivery plans. Lately I build the operating model for AI-assisted teams using Claude Code and Codex: machine-readable rules, living architecture docs and lint-enforced boundaries, so every engineer's AI agent ships code that follows the same conventions.",
  cv: "/cv/NguyenTuanThanh_FrontendLead.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Software Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Started the Pillarlab frontend codebase from scratch and set up the team's AI-assisted development model: a CLAUDE.md / AGENTS.md rule book shared by Claude Code and Codex, plus 16 living architecture docs the agents load on demand.",
            "Backed the written rules with tooling: Feature-Sliced Design import boundaries in ESLint, a cycle check in lint and 180+ Vitest suites. Teammates update the rules in the same merge request as their feature code.",
            "Designed and developed the AI chat client on AG-UI over SSE: streamed text, tool calls and generative UI cards, with a typewriter buffer that smooths the backend's bursty token stream.",
            "Implemented the multi-tenant frontend: one build serves every partner program, with branding, theme and locale resolved per entry at runtime.",
            "Delivered the Program Chat SDK, a lightweight iframe embed that partners such as Honda run on their own websites.",
            "Kept app.pillarlab.ai fast as conversations grow: lazy-loaded routes, a separate embed bundle, scroll-up history pagination and server-state caching in React Query.",
            "Owned frontend security: XSS and data-exfiltration hardening of model output, in-memory tokens, isolated embed storage.",
          ],
        },
        {
          title: "SaaS mortgage platform for Indonesia and Saudi Arabia",
          links: ["app.ringkas.co.id", "CRM dashboard (internal)"],
          points: [
            "Delivered mortgage features for Saudi Arabia with partners ROSHN and SNB, gradually splitting country-specific code out of the legacy shared base so each market ships independently.",
            "Built document, KYC and consent flows on AWS S3, and defined API contracts with the backend teams.",
            "Also shipped backend work on Node.js and GraphQL services (AWS Lambda, PostgreSQL) with unit tests.",
          ],
        },
      ],
      stack:
        "React, Next.js, TypeScript, Vite, Zustand, React Query, Tailwind CSS, SSE, GraphQL, Node.js, PostgreSQL, Python, AWS, Serverless, Sentry",
    },
    {
      ...hdwebsoftBase,
      groups: [
        {
          points: [
            "Led a frontend team of 12+ across six client products: task planning, onboarding, and mentoring junior and mid-level engineers through code reviews and pairing.",
            "Owned frontend architecture and technical direction, and introduced shared conventions across projects: code-review guidelines, reusable component patterns and state-management standards (Redux, later Zustand).",
            "Turned business requirements into estimates and delivery plans with BAs, backend leads and the company's US-based partner.",
            "Delivered server-rendered and statically generated pages with Next.js and Gatsby for eWebinar and Airmason, where SEO and first-load speed mattered.",
          ],
        },
        {
          ...projects.homemeta,
          points: [
            "Frontend Lead for a US real estate SaaS platform with analytics dashboards, team of 12. Wrote technical specs, estimated and assigned frontend tasks across property analysis, mapping and campaign management. React, TypeScript, React Query, Zustand.",
          ],
        },
        { ...projects.crowdclip, points: ["Led a team of 4 building a SaaS video editing platform that lets users create and share clips featuring specific players. React, Redux, Konva.js."] },
        { ...projects.serif, points: ["Led a team of 5 on live streaming, video calls, chat and user matching with Agora and Socket.IO."] },
        { ...projects.toku, points: ["Built a SaaS platform with CRM dashboards for the oil and gas industry using React and Angular."] },
        { ...projects.responsum, points: ["Built the iOS and Android apps with React Native for a healthcare platform serving clinics."] },
      ],
    },
    earlyJob,
  ],
  skills: [
    ["Leadership", "Leading 12+ engineers, mentoring, code-review standards, delivery planning"],
    ["AI engineering", "Claude Code, Codex; CLAUDE.md / AGENTS.md rule books, agent skills, AI code review, lint-enforced conventions"],
    ["Frontend", "React, Next.js, Remix, Vite, React Native, Angular, Chrome extensions"],
    ["State and data", "React Query, Zustand, Redux (Toolkit, Saga), Apollo Client, SSE streaming"],
    ["Architecture", "Feature-Sliced Design, multi-tenant theming, embeddable iframe SDKs, API contract design"],
    ["Performance", "Code splitting, lazy loading, virtualization, render optimization, bundle budgets"],
    ["Quality and security", "Vitest, Testing Library, Sentry, GTM, Mixpanel, XSS hardening, secure token handling"],
    ["UI", "Tailwind CSS, shadcn/ui, MUI, Ant Design, Styled Components"],
    ["Backend and cloud", "Node.js, NestJS, GraphQL, PostgreSQL, Redis, SQS, FastAPI, AWS, Serverless"],
    ["Languages", "TypeScript, JavaScript, Python, SQL"],
  ],
};

const frontend: Tenant = {
  id: "frontend",
  path: "/frontend",
  label: "Senior Frontend Engineer",
  title: "Senior Frontend Engineer",
  headline: "I build fast, real-time React interfaces, from embeddable SDKs to production AI chat.",
  contactTitle: "Need a senior frontend engineer?",
  summary:
    "Senior frontend engineer with 8+ years in React and TypeScript, shipping SaaS products end to end, from AI chat platforms and CRM dashboards to embeddable SDKs, plus web and React Native apps for international clients. Ships faster with AI-augmented development using Claude Code and Codex. I specialise in real-time streaming interfaces, rendering performance, reliability and frontend architecture. Former frontend team lead, now focused on hands-on engineering.",
  cv: "/cv/NguyenTuanThanh_Frontend.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Software Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Developed the AI chat client on AG-UI over SSE: streamed text, tool calls and generative UI cards, with a typewriter buffer that smooths the backend's bursty token stream.",
            "Built the multi-tenant frontend: one build serves every partner program, with branding, theme and locale resolved per entry at runtime.",
            "Kept app.pillarlab.ai fast as conversations grow: lazy-loaded routes, a separate embed bundle, scroll-up history pagination and server-state caching moved to React Query.",
            "Delivered the Program Chat SDK, a lightweight iframe embed that partners such as Honda run on their own websites.",
            "Owned frontend security: XSS and data-exfiltration hardening of model output, in-memory tokens, isolated embed storage.",
            "Established AI-augmented development workflow with Claude Code and Codex across the team: shared repository instructions, automated code review, and lint-enforced conventions.",
          ],
        },
        {
          title: "SaaS fintech platform for Indonesia and Saudi Arabia",
          links: ["app.ringkas.co.id", "CRM dashboard (internal)"],
          points: [
            "Delivered mortgage features for Saudi Arabia with partners ROSHN and SNB, gradually splitting country-specific code out of the legacy shared base so each market ships independently.",
            "Built document, KYC and consent flows on AWS S3, and defined API contracts with the backend teams.",
            "Also shipped backend work on Node.js and GraphQL services (AWS Lambda, PostgreSQL) with unit tests.",
          ],
        },
      ],
      stack:
        "React, Next.js, TypeScript, Vite, Zustand, React Query, Tailwind CSS, SSE, GraphQL, Node.js, PostgreSQL, Python, AWS, Serverless, Sentry",
    },
    {
      ...hdwebsoftBase,
      groups: [
        { points: ["Owned frontend architecture and code reviews for a team of 12+ engineers."] },
        projects.homemeta,
        projects.crowdclip,
        projects.serif,
        projects.toku,
        projects.responsum,
      ],
    },
    {
      company: "Continuous Improvement Consulting",
      kind: "Consulting",
      period: "2018",
      role: "Frontend Developer",
      products: "VFCS (vfcs.vn)",
      groups: [
        {
          points: [
            "Developed core UI features with React and Redux, delivering responsive, user-friendly interfaces.",
            "Integrated REST APIs with the backend team and turned Figma designs into clean, reusable components.",
            "Optimised component performance and maintained state-management logic for complex data flows.",
          ],
        },
      ],
      stack: "React, Redux, Java Spring",
    },
  ],
  skills: [
    ["Frontend", "React, Next.js, Remix, Vite, React Native, Angular, Chrome extensions"],
    ["State and data", "React Query, Zustand, Redux Toolkit, Redux Saga, Apollo Client, SSE streaming"],
    ["Performance", "Code splitting, lazy loading, list virtualization, render optimization, bundle-size budgets, caching"],
    ["UI", "Tailwind CSS, shadcn/ui, MUI, Ant Design, Styled Components"],
    ["AI workflow", "Claude Code, Codex — AI code review, shared repository instructions, lint-enforced conventions"],
    ["Quality and tooling", "Vitest, Testing Library, Sentry, GTM, Mixpanel, Feature-Sliced Design"],
    ["Backend and cloud", "Node.js, NestJS, GraphQL, PostgreSQL, Redis, SQS, FastAPI, AWS, Serverless"],
    ["Languages", "TypeScript, JavaScript, Python, SQL"],
  ],
};

const fullstack: Tenant = {
  id: "fullstack",
  path: "/",
  label: "Fullstack Engineer",
  title: "Senior Fullstack Engineer",
  headline: "I ship web products end to end, from database and API design to the UI people use.",
  contactTitle: "Need someone who ships end to end?",
  summary:
    "Senior fullstack engineer with 8+ years building SaaS products. At Ringkas, I build the Node.js APIs and React applications for the mortgage platform in Indonesia and Saudi Arabia, and the AI chat client for Pillarlab AI. Ships faster with AI-augmented development using Claude Code and Codex. Previously led a team of 12+ engineers at HDWEBSOFT.",
  cv: "/cv/NguyenTuanThanh_Fullstack.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Software Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "SaaS mortgage platform for Indonesia and Saudi Arabia",
          links: ["app.ringkas.co.id", "CRM dashboard (internal)"],
          points: [
            "Built GraphQL APIs in Node.js on AWS Lambda for mortgage applications. Implemented access controls and business rules, wrote PostgreSQL migrations, and covered backend changes with unit tests.",
            "Developed React and TypeScript features for the borrower application and the internal CRM dashboard used by mortgage operations teams, including document, KYC and consent flows on AWS S3.",
            "Delivered Saudi Arabia features with partners ROSHN and SNB, separating Saudi-specific workflows from code shared with Indonesia so each market releases independently. Defined API contracts with backend engineers.",
          ],
        },
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Developed the AI chat client for Pillarlab AI SaaS platform and RISA on AG-UI over server-sent events: streamed text, tool calls and generative UI cards. One multi-tenant build serves every partner program.",
            "Delivered the Program Chat SDK, a lightweight iframe embed that partners such as Honda run on their own websites.",
            "Owned client-side performance (lazy routes, history pagination, React Query) and XSS hardening of model output.",
            "Established AI-augmented development workflow with Claude Code and Codex across the team: shared repository instructions, automated code review, and lint-enforced conventions.",
          ],
        },
      ],
      stack:
        "React, Next.js, TypeScript, Node.js, GraphQL, PostgreSQL, Redis, AWS (Lambda, S3, SQS, EC2, CloudFront), Serverless Framework, Docker, Sentry",
    },
    {
      ...hdwebsoftBase,
      role: "Software Engineer, then Technical Lead",
      groups: [
        {
          points: [
            "Delivered 10+ client projects across React, Node.js and Python stacks for a team of 12+ engineers. Defined API contracts, reviewed pull requests, and drove technical decisions end-to-end.",
          ],
        },
        { ...projects.homemeta, points: ["Technical Lead for a US real estate SaaS platform. Turned requirements into technical specs, assigned tasks across property analysis, mapping and campaign modules. Built features with React, TypeScript and Zustand; designed REST API contracts and integrated backend services."] },
        { ...projects.crowdclip, points: ["Led development for a SaaS video editing platform. Built the editing UI with React, Redux and Konva.js; built Node.js services for video processing and upload workflows."] },
        { ...projects.serif, points: ["Implemented real-time features end-to-end: Socket.IO server for chat and matching, Agora SDK for live streaming and video calls."] },
        { ...projects.toku, points: ["Developed a SaaS platform with CRM dashboards for the oil and gas industry using React and Angular; integrated REST APIs."] },
        { ...projects.responsum, points: ["Shipped React Native apps (iOS / Android) with REST API integration for clinic workflows."] },
      ],
    },
    earlyJob,
  ],
  skills: [
    ["Main stack", "Node.js, React, Next.js, TypeScript, JavaScript"],
    ["Backend core", "REST and GraphQL API design, data modelling, SQL, auth and access control, caching, background jobs"],
    ["Frontend", "React, Next.js, Angular, React Native, Vite, React Query, Zustand, Redux, Tailwind CSS, shadcn/ui"],
    ["Node.js", "Express, Apollo Server (GraphQL), REST APIs, Serverless Framework on AWS Lambda"],
    ["AI products", "Streaming chat UIs (SSE, AG-UI), generative UI, embeddable chat SDK, LLM API integration"],
    ["Data", "PostgreSQL, Redis"],
    ["Cloud and DevOps", "AWS (Lambda, S3, SQS, EC2, CloudFront, RDS), Docker, Git, GitLab"],
    ["AI tooling", "Claude Code, Codex: AI code review, shared repository instructions, lint-enforced conventions"],
    ["Quality and security", "Jest, Vitest, Testing Library, Sentry, XSS hardening"],
    ["Also used", "NestJS, Python (FastAPI, LangGraph), Remix, MongoDB"],
  ],
};

export const tenants: Record<TenantId, Tenant> = { fullstack, lead, frontend };
/** Order of the role switch. Fullstack is the main page (/). */
export const tenantList: Tenant[] = [fullstack, lead, frontend];
