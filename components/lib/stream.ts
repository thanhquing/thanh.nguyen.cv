"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Typewriter buffer: text arrives in uneven bursts (like tokens over SSE); the screen reveals it at a
 * steady pace that speeds up when the backlog grows, so reading never stalls and never lags far behind.
 * Same idea as the one in the Pillarlab chat client.
 */
export function useTypewriter(received: string, { minCps = 90, catchUpSeconds = 0.5 } = {}) {
  const [shown, setShown] = useState(received.length);
  const target = useRef(received.length);
  const visible = useRef(received.length);
  const frame = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    target.current = received.length;
    if (received.length < visible.current) visible.current = received.length; // text replaced
    if (frame.current) return;

    const tick = (now: number) => {
      const dt = last.current ? Math.min(0.1, (now - last.current) / 1000) : 1 / 60;
      last.current = now;
      const backlog = target.current - visible.current;
      if (backlog <= 0) {
        frame.current = 0;
        last.current = 0;
        setShown(target.current);
        return;
      }
      const cps = Math.max(minCps, backlog / catchUpSeconds);
      visible.current = Math.min(target.current, visible.current + cps * dt);
      setShown(Math.floor(visible.current));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [received, minCps, catchUpSeconds]);

  // Stop on unmount. Reset the handle too: Strict Mode re-runs effects on the same instance.
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      last.current = 0;
    },
    [],
  );

  return received.slice(0, shown);
}

/** Splits text into bursts of 1–8 words, the way a model's tokens reach the browser. */
export function burstChunks(text: string, seed = 7) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const words = text.split(/(?<=\s)/);
  const chunks: { delay: number; text: string }[] = [];
  for (let i = 0; i < words.length; ) {
    const size = 1 + Math.floor(rand() * 8);
    chunks.push({ delay: 30 + rand() * 230, text: words.slice(i, i + size).join("") });
    i += size;
  }
  return chunks;
}

export const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("aborted", "AbortError"));
    });
  });
