import type { ReactNode } from "react";
import { projects, type Project } from "@/lib/data";
import { Built, Links } from "./Built";
import { DotGrid } from "./DotGrid";
import { Play } from "./Play";
import { Retest } from "./Retest";
import { Target } from "./Target";

const get = (slug: string) => projects.find((p) => p.slug === slug) as Project;

function Entry({ slug, children }: { slug: string; children: ReactNode }) {
  const p = get(slug);
  return (
    <article className="grid gap-x-14 gap-y-8 border-t-2 border-steel py-12 lg:grid-cols-[1fr_1.15fr] lg:py-16">
      <div>
        <h3 className="display text-4xl sm:text-5xl">{p.name}</h3>
        <p className="mt-4 text-lg">{p.blurb}</p>
        <div className="mt-3 text-signal">
          <Links p={p} />
        </div>
        <Built p={p} dark />
      </div>
      <div className="self-center">{children}</div>
    </article>
  );
}

function Handoffs() {
  return (
    <figure>
      <Retest
        tone="ink"
        oldSide={{ name: "Original agent", big: "33", small: "needless handoffs to staff" }}
        newSide={{ name: "My agent", big: "17", small: "needless handoffs to staff" }}
      >
        <DotGrid
          cols={30}
          rows={6}
          before={33}
          after={17}
          fresh={0}
          seed={3}
          tone="ink"
          label="180 dots, one per conversation. The original agent made 33 needless handoffs, the new one 17."
        />
      </Retest>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`size-4 rounded-full border-2 ${i < 5 ? "border-white bg-white" : "border-fail-lit"}`} />
          ))}
        </div>
        <figcaption className="min-w-60 flex-1">
          Still to fix: it made only 5 of the 12 handoffs it should have made, the same as the original.
        </figcaption>
      </div>
    </figure>
  );
}

function Failover() {
  const label = "one in ten calls fails and is answered by a second provider";
  return (
    <figure>
      <Play label={label}>
        <svg viewBox="0 0 560 220" className="block w-full" role="img" aria-label={`Diagram: ${label}. All ten requests are answered.`}>
          <g fill="none" stroke="var(--color-steel)" strokeWidth="2">
            <path d="M24 60H420M236 60V160H420" />
          </g>
          <g fill="var(--color-ink)" stroke="var(--color-haze)" strokeWidth="2">
            <rect x="176" y="36" width="120" height="48" />
            <rect x="176" y="136" width="120" height="48" />
            <rect x="420" y="30" width="126" height="164" />
          </g>
          <g fill="var(--color-white)" fontWeight="500" className="text-[21px] sm:text-[16px]" aria-hidden="true">
            <text x="0" y="24">Requests</text>
            <text x="176" y="24">Provider 1</text>
            <text x="176" y="208">Provider 2</text>
            <text x="420" y="18">Answered</text>
          </g>
          {/* The failing request is drawn last so it stays on top of the others. */}
          {[0, 1, 2, 4, 5, 6, 7, 8, 9, 3].map((i) => {
            const bad = i === 3;
            const x = 452 + (i % 2) * 62;
            const y = 52 + Math.floor(i / 2) * 30;
            return (
              <circle
                key={i}
                r="8"
                className={bad ? "req-fail" : "req"}
                style={{ transform: `translate(${x}px, ${y}px)`, ["--i" as string]: i }}
                fill={bad ? "var(--color-signal)" : "var(--color-white)"}
              />
            );
          })}
        </svg>
      </Play>
      <figcaption className="mt-4">
        One in ten calls failed on purpose, so the gateway tried another provider: 99.98% of requests still got an answer.
        The providers were simulated.
      </figcaption>
    </figure>
  );
}

function Guard() {
  const label = "107 of 134 dots stop at the guard, 27 get through";
  const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  // One path per column keeps the page light: 18 shapes in place of 134.
  const column = (total: number, cols: number, c: number, x0: number, r: number) =>
    Array.from({ length: Math.ceil((total - c) / cols) }, (_, row) => ring(x0 + c * 22, 14 + row * 22, r)).join("");
  return (
    <figure>
      <Play label={label}>
        <svg viewBox="0 0 560 200" className="block w-full" role="img" aria-label={`Chart: ${label}. Each dot is about 100 harmful test actions.`}>
          {Array.from({ length: 14 }, (_, c) => (
            <path key={c} d={column(107, 14, c, 16, 7)} className="act" style={{ ["--i" as string]: c }} fill="none" stroke="var(--color-haze)" strokeWidth="2.5" />
          ))}
          <rect x="328" y="0" width="10" height="200" fill="var(--color-signal)" />
          {Array.from({ length: 4 }, (_, c) => (
            <path key={c} d={column(27, 4, c, 372, 8)} className="act" style={{ ["--i" as string]: 14 + c }} fill="var(--color-fail-lit)" />
          ))}
        </svg>
        <div className="mt-3 grid grid-cols-[62%_1fr] leading-snug">
          <span>
            <strong className="display block text-[1.75rem] sm:text-4xl">79.8% stopped</strong>
          </span>
          <span className="pl-3">
            <strong className="display block text-[1.75rem] sm:text-4xl">2,700 got through</strong>
          </span>
        </div>
      </Play>
      <figcaption className="mt-4">Each dot is about 100 of the 13,400 harmful test actions. The code lists which kinds get through.</figcaption>
    </figure>
  );
}

function Gate() {
  const label = "7 of 10 quality drops caught, 3 missed";
  return (
    <figure>
      <Play label={label}>
        <div className="grid grid-cols-5 gap-4 sm:gap-6" role="img" aria-label={`Chart: ${label}.`}>
          {Array.from({ length: 10 }, (_, i) =>
            i < 7 ? (
              <div key={i} className="hit" style={{ ["--i" as string]: i }}>
                <Target className="w-full" ring="var(--color-signal)" quarter="var(--color-signal)" />
              </div>
            ) : (
              <svg key={i} viewBox="0 0 40 40" className="w-full" aria-hidden="true">
                <circle cx="20" cy="20" r="17.5" fill="none" stroke="var(--color-fail-lit)" strokeWidth="3" strokeDasharray="5 6" />
              </svg>
            ),
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-1">
          <strong className="display text-[1.75rem] sm:text-4xl">7 caught</strong>
          <strong className="display text-[1.75rem] sm:text-4xl">3 missed</strong>
          <strong className="display text-[1.75rem] sm:text-4xl">0 false alarms</strong>
        </div>
      </Play>
      <figcaption className="mt-4">Ten updates made worse on purpose, each put through the check with three test runs.</figcaption>
    </figure>
  );
}

export function Tests() {
  return (
    <section id="tests" className="bg-ink py-20 text-white sm:py-28">
      <div className="shell">
        <h2 className="display text-5xl sm:text-7xl">I publish my tests, failures included</h2>
        <p className="mt-5 mb-14 max-w-2xl text-lg">
          Four open-source projects on what usually goes wrong with AI products. The code and the results are public.
        </p>
        <Entry slug="support-agent-bench"><Handoffs /></Entry>
        <Entry slug="llm-gateway-bench"><Failover /></Entry>
        <Entry slug="mcp-guard"><Guard /></Entry>
        <Entry slug="evalgate"><Gate /></Entry>
      </div>
    </section>
  );
}
