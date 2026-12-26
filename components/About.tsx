"use client";

import { Reveal, SectionHeading } from "./ui";
import { education, openSource } from "@/lib/data";
import { GraduationCap, Code2 } from "lucide-react";

const paragraphs = [
  "I'm a senior AI engineer with 7 years of building software products. I take AI from impressive demo to dependable product: customer-support agents, AI estimating tools, and the safety, cost and reliability layers behind them.",
  "I measure before I ship, so teams know an AI change helps before customers see it. At BetterFuture Labs I rebuilt a support agent and tested it on 2,745 real past conversations before launch. Conversations resolved without a human handoff rose from 76% to 96%.",
  "I'm the most senior engineer on my current team and work remotely with US and European companies. I also build the product around the AI: web and mobile apps, the backend and the cloud setup on AWS.",
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About"
          title="From demo to dependable product."
        />
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-base leading-relaxed text-muted sm:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="space-y-4">
            <Reveal>
              <div className="card-glow glass rounded-2xl p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <GraduationCap size={20} />
                  </div>
                  <h3 className="font-semibold">Education</h3>
                </div>
                <p className="font-medium">{education.degree}</p>
                <p className="text-sm text-muted">{education.school}</p>
                <p className="mt-1 text-xs text-muted">{education.period}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted">{education.project}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-glow glass rounded-2xl p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-2/10 text-accent-2">
                    <Code2 size={20} />
                  </div>
                  <h3 className="font-semibold">Open source</h3>
                </div>
                <ul className="space-y-3">
                  {openSource.map((o) => (
                    <li key={o.name}>
                      {o.href ? (
                        <a href={o.href} target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-accent">
                          {o.name}
                        </a>
                      ) : (
                        <p className="text-sm font-medium">{o.name}</p>
                      )}
                      <p className="text-xs leading-relaxed text-muted">{o.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
