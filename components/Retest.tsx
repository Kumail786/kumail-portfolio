"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type View = "auto" | "old" | "new";
type Side = { name: string; big: string; small: string };

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Two buttons that switch a DotGrid between the old and the new agent.
 * The hero (`onLoad`) plays by itself in CSS. Others play when scrolled to.
 */
export function Retest({
  oldSide,
  newSide,
  onLoad = false,
  tone,
  children,
}: {
  oldSide: Side;
  newSide: Side;
  onLoad?: boolean;
  tone: "signal" | "ink";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>(onLoad ? "auto" : "new");

  useEffect(() => {
    const el = ref.current;
    if (onLoad || !el || calm()) return;
    let armed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && !armed) {
          armed = true;
          setView("old");
        } else if (e.intersectionRatio > 0.6) {
          if (armed) timer = setTimeout(() => setView("new"), 700);
          io.disconnect();
        }
      },
      { threshold: [0, 0.65] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [onLoad]);

  const on = tone === "signal" ? "bg-ink text-white" : "bg-signal text-ink";
  const off = tone === "signal" ? "hover:bg-ink/10" : "hover:bg-white/10";

  return (
    <div ref={ref} className="retest" data-view={view}>
      {children}
      <div className="mt-5 grid grid-cols-2 border-2 border-current" role="group" aria-label="Compare the two agents">
        {([["old", oldSide], ["new", newSide]] as const).map(([k, s]) => {
          const active = k === "old" ? view === "old" : view !== "old";
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setView(k)}
              className={`cursor-pointer px-4 py-3 text-left transition-colors ${active ? on : off}`}
            >
              <span className="block text-sm font-medium">{s.name}</span>
              <span className="display block py-1 text-4xl tabular-nums sm:text-5xl">{s.big}</span>
              <span className="block text-sm leading-snug">{s.small}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
