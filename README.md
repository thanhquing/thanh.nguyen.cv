# thanh.nguyen.cv

Portfolio and app store of **Nguyễn Tuấn Thanh**, a senior fullstack engineer in Ho Chi Minh City.

**Live:** [kimthanhsoft.com](https://kimthanhsoft.com)

## What's inside

**One static build, three roles.** The same site reads as a different CV depending on the link. The role switch in the header swaps content and the accent colour in place, the same pattern as the multi-tenant platform I built at work.

| Role | URL | Accent |
| --- | --- | --- |
| Senior Fullstack Engineer | [`/`](https://kimthanhsoft.com) | Mint |
| Frontend Lead | [`/lead`](https://kimthanhsoft.com/lead) | Indigo |
| Senior Frontend Engineer | [`/frontend`](https://kimthanhsoft.com/frontend) | Orange |

**"Ask my portfolio" console.** The hero is a chat that streams answers the way an AI product does: bursty chunks smoothed by a typewriter buffer, tool calls that render generative UI cards (projects, timeline, stack, apps, contact), and an Events tab that shows the AG-UI style event stream (`RUN_STARTED`, `TEXT_MESSAGE_CONTENT`, `TOOL_CALL_START` …). The answers are prepared from my CV and replayed in the browser; no LLM is called.

**Live demos of what I ship:**

- Embeddable chat SDK: a partner website with a chat widget you can open.
- Multi-tenant frontend: switch partners to change branding, locale and direction, including Arabic right-to-left.
- Typewriter buffer: raw SSE chunks next to the buffered stream.
- One more demo per role: an AI-assisted team rule book (Lead), a request flowing through React, GraphQL, Lambda, S3 and PostgreSQL (Fullstack), or a 10,000-message virtualized chat history (Frontend).

**App Store** at [`/apps`](https://kimthanhsoft.com/apps) for the Mac apps I build and use: [JobRadar](https://kimthanhsoft.com/apps/jobradar) and [DualMouse](https://kimthanhsoft.com/apps/dualmouse). Each app has a detail page with real screenshots or an interactive demo, and a purchase sheet that is ready for pricing.

The logo and favicon are a hand-drawn line-art SVG portrait, in the same indigo and mint as the app icons. Shared links get a 1200×630 card with the portrait and name.

Dark and light themes, responsive down to phones, keyboard accessible, and `prefers-reduced-motion` aware.

## Stack

- [Next.js 16](https://nextjs.org) App Router with `output: "export"`: plain HTML, CSS and JS, no server at runtime
- React 19, TypeScript, CSS Modules
- [Motion](https://motion.dev) for animation, [Lucide](https://lucide.dev) icons, Be Vietnam Pro and JetBrains Mono
- Hosted on Cloudflare Workers static assets with custom domains

React and Next.js are pinned to versions patched for the 2026 React Server Components and Next.js advisories. Because the site is a static export, those server-side issues can't reach it in production anyway.

## Run it

Requires Node 26 LTS (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run lint
```

## Edit content

| What | Where |
| --- | --- |
| Roles: summary, experience, skills, CV link | `content/profile.ts` |
| Console questions and answers | `content/chat.ts` |
| App Store listings | `content/apps.ts` |
| App icons and screenshots | `public/apps/<app>/` |
| CV PDFs and avatar | `public/cv/`, `public/me/` |

To put an app on sale, set its `price` (for example `"$9"`) and `checkoutUrl` in `content/apps.ts`. The Get button then becomes a Buy button.

## Deploy

```bash
npx wrangler login   # first time only
npm run deploy       # next build, then wrangler deploy
```

`wrangler.jsonc` pins the Cloudflare account and declares `kimthanhsoft.com` and `www.kimthanhsoft.com` as custom domains, so Cloudflare creates the DNS records and certificates on deploy.

## Project layout

```
app/                 routes: /, /lead, /frontend, /apps, /apps/[slug]
components/home/     hero, chat console, live demos, experience, contact
components/store/    app store, app detail, purchase sheet, DualMouse demo
components/site/     header, role switch, theme toggle, footer, icons
components/lib/      typewriter buffer and stream helpers
content/             all copy and data
```

© Nguyễn Tuấn Thanh
