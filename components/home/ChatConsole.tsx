"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUp, ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";
import { fallback, matchPrompt, prompts, type Part, type UiCard } from "@/content/chat";
import { person, tenants, type TenantId } from "@/content/profile";
import { apps } from "@/content/apps";
import { burstChunks, sleep, useTypewriter } from "@/components/lib/stream";
import { LinkedInIcon } from "@/components/site/icons";
import c from "./chat.module.css";

type ToolState = { type: "tool"; name: string; card: UiCard; done: boolean };
type ShownPart = { type: "text"; text: string } | ToolState;
type Message = { id: number; role: "user" | "assistant"; parts: ShownPart[] };
type RunEvent = { at: number; type: string; detail?: string };

let nextId = 1;

export default function ChatConsole({ tenant }: { tenant: TenantId }) {
  const list = prompts[tenant];
  const [messages, setMessages] = useState<Message[]>([]);
  const [events, setEvents] = useState<RunEvent[]>([]);
  const [running, setRunning] = useState(false);
  const [tab, setTab] = useState<"chat" | "events">("chat");
  const [input, setInput] = useState("");
  const abort = useRef<AbortController | null>(null);
  const runStart = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { once: true, amount: 0.4 });

  const emit = useCallback((type: string, detail?: string) => {
    const at = performance.now() - runStart.current;
    setEvents((e) => [...e.slice(-160), { at, type, detail }]);
  }, []);

  const patchLast = (fn: (parts: ShownPart[]) => ShownPart[]) =>
    setMessages((ms) => {
      const last = ms[ms.length - 1];
      return [...ms.slice(0, -1), { ...last, parts: fn(last.parts) }];
    });

  const run = useCallback(
    async (question: string, answer: Part[], { reset = false } = {}) => {
      abort.current?.abort();
      const ctrl = new AbortController();
      abort.current = ctrl;
      runStart.current = performance.now();
      setRunning(true);
      setMessages((ms) => [
        ...(reset ? [] : ms),
        { id: nextId++, role: "user", parts: [{ type: "text", text: question }] },
        { id: nextId++, role: "assistant", parts: [] },
      ]);
      if (reset) setEvents([]);

      try {
        emit("RUN_STARTED");
        await sleep(380, ctrl.signal);
        emit("TEXT_MESSAGE_START", "role: assistant");
        for (const part of answer) {
          if (part.type === "text") {
            patchLast((p) => [...p, { type: "text", text: "" }]);
            for (const chunk of burstChunks(part.text, part.text.length)) {
              await sleep(chunk.delay, ctrl.signal);
              patchLast((p) => {
                const last = p[p.length - 1] as { type: "text"; text: string };
                return [...p.slice(0, -1), { type: "text", text: last.text + chunk.text }];
              });
              emit("TEXT_MESSAGE_CONTENT", JSON.stringify(chunk.text));
            }
          } else {
            emit("TOOL_CALL_START", part.name);
            patchLast((p) => [...p, { type: "tool", name: part.name, card: part.card, done: false }]);
            await sleep(420, ctrl.signal);
            emit("TOOL_CALL_ARGS", `{"role":"${tenant}"}`);
            await sleep(260, ctrl.signal);
            patchLast((p) => p.map((x, i) => (i === p.length - 1 && x.type === "tool" ? { ...x, done: true } : x)));
            emit("TOOL_CALL_END", part.name);
          }
        }
        emit("TEXT_MESSAGE_END");
        emit("RUN_FINISHED");
      } catch (e) {
        if ((e as Error).name !== "AbortError") throw e;
        emit("RUN_CANCELLED");
      } finally {
        if (abort.current === ctrl) setRunning(false);
      }
    },
    [emit, tenant],
  );

  // First answer plays when the console comes into view, and again whenever the role changes.
  useEffect(() => {
    if (!inView) return;
    const first = prompts[tenant][0];
    const t = setTimeout(() => run(first.label, first.answer, { reset: true }), 500);
    return () => clearTimeout(t);
  }, [inView, tenant, run]);

  useEffect(() => () => abort.current?.abort(), []);

  // Follow the stream unless the reader has scrolled up. Text grows inside TypedText without
  // re-rendering this component, so watch the DOM instead of relying on renders.
  const stick = useRef(true);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const follow = () => {
      if (stick.current) el.scrollTop = el.scrollHeight;
    };
    const mo = new MutationObserver(follow);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    follow();
    return () => mo.disconnect();
  }, [tab]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    const hit = matchPrompt(list, q);
    run(q, hit ? hit.answer : fallback);
    setInput("");
    setTab("chat");
  };

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => (m.parts[0] as { text: string }).text));

  return (
    <div className={c.console} ref={root}>
      <div className={c.head}>
        <span className={c.lights} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className={c.title}>
          <Sparkles size={14} /> Ask my portfolio
        </span>
        <span className={c.status} data-live={running}>
          <i aria-hidden />
          {running ? "Streaming" : "Ready"}
        </span>
        <div className={c.tabs} role="tablist" aria-label="Console view">
          <button role="tab" aria-selected={tab === "chat"} onClick={() => setTab("chat")}>
            Chat
          </button>
          <button role="tab" aria-selected={tab === "events"} onClick={() => setTab("events")}>
            Events <span className={c.count}>{events.length}</span>
          </button>
        </div>
      </div>

      {tab === "chat" ? (
        <div
          className={c.body}
          ref={scroller}
          onScroll={(e) => {
            const el = e.currentTarget;
            stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
          }}
          aria-live="polite"
        >
          {messages.map((m, i) =>
            m.role === "user" ? (
              <motion.div
                key={m.id}
                className={c.user}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {(m.parts[0] as { text: string }).text}
              </motion.div>
            ) : (
              <div key={m.id} className={c.assistant}>
                <img className={c.avatar} src={person.avatar} alt="" width={30} height={30} />
                <div className={c.parts}>
                  {m.parts.length === 0 && <Thinking />}
                  {m.parts.map((p, j) =>
                    p.type === "text" ? (
                      <TypedText key={j} text={p.text} caret={running && i === messages.length - 1 && j === m.parts.length - 1} />
                    ) : (
                      <ToolPart key={j} part={p} tenant={tenant} />
                    ),
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      ) : (
        <EventLog events={events} />
      )}

      <div className={c.foot}>
        <div className={c.suggestions}>
          {list.map((p) => (
            <button key={p.id} type="button" className={c.chip} data-asked={asked.has(p.label)} onClick={() => ask(p.label)}>
              {p.label}
            </button>
          ))}
        </div>
        <form
          className={c.form}
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            className={c.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about my work, stack or apps"
            aria-label="Ask a question"
          />
          <button className={c.send} type="submit" aria-label="Send" disabled={!input.trim()}>
            <ArrowUp size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

function Thinking() {
  return (
    <span className={c.thinking} aria-label="Thinking">
      <i />
      <i />
      <i />
    </span>
  );
}

function TypedText({ text, caret }: { text: string; caret: boolean }) {
  const shown = useTypewriter(text);
  return (
    <p className={c.text}>
      {shown}
      {caret && <span className={c.caret} aria-hidden />}
    </p>
  );
}

function ToolPart({ part, tenant }: { part: ToolState; tenant: TenantId }) {
  return (
    <div className={c.tool}>
      <div className={c.toolCall} data-done={part.done}>
        <span className={c.toolDot} aria-hidden />
        <code>{part.name}</code>
        <span>{part.done ? "rendered" : "running"}</span>
      </div>
      <AnimatePresence>
        {part.done && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          >
            <GenCard card={part.card} tenant={tenant} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GenCard({ card, tenant }: { card: UiCard; tenant: TenantId }) {
  const t = tenants[tenant];
  switch (card.kind) {
    case "projects":
      return (
        <div className={c.projects}>
          {card.items.map((p, i) => (
            <motion.div
              key={p.title}
              className={c.project}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <strong>{p.title}</strong>
              <span>{p.body}</span>
              <div className={c.tags}>
                {p.tags.map((tag) => (
                  <em key={tag}>{tag}</em>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      );
    case "timeline":
      return (
        <ol className={c.timeline}>
          {t.jobs.map((j) => (
            <li key={j.company}>
              <span className={c.tlDot} aria-hidden />
              <div>
                <strong>{j.company}</strong>
                <span>{j.role}</span>
              </div>
              <time>{j.period}</time>
            </li>
          ))}
        </ol>
      );
    case "stack":
      return (
        <div className={c.stack}>
          {t.skills.slice(0, 5).map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <div className={c.tags}>
                {v
                  .split(/,|;/)
                  .map((x) => x.trim())
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((x) => (
                    <em key={x}>{x}</em>
                  ))}
              </div>
            </div>
          ))}
        </div>
      );
    case "apps":
      return (
        <div className={c.apps}>
          {apps.map((a) => (
            <Link key={a.slug} href={`/apps/${a.slug}`} className={c.app}>
              <img src={a.icon} alt="" width={44} height={44} />
              <div>
                <strong>{a.name}</strong>
                <span>{a.subtitle}</span>
              </div>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      );
    case "contact":
      return (
        <div className={c.contact}>
          <a href={`mailto:${person.email}`}>
            <Mail size={16} /> {person.email}
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon size={15} /> LinkedIn
          </a>
          <a href={t.cv} download>
            <Download size={16} /> CV (PDF)
          </a>
        </div>
      );
    case "metrics":
      return (
        <div className={c.metrics}>
          {card.items.map((m) => (
            <div key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      );
  }
}

function EventLog({ events }: { events: RunEvent[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [events]);
  return (
    <div className={`${c.body} ${c.events}`} ref={ref}>
      <p className={c.eventsNote}>The same AG-UI event stream a real run sends over SSE, replayed in your browser.</p>
      {events.map((e, i) => (
        <div key={i} className={c.event} data-type={e.type.split("_")[0]}>
          <time>+{(e.at / 1000).toFixed(3)}s</time>
          <b>{e.type}</b>
          {e.detail && <span>{e.detail}</span>}
        </div>
      ))}
    </div>
  );
}
