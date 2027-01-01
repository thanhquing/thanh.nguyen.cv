# thanh.nguyen.cv — CLAUDE.md

Personal portfolio + App Store for kimthanhsoft.com (the user's domain; earlier notes said kimthanh.com by mistake). GitHub: github.com/thanhquing/thanh.nguyen.cv (push via the `thanhquing.github.com` SSH host alias). Reply to the user in Vietnamese; page copy is English.

@AGENTS.md

## Stack
- Next.js 16 (App Router), React 19, TypeScript, CSS Modules. Node 26 LTS (`.nvmrc`; run `source ~/.nvm/nvm.sh && nvm use` first, the shell default is Node 16).
- `output: "export"`: fully static, `out/` is served by Cloudflare Workers static assets (`wrangler.jsonc`), live at https://kimthanhsoft.com (+ www) as custom domains.
- Deploy: this Mac's default wrangler login is the user's WORK Cloudflare account. The portfolio lives in the personal account (thanhquing@gmail.com, `account_id` pinned in `wrangler.jsonc`), whose login is kept separately. Always deploy with
  `source ~/.nvm/nvm.sh && nvm use && npm run build && XDG_CONFIG_HOME=$HOME/.wrangler-personal npx wrangler@latest deploy`.
  Never `wrangler logout` the work account. The kimthanhsoft.com zone also holds `*.dev.tableqr` DNS records for another project: don't touch them. Keep it static (no server actions, route handlers, middleware, `next/image` optimization) unless the user decides otherwise.
- Security: React and Next are pinned exact. Before upgrading, check advisories:
  `curl -s "https://api.github.com/advisories?ecosystem=npm&affects=next&per_page=10"` (also `react-server-dom-webpack`), then `npm audit`.

## Cloudflare security and cost (checked 2026-11-19)
- Zone kimthanhsoft.com is on the Free plan; Workers Free tier (static assets are free and unmetered). DDoS protection is automatic.
- Enabled with the user's OK: Always Use HTTPS, Minimum TLS 1.2, Bot Fight Mode. Already on: Browser Integrity Check, Email Obfuscation.
- `public/_headers`: HSTS (no includeSubDomains, the tableqr subdomains aren't HTTPS-only), CSP self-only (inline allowed for Next/Motion), X-Frame-Options DENY, nosniff, referrer and permissions policies, immutable caching for `/_next/static/*`. Re-test the live site for CSP errors after adding any third-party script, font or image host.
- The user can't afford surprise bills: never enable anything paid (Workers Paid, ACM, Argo, Pro plan, Load Balancing, Cache Reserve) without asking first and stating the price. The account has R2 Paid active (not used by this site) and domain auto-renew on.
- If attacked: Cloudflare dashboard → kimthanhsoft.com → Overview → Under Attack Mode (free).

## Content
- `content/profile.ts`: three "tenants" (roles), in the user's priority order: Senior Fullstack Engineer (`/`, main page), Frontend Lead (`/lead`), Senior Frontend Engineer (`/frontend`). Facts come only from the three CVs in `../InterviewSpecs/CV/chung/` (`NguyenTuanThanh_CV_Fullstack.html`, `NguyenTuanThanh_CV_FrontendLead.html`, `NguyenTuanThanh_Frontend_CV.html`); never invent claims or numbers.
- `content/chat.ts`: scripted answers for the hero "Ask my portfolio" console (CV facts only). Free text is keyword-matched to a prompt, else a fallback. No real LLM: the user decided (2026-11-19) to keep it scripted, so don't propose wiring DeepSeek in again unless they ask. If they do, proxy it through a Cloudflare Worker with Turnstile + rate/budget limits.
- `content/apps.ts`: the App Store (`/apps`, `/apps/[slug]`). Currently JobRadar and DualMouse only (user's choice). Facts from `../JobRadar` and `../DualMouse` READMEs/source. `price: null` = "Coming soon"; the Get sheet then offers a launch-notify mailto. Paid downloads are undecided: set `price` + `checkoutUrl` when the user picks a payment provider.
- Assets: `public/apps/<slug>/icon.png` (from each app's `AppIcon-1024.png`), JobRadar screenshots are real captures of its local UI (`node server.js`, port 4646). CV PDFs in `public/cv/` are printed from the three `../InterviewSpecs/CV/chung/` HTML CVs: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=public/cv/<name>.pdf file://<cv>.html` (each must stay 2 pages; re-print whenever a CV changes). HDWEBSOFT "selected projects" (HomeMeta, CrowdClip, Serif, Toku + Responsum) are groups with title/period in `profile.ts`, shared via `projects`.
- LiveCaption is not on the public site.

## Design
- The user rejected a quiet CV-style first version: the site must look like senior FE showcase work (rich, interactive, modern). See memory `portfolio-must-showcase-fe-craft`.
- Brand comes from the app icons: indigo night background, indigo `--indigo`, mint, amber/orange. Dark by default, light toggle (`data-theme` on `<html>`, set before paint in `app/layout.tsx`, saved in localStorage).
- Role switch swaps content in place (`history.replaceState`); `--accent` is mint for Fullstack, indigo for Lead, orange for Frontend. The 4th Work tile differs per role: pipeline demo (Fullstack), team rule book (Lead), virtualized 10k-message list (Frontend).
- Hero: Be Vietnam Pro name + the chat console (`components/home/ChatConsole.tsx`): AG-UI-style events (Events tab), bursty chunks smoothed by `useTypewriter` (`components/lib/stream.ts`), tool calls render generative UI cards.
- Work section: live demos in `components/home/Demos.tsx` (embed SDK, multi-tenant with RTL, typewriter buffer, team rule book / fullstack pipeline). Demo content is illustrative and labelled as such; never show real company code.
- Motion via `motion/react` inside `<MotionConfig reducedMotion="user">`. Chat streaming still runs with Reduce Motion (it's content, not decoration); the user's Mac has Reduce Motion on.
- Brand mark: a hand-drawn line-art SVG portrait of the user (from `public/me/avatar.jpg`): white strokes on the indigo gradient, dark hair, smiling eyes, polo with mint collar trim, mint streaming caret. `public/brand/logo.svg` (head + shoulders: apple icon, OG image) and `public/brand/mark.svg` (head only: favicon, nav). Generated files: `app/icon.svg`, `app/favicon.ico` (16/32/48), `app/apple-icon.png` (180), `app/opengraph-image.png` (1200x630). Wordmark: "Ethan Nguyen" (`person.latinName`; store adds an "Apps" pill). The hero and CVs keep "Thanh Nguyen". If the SVGs change, re-render the PNG/ICO files with headless Chrome + PIL.
- Icons: `lucide-react` (no brand icons; GitHub/LinkedIn are inline SVG in `components/site/icons.tsx`).

## Verify
`npm run lint && npm run build`. Screenshot with headless Chrome via CDP (emulate `prefers-reduced-motion: no-preference`, headless reports reduce). Check 1440 and 390 wide, dark and light, and that the console streams text (Strict Mode double-runs effects in dev).
