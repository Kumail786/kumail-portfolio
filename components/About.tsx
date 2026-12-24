"use client";

import { Reveal, SectionHeading } from "./ui";
import { education, openSource } from "@/lib/data";
import { GraduationCap, Code2 } from "lucide-react";

const paragraphs = [
  "I'm a senior AI engineer with 7 years in software. I build production LLM agents and the systems around them: multi-agent orchestration, tool calling, RAG, guardrails and replay-based evaluation on AWS Bedrock (Claude), AG2 and LangGraph.",
  "I measure before I ship. At BetterFuture Labs, a replay of 2,745 real conversations gated the launch of a customer-support agent whose self-resolution rate rose from 76% to 96%. I'm the most senior engineer on the development team there.",
  "I also do the full-stack work around the AI: Python (FastAPI), TypeScript and Next.js on AWS, infrastructure in CDK, and CI/CD with migration-gated deploys. Before that I built iOS and Android features for a resale app with 10K+ active customers.",
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About"
          title="Agents that ship, measured first."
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
                  <h3 className="font-semibold">Open source & research</h3>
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
