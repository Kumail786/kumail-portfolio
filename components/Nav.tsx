"use client";

import { useEffect, useState } from "react";
import { Target } from "./Target";

const links = [
  { id: "work", label: "Work" },
  { id: "tests", label: "Tests" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

export function Nav() {
  const [here, setHere] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-signal">
      <nav aria-label="Main" className="shell flex h-15 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 py-2 font-bold">
          <Target className="roll size-8" />
          <span className="sr-only sm:not-sr-only">Kumail Raza</span>
        </a>
        <div className="flex items-center gap-0.5 text-[0.9375rem] font-medium sm:gap-3">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={here === l.id ? "location" : undefined}
              className={`px-2 py-3 underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-[3px] ${
                { about: "max-[27rem]:hidden", experience: "max-[22.4rem]:hidden" }[l.id] ?? ""
              }`}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="ml-1 bg-ink px-3.5 py-2.5 font-bold text-signal hover:bg-ink-2 sm:px-5">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
