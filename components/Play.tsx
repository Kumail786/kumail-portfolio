"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Plays the chart inside it once when scrolled to, with a button to run it again. */
export function Play({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"wait" | "go" | undefined>();
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false;
    const io = new IntersectionObserver(
      ([e]) => {
        setCanPlay(true);
        if (!e.isIntersecting && !armed) {
          armed = true;
          setState("wait");
        } else if (e.intersectionRatio > 0.6) {
          if (armed) setState("go");
          io.disconnect();
        }
      },
      { threshold: [0, 0.65] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const again = () => {
    setState("wait");
    requestAnimationFrame(() => requestAnimationFrame(() => setState("go")));
  };

  return (
    <div ref={ref} className="play" data-play={state}>
      {children}
      <button
        type="button"
        onClick={again}
        aria-label={`Run it again: ${label}`}
        className={`link mt-3 cursor-pointer py-1 text-sm font-medium text-haze hover:text-white ${canPlay ? "" : "invisible"}`}
      >
        Run it again
      </button>
    </div>
  );
}
