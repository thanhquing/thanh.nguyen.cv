// All facts come from the user's three CVs in ../InterviewSpecs (NguyenTuanThanh_CV_FrontendLead.html,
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
  name: "Nguyễn Tuấn Thanh",
  latinName: "Nguyen Tuan Thanh",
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
  role: "Frontend Developer",
  products: "VFCS (vfcs.vn)",
  groups: [
    {
      points: [
        "Built core UI features with React and Redux, integrating REST APIs from the Java Spring backend team.",
        "Turned Figma designs into clean, reusable components.",
      ],
    },
  ],
  stack: "React, Redux, Java Spring",
};

const lead: Tenant = {
  id: "lead",
  path: "/lead",
  label: "Frontend Lead",
  title: "Frontend Lead",
  headline: "I lead frontend teams and build real-time AI interfaces with React and Next.js.",
  contactTitle: "Looking for a frontend lead?",
  summary:
    "Frontend lead with 8+ years building React and Next.js products, including 5+ years leading a frontend team of 12+ engineers. I combine hands-on architecture (real-time AI chat over SSE, multi-tenant platforms, embeddable SDKs) with growing engineers, setting standards and turning business goals into delivery plans. Lately I build the operating model for AI-assisted teams: machine-readable rules, living architecture docs and lint-enforced boundaries, so every engineer's AI agent ships code that follows the same conventions.",
  cv: "/cv/NguyenTuanThanh_FrontendLead.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Frontend Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Started the Pillarlab frontend codebase from scratch and set up the team's AI-assisted development model: a CLAUDE.md / AGENTS.md rule book shared by Claude, Codex and Cursor, plus 16 living architecture docs the agents load on demand.",
            "Backed the written rules with tooling: Feature-Sliced Design import boundaries in ESLint, a cycle check in lint and 180+ Vitest suites. Teammates update the rules in the same merge request as their feature code.",
            "Designed and built the AI chat client on AG-UI over SSE: streamed text, tool calls and generative UI cards, with a typewriter buffer that smooths the backend's bursty token stream.",
            "Built the multi-tenant frontend: one build serves every partner program, with branding, theme and locale resolved per entry at runtime.",
            "Built the Program Chat SDK iframe embed (about 22 KiB) so partners such as Honda run the assistant on their own websites.",
            "Kept app.pillarlab.ai fast as conversations grow: lazy-loaded routes, a separate embed bundle, scroll-up history pagination and server-state caching in React Query.",
            "Owned frontend security: XSS and data-exfiltration hardening of model output, in-memory tokens, isolated embed storage.",
          ],
        },
        {
          title: "Mortgage platform for Indonesia and Saudi Arabia",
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
      company: "HDWEBSOFT",
      kind: "Software outsourcing",
      period: "2019 – 2024",
      role: "Frontend Tech Lead",
      team: "Team of 12+",
      products:
        "HomeMeta (real estate), CrowdClip (event video), Responsum Health (healthcare), Airmason (HR SaaS), eWebinar (webinar SaaS), Toku (cloud communications)",
      groups: [
        {
          points: [
            "Led a frontend team of 12+ across six client products: task planning, onboarding and day-to-day technical guidance.",
            "Owned frontend architecture and technical direction, chose core technologies and set codebase practices across projects.",
            "Mentored junior and mid-level engineers through code reviews and pairing.",
            "Delivered server-rendered and statically generated pages with Next.js and Gatsby for eWebinar and Airmason, where SEO and first-load speed mattered.",
            "On Toku and Responsum Health, built the web apps with React and Angular and the iOS and Android apps with React Native.",
            "Introduced shared conventions: code-review guidelines, reusable component patterns and state-management standards (Redux, later Zustand).",
            "Turned business requirements into estimates and delivery plans with BAs, backend leads and the company's US-based partner.",
          ],
        },
      ],
      stack:
        "React, Next.js, Angular, React Native, Gatsby, Redux, Zustand, Tailwind CSS, GraphQL, AWS, Serverless",
    },
    earlyJob,
  ],
  skills: [
    ["Leadership", "Leading a 12+ engineer team, mentoring, code-review standards, technical direction, estimation and delivery planning, stakeholder communication"],
    ["AI engineering", "Claude Code, Codex, Cursor; CLAUDE.md / AGENTS.md rule books, agent skills, AI code review, lint-enforced conventions"],
    ["Frontend", "React, Next.js, Remix, Vite, React Native, Angular, Chrome extensions"],
    ["State and data", "React Query, Zustand, Redux Toolkit, Apollo Client, SSE streaming"],
    ["Architecture", "Feature-Sliced Design, multi-tenant theming, embeddable iframe SDKs, API contract design"],
    ["Performance", "Code splitting, lazy loading, list virtualization, render optimization, bundle-size budgets, caching"],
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
    "Senior frontend engineer with 8+ years in React and TypeScript, shipping AI and fintech products end to end, from embeddable SDKs to production chat UIs, plus web and React Native apps for international clients. I specialise in real-time streaming interfaces, rendering performance, bundle size, reliability and frontend architecture. After leading a frontend team, I'm deliberately on the hands-on track, owning the hard technical problems.",
  cv: "/cv/NguyenTuanThanh_Frontend.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Frontend Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Built the AI chat client on AG-UI over SSE: streamed text, tool calls and generative UI cards, with a typewriter buffer that smooths the backend's bursty token stream.",
            "Built the multi-tenant frontend: one build serves every partner program, with branding, theme and locale resolved per entry at runtime.",
            "Kept app.pillarlab.ai fast as conversations grow: lazy-loaded routes, a separate embed bundle, scroll-up history pagination and server-state caching moved to React Query.",
            "Built the Program Chat SDK iframe embed (about 22 KiB) so partners such as Honda run the assistant on their own websites.",
            "Owned frontend security: XSS and data-exfiltration hardening of model output, in-memory tokens, isolated embed storage.",
          ],
        },
        {
          title: "Mortgage platform for Indonesia and Saudi Arabia",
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
      company: "HDWEBSOFT",
      kind: "Software outsourcing",
      period: "2019 – 2024",
      role: "Frontend Tech Lead",
      team: "Team of 12+",
      products:
        "HomeMeta (real estate), CrowdClip (event video), Responsum Health (healthcare), Airmason (HR SaaS), eWebinar (webinar SaaS), Toku (cloud communications)",
      groups: [
        {
          points: [
            "Owned frontend architecture and technical direction, chose core technologies and set codebase practices.",
            "Translated business requirements into scalable technical solutions with BAs and backend leads.",
            "Maintained engineering standards through code reviews and hands-on guidance.",
            "On Toku and Responsum Health, built the web apps with React and Angular and the iOS and Android apps with React Native.",
          ],
        },
      ],
      stack:
        "React, Next.js, Angular, React Native, Gatsby, Redux, Zustand, Tailwind CSS, GraphQL, AWS, Serverless",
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
    "Senior fullstack engineer with 8+ years building and shipping web products end to end, from database and API design to UI, deployment and production monitoring. Strongest on the frontend with React and TypeScript, and comfortable on the backend with Node.js, Python, PostgreSQL and AWS. My recent work is fintech products and AI chat clients used by partners and customers across Indonesia and Saudi Arabia. Former tech lead of a 12+ engineer team, now focused on hands-on engineering.",
  cv: "/cv/NguyenTuanThanh_Fullstack.pdf",
  jobs: [
    {
      company: "PT Ringkas Asia Technology",
      kind: "Fintech and AI",
      period: "2024 – now",
      role: "Senior Fullstack Engineer",
      team: "Cross-functional team of 20+ across frontend, backend, AI, DevOps and QA",
      groups: [
        {
          title: "Pillarlab AI, Ringkas's AI unit",
          period: "Since March 2026",
          links: ["app.pillarlab.ai", "RISA AI webchat", "Program Chat SDK"],
          points: [
            "Built the real-time streaming web clients (SSE) for our AI chat products, and contributed to the Python backend services behind them.",
            "Built a multi-tenant web platform and an embeddable chat SDK (about 22 KB) that partner companies run on their own websites.",
            "Drove performance, security and reliability improvements across frontend and backend.",
          ],
        },
        {
          title: "Mortgage platform for Indonesia and Saudi Arabia",
          links: ["app.ringkas.co.id", "CRM dashboard (internal)"],
          points: [
            "Developed fullstack features for the mortgage platform across Indonesia and Saudi Arabia, working with partners ROSHN and SNB.",
            "Built and maintained Node.js and GraphQL APIs on AWS serverless with PostgreSQL: business logic, access control, migrations and unit tests.",
            "Built customer-facing and internal web apps, and integrated AWS services for document storage and processing.",
            "Worked with product, design and QA from requirements to release, and defined API contracts across teams.",
          ],
        },
      ],
      stack:
        "React, Next.js, TypeScript, Node.js, Python, GraphQL, FastAPI, PostgreSQL, Redis, AWS (Lambda, S3, SQS, EC2, CloudFront), Serverless, Docker, Sentry",
    },
    {
      company: "HDWEBSOFT",
      kind: "Software outsourcing",
      period: "2019 – 2024",
      role: "Frontend Tech Lead",
      team: "Team of 12+",
      products:
        "HomeMeta (real estate), CrowdClip (event video), Responsum Health (healthcare), Airmason (HR SaaS), eWebinar (webinar SaaS), Toku (cloud communications)",
      groups: [
        {
          points: [
            "Led a team of 12+ engineers delivering web products for international clients in real estate, healthcare, HR and communications.",
            "Owned technical direction and architecture: chose core technologies, set practices, ran code reviews and mentored engineers.",
            "Turned business requirements into scalable solutions with BAs and backend leads, working on GraphQL and REST APIs on AWS serverless.",
            "On Toku and Responsum Health, built the web apps with React and Angular and the iOS and Android apps with React Native.",
          ],
        },
      ],
      stack:
        "React, Next.js, Angular, React Native, Gatsby, Redux, Zustand, Tailwind CSS, GraphQL, Node.js, AWS, Serverless",
    },
    earlyJob,
  ],
  skills: [
    ["Main stack", "React, TypeScript, Node.js, Python, also JavaScript and SQL"],
    ["Backend core", "REST and GraphQL API design, data modelling, SQL, auth and access control, caching, background jobs"],
    ["Frontend", "React, Next.js, Angular, React Native, Vite, React Query, Zustand, Redux, Tailwind CSS, shadcn/ui"],
    ["Node.js", "Express, Apollo Server, REST APIs, serverless functions"],
    ["Python", "FastAPI, Pydantic, SQLAlchemy, Alembic, asyncio"],
    ["AI products", "Streaming chat UIs over SSE, LLM API integration"],
    ["Data", "PostgreSQL, Redis"],
    ["Cloud and DevOps", "AWS (Lambda, S3, SQS, EC2, CloudFront, RDS), Serverless Framework, Docker, GitLab"],
    ["AI tooling", "Claude Code, Codex, Cursor; shared agent rule books, AI code review, lint-enforced conventions"],
    ["Quality and security", "Jest, Vitest, Testing Library, Sentry, authentication and RBAC, XSS hardening"],
    ["Also used", "NestJS, Sequelize, Remix, MongoDB, LangGraph"],
  ],
};

export const tenants: Record<TenantId, Tenant> = { fullstack, lead, frontend };
/** Order of the role switch. Fullstack is the main page (/). */
export const tenantList: Tenant[] = [fullstack, lead, frontend];
