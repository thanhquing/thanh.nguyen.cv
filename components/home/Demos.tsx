"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { FileCode2, FileText, Folder, MessageCircle, Play, RotateCcw, Send, X } from "lucide-react";
import { burstChunks, sleep, useTypewriter } from "@/components/lib/stream";
import d from "./demos.module.css";

/* 1. Embeddable chat SDK ------------------------------------------------------ */

const EMBED_ANSWER =
  "Yes. Tell me your monthly budget and how long you'd like to pay, and I'll show the plans that fit, side by side.";

export function EmbedDemo() {
  const [open, setOpen] = useState(false);
  const [received, setReceived] = useState("");
  const shown = useTypewriter(received);

  useEffect(() => {
    if (!open) return;
    const ctrl = new AbortController();
    (async () => {
      setReceived("");
      await sleep(700, ctrl.signal);
      for (const c of burstChunks(EMBED_ANSWER, 11)) {
        await sleep(c.delay, ctrl.signal);
        setReceived((r) => r + c.text);
      }
    })().catch(() => {});
    return () => ctrl.abort();
  }, [open]);

  return (
    <div className={d.browser}>
      <div className={d.bar}>
        <span className={d.dots} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className={d.url}>partner-website.example</span>
      </div>
      <div className={d.site}>
        <div className={d.siteNav}>
          <b>Partner</b>
          <span />
          <span />
          <span />
        </div>
        <div className={d.siteHero}>
          <div>
            <i style={{ width: "80%" }} />
            <i style={{ width: "55%" }} />
            <em />
          </div>
          <div className={d.siteImage} />
        </div>
        <div className={d.siteCards}>
          <span />
          <span />
          <span />
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className={d.widget}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              style={{ transformOrigin: "bottom right" }}
            >
              <div className={d.widgetHead}>
                <span className={d.widgetAvatar} />
                <div>
                  <b>Assistant</b>
                  <small>Embedded by the partner</small>
                </div>
              </div>
              <div className={d.widgetBody}>
                <p className={d.bubbleMe}>Can I get financing for this model?</p>
                {received ? (
                  <p className={d.bubbleBot}>{shown}</p>
                ) : (
                  <p className={d.bubbleBot}>
                    <span className={d.typing}>
                      <i />
                      <i />
                      <i />
                    </span>
                  </p>
                )}
              </div>
              <div className={d.widgetInput}>
                <span>Type a message</span>
                <Send size={14} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={d.launcher}
          data-open={open}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close the chat widget" : "Open the chat widget"}
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
        {!open && <span className={d.hint}>Click the bubble</span>}
      </div>
    </div>
  );
}

/* 2. Multi-tenant platform ---------------------------------------------------- */

const partners = [
  {
    id: "aurora",
    name: "Aurora Bank",
    locale: "en",
    dir: "ltr",
    color: "#4f6bff",
    hello: "Hi, how can I help you today?",
    sub: "Ask about home loans, documents or your application.",
    cta: "Start",
  },
  {
    id: "nusa",
    name: "Nusa Home",
    locale: "id",
    dir: "ltr",
    color: "#10a37f",
    hello: "Halo, ada yang bisa saya bantu?",
    sub: "Tanyakan tentang KPR, dokumen, atau pengajuan Anda.",
    cta: "Mulai",
  },
  {
    id: "rimal",
    name: "Rimal",
    locale: "ar",
    dir: "rtl",
    color: "#c08a2b",
    hello: "مرحباً، كيف يمكنني مساعدتك؟",
    sub: "اسأل عن التمويل العقاري أو المستندات أو طلبك.",
    cta: "ابدأ",
  },
] as const;

export function TenantDemo() {
  const [i, setI] = useState(0);
  const p = partners[i];
  return (
    <div className={d.tenant}>
      <div className={d.partnerPicker} role="radiogroup" aria-label="Partner">
        {partners.map((x, j) => (
          <button
            key={x.id}
            type="button"
            role="radio"
            aria-checked={i === j}
            onClick={() => setI(j)}
            className={d.partnerChip}
            style={{ "--c": x.color } as React.CSSProperties}
          >
            <span />
            {x.name}
          </button>
        ))}
      </div>

      <motion.div
        className={d.tenantApp}
        animate={{ "--c": p.color } as never}
        transition={{ duration: 0.45 }}
        dir={p.dir}
        lang={p.locale}
      >
        <div className={d.tenantHead}>
          <motion.span key={p.id} className={d.tenantLogo} initial={{ scale: 0.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}>
            {p.name[0]}
          </motion.span>
          <b>{p.name}</b>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className={d.tenantCopy}
          >
            <strong>{p.hello}</strong>
            <span>{p.sub}</span>
            <em>{p.cta}</em>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <pre className={d.config} aria-label="Resolved tenant config">
        <code>
          {`resolveTenant(entry) → {
  tenant: "${p.id}",
  locale: "${p.locale}", dir: "${p.dir}",
  theme: { primary: "${p.color}" }
}`}
        </code>
      </pre>
    </div>
  );
}

/* 3. Typewriter buffer -------------------------------------------------------- */

const BUFFER_TEXT =
  "Tokens reach the browser in bursts: nothing for a moment, then a whole phrase at once. The buffer releases them at a steady pace and speeds up when it falls behind, so the reply reads like someone typing.";

export function BufferDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [run, setRun] = useState(0);
  const [received, setReceived] = useState("");
  const [bursts, setBursts] = useState<number[]>([]);
  const smooth = useTypewriter(received, { minCps: 60, catchUpSeconds: 0.8 });

  useEffect(() => {
    if (!inView) return;
    const ctrl = new AbortController();
    (async () => {
      setReceived("");
      setBursts([]);
      await sleep(400, ctrl.signal);
      for (const c of burstChunks(BUFFER_TEXT, 5 + run)) {
        await sleep(c.delay * 1.6, ctrl.signal);
        setReceived((r) => r + c.text);
        setBursts((b) => [...b, c.text.length]);
      }
    })().catch(() => {});
    return () => ctrl.abort();
  }, [inView, run]);

  return (
    <div className={d.buffer} ref={ref}>
      <div className={d.lane}>
        <span className={d.laneLabel}>Raw SSE chunks</span>
        <p>{received}</p>
      </div>
      <div className={d.lane} data-good>
        <span className={d.laneLabel}>With the typewriter buffer</span>
        <p>
          {smooth}
          <span className={d.caret} aria-hidden />
        </p>
      </div>
      <div className={d.bursts} aria-hidden>
        {bursts.map((n, i) => (
          <motion.i key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} style={{ height: `${Math.min(100, n * 2.2)}%` }} />
        ))}
      </div>
      <div className={d.bufferFoot}>
        <span>{bursts.length} bursts received</span>
        <button type="button" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw size={14} /> Replay
        </button>
      </div>
    </div>
  );
}

/* 4a. AI-assisted team model (Frontend Lead) ---------------------------------- */

const files = [
  {
    path: "CLAUDE.md",
    icon: "md",
    body: `# How we build here
Shared by Claude, Codex and Cursor (AGENTS.md).

- Layers: app → pages → widgets → features → entities → shared
- Import downward only. ESLint fails the build otherwise.
- Read docs/architecture/<topic>.md before touching <topic>.
- Changed a convention? Update this file in the same MR.`,
  },
  {
    path: "docs/architecture/",
    icon: "dir",
    body: `16 living docs, loaded by agents on demand.

streaming.md     how replies stream over SSE
tenancy.md       resolving partner, theme, locale
embed.md         the iframe SDK and its storage
security.md      rendering model output safely
…`,
  },
  {
    path: "eslint.config.js",
    icon: "code",
    body: `// Feature-Sliced Design boundaries, enforced in lint
rules: {
  "boundaries/element-types": ["error", {
    default: "disallow",
    rules: [{ from: "features", allow: ["entities", "shared"] }, …],
  }],
}
// + a madge cycle check in the lint step`,
  },
  {
    path: "src/**/*.test.ts",
    icon: "code",
    body: `180+ Vitest suites

✓ streaming/typewriter-buffer.test.ts
✓ tenancy/resolve-tenant.test.ts
✓ embed/storage-isolation.test.ts
✓ security/sanitize-model-output.test.ts
…`,
  },
];

export function TeamDemo() {
  const [i, setI] = useState(0);
  return (
    <div className={d.team}>
      <ul className={d.tree} role="tablist" aria-label="Repository files" aria-orientation="vertical">
        {files.map((f, j) => (
          <li key={f.path}>
            <button type="button" role="tab" aria-selected={i === j} onClick={() => setI(j)}>
              {f.icon === "dir" ? <Folder size={15} /> : f.icon === "md" ? <FileText size={15} /> : <FileCode2 size={15} />}
              {f.path}
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence mode="wait">
        <motion.pre
          key={i}
          className={d.file}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.18 }}
        >
          <code>{files[i].body}</code>
        </motion.pre>
      </AnimatePresence>
      <p className={d.note}>Illustration of the setup, not the company&apos;s code.</p>
    </div>
  );
}

/* 4b. End-to-end request (Fullstack) ------------------------------------------ */

const hops = [
  { name: "React app", detail: "uploads a document" },
  { name: "GraphQL API", detail: "checks access" },
  { name: "AWS Lambda", detail: "runs the business logic" },
  { name: "S3", detail: "stores the file" },
  { name: "PostgreSQL", detail: "records the status" },
];

export function PipelineDemo() {
  const [step, setStep] = useState(-1);
  const busy = step >= 0 && step < hops.length;

  const send = async () => {
    for (let k = 0; k <= hops.length; k++) {
      setStep(k);
      await sleep(650);
    }
  };

  return (
    <div className={d.pipeline}>
      <ol className={d.hops}>
        {hops.map((h, k) => (
          <li key={h.name} data-state={step > k ? "done" : step === k ? "active" : "idle"}>
            <span className={d.hopNode}>{k + 1}</span>
            <div>
              <b>{h.name}</b>
              <small>{h.detail}</small>
            </div>
            {step === k && <motion.i layoutId="packet" className={d.packet} />}
          </li>
        ))}
      </ol>
      <div className={d.bufferFoot}>
        <span>{step >= hops.length ? "Done: 201 Created" : busy ? hops[step].name : "One request, every layer I work on"}</span>
        <button type="button" onClick={send} disabled={busy}>
          <Play size={14} /> Send request
        </button>
      </div>
    </div>
  );
}

/* 4c. Long lists that stay fast (Frontend) ------------------------------------ */

const ROW = 56;
const TOTAL = 10_000;
const OVERSCAN = 4;
const lines = [
  "Can you compare the two plans for me?",
  "Sure. Here are both, side by side.",
  "What documents do I need?",
  "Your ID, proof of income and the property details.",
  "How long does approval take?",
  "Usually a few working days once everything is in.",
  "Can I change the down payment later?",
  "Yes, before you sign. I'll recalculate the instalments.",
];

export function VirtualListDemo() {
  const box = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [height, setHeight] = useState(300);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    setHeight(el.clientHeight);
    el.scrollTop = el.scrollHeight; // chats open at the latest message
  }, []);

  const start = Math.max(0, Math.floor(top / ROW) - OVERSCAN);
  const end = Math.min(TOTAL, Math.ceil((top + height) / ROW) + OVERSCAN);
  const rows = [];
  for (let i = start; i < end; i++) rows.push(i);

  return (
    <div className={d.virtual}>
      <div className={d.vStats}>
        <span>
          <b>{TOTAL.toLocaleString("en-US")}</b> messages
        </span>
        <span>
          <b>{rows.length}</b> in the DOM
        </span>
        <span>
          #{(Math.min(TOTAL - 1, Math.floor(top / ROW)) + 1).toLocaleString("en-US")} at the top
        </span>
      </div>
      <div className={d.vBox} ref={box} onScroll={(e) => setTop(e.currentTarget.scrollTop)} tabIndex={0} aria-label="Virtualized chat history">
        <div style={{ height: TOTAL * ROW, position: "relative" }}>
          {rows.map((i) => (
            <div key={i} className={d.vRow} data-me={i % 2 === 0} style={{ transform: `translateY(${i * ROW}px)`, height: ROW }}>
              <span>{lines[i % lines.length]}</span>
              <small>#{(i + 1).toLocaleString("en-US")}</small>
            </div>
          ))}
        </div>
      </div>
      <div className={d.bufferFoot}>
        <span>Scroll as fast as you like. Only the rows you can see exist.</span>
        <button type="button" onClick={() => box.current?.scrollTo({ top: 0 })}>
          Jump to the first message
        </button>
      </div>
    </div>
  );
}
