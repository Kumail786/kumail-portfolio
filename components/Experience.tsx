import { experience } from "@/lib/data";

export function Experience() {
  const main = experience.filter((j) => j.points.length > 0);
  const early = experience.filter((j) => j.points.length === 0);
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="shell">
        <h2 className="display text-5xl sm:text-7xl">Experience</h2>
        <ol className="mt-12">
          {main.map((j) => (
            <li key={j.company} className="grid gap-x-14 gap-y-4 border-t-2 border-ink py-8 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="display text-3xl">{j.company}</h3>
                <p className="mt-1 font-medium">{j.role}</p>
                <p className="text-steel">
                  {j.period}, {j.location.toLowerCase()}
                </p>
              </div>
              <ul className="max-w-3xl space-y-3">
                {j.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className="grid gap-x-14 gap-y-4 border-t-2 border-ink py-8 md:grid-cols-[1fr_2fr]">
            <h3 className="display text-3xl">Earlier</h3>
            <ul className="space-y-2">
              {early.map((j) => (
                <li key={j.company}>
                  <strong>{j.company}</strong>, {j.role}, <span className="text-steel">{j.period}</span>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
