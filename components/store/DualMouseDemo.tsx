"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import st from "./store.module.css";

// A tiny desktop with two pointers: the visitor's mouse drives the dark one, the pad (or the
// autopilot when idle) drives the orange one. Both can "click" the targets at the same time.

type Pt = { x: number; y: number };
const TARGETS = [
  { x: 18, y: 30 },
  { x: 46, y: 62 },
  { x: 74, y: 26 },
  { x: 82, y: 70 },
  { x: 30, y: 78 },
];

function Arrow({ color, n }: { color: string; n?: number }) {
  return (
    <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden>
      <path d="M2 2v22l6-5.6 4 9 4-1.8-4-8.8h8.5z" fill={color} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      {n && (
        <g>
          <circle cx="21" cy="24" r="5.5" fill={color} stroke="#fff" strokeWidth="1.5" />
          <text x="21" y="27" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#fff">
            {n}
          </text>
        </g>
      )}
    </svg>
  );
}

export default function DualMouseDemo() {
  const screen = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [a, setA] = useState<Pt | null>(null);
  const [b, setB] = useState<Pt>({ x: 62, y: 44 });
  const [hits, setHits] = useState<Record<number, "a" | "b" | null>>({});
  const lastPad = useRef(0);
  const drag = useRef<Pt | null>(null);
  const [dragging, setDragging] = useState(false);

  const click = useCallback((who: "a" | "b", p: Pt) => {
    const hit = TARGETS.findIndex((t) => Math.hypot(t.x - p.x, (t.y - p.y) * 0.62) < 7);
    if (hit < 0) return;
    setHits((h) => ({ ...h, [hit]: who }));
    setTimeout(() => setHits((h) => ({ ...h, [hit]: null })), 650);
  }, []);

  // Autopilot for the second pointer until someone uses the pad.
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const id = setInterval(() => {
      if (Date.now() - lastPad.current < 4000) return;
      const t = TARGETS[i++ % TARGETS.length];
      setB({ x: t.x + 2, y: t.y + 3 });
      setTimeout(() => click("b", { x: t.x + 2, y: t.y + 3 }), 750);
    }, 1800);
    return () => clearInterval(id);
  }, [reduce, click]);

  const toPct = (e: React.PointerEvent): Pt => {
    const r = screen.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };

  return (
    <div className={st.dm}>
      <div
        ref={screen}
        className={st.dmScreen}
        onPointerMove={(e) => e.pointerType === "mouse" && setA(toPct(e))}
        onPointerLeave={() => setA(null)}
        onPointerDown={(e) => e.pointerType === "mouse" && click("a", toPct(e))}
        role="img"
        aria-label="Demo: two pointers on one screen"
      >
        <div className={st.dmMenu}>
          <span /> <i /> <i /> <i />
          <b>DualMouse is on</b>
        </div>
        {TARGETS.map((t, i) => (
          <span
            key={i}
            className={st.dmTarget}
            data-hit={hits[i] ?? undefined}
            style={{ left: `${t.x}%`, top: `${t.y}%` }}
          />
        ))}
        {a && (
          <span className={st.dmCursor} style={{ left: `${a.x}%`, top: `${a.y}%` }}>
            <Arrow color="#141a2e" />
          </span>
        )}
        <motion.span
          className={st.dmCursor}
          animate={{ left: `${b.x}%`, top: `${b.y}%` }}
          transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
        >
          <Arrow color="#fb923c" n={2} />
        </motion.span>
      </div>

      <div className={st.dmControls}>
        <div
          className={st.dmPad}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY };
            lastPad.current = Date.now();
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const dx = e.clientX - drag.current.x;
            const dy = e.clientY - drag.current.y;
            drag.current = { x: e.clientX, y: e.clientY };
            lastPad.current = Date.now();
            setB((p) => ({ x: Math.max(0, Math.min(98, p.x + dx * 0.45)), y: Math.max(0, Math.min(96, p.y + dy * 0.7)) }));
          }}
          onPointerUp={() => {
            drag.current = null;
            setDragging(false);
          }}
          onClick={() => {
            lastPad.current = Date.now();
            click("b", b);
          }}
        >
          <span>Mouse 2</span>
          <small>Drag here to move the orange pointer, tap to click</small>
        </div>
        <p className={st.dmNote}>Your own mouse moves the dark pointer. Both click the targets independently.</p>
      </div>
    </div>
  );
}
