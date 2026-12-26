import { education, skillGroups } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="bg-mist py-20 sm:py-28">
      <div className="shell">
        <h2 className="display text-5xl sm:text-7xl">From demo to dependable product</h2>
        <div className="mt-10 grid gap-x-14 gap-y-6 text-lg md:grid-cols-2">
          <p>
            I work on customer-support agents, AI estimating tools, and the safety, cost and reliability layers behind them.
            I measure before I ship, so teams know an AI change helps before customers see it.
          </p>
          <p>
            I&rsquo;m the most senior engineer on my current team and work remotely with US and European companies. I
            also build the product around the AI: web and mobile apps, the backend and the cloud setup on AWS.
          </p>
        </div>

        <h3 className="display mt-16 text-3xl">What I work with</h3>
        <dl className="mt-6 grid gap-x-14 md:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.title} className="border-t border-steel py-4">
              <dt className="font-bold">{g.title}</dt>
              <dd className="text-steel">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h3 className="display mt-12 text-3xl">Education</h3>
        <p className="mt-4 max-w-3xl">
          <strong>{education.degree}</strong>, {education.school}, {education.period}. {education.project}
        </p>
      </div>
    </section>
  );
}
