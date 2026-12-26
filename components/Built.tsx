import type { Project } from "@/lib/data";

/** "What I built", folded away. Native disclosure, so it works without JavaScript. */
export function Built({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <details className={`mt-5 border-t ${dark ? "border-steel" : "border-line"}`}>
      <summary className="flex items-center justify-between gap-4 py-3 font-bold hover:underline">
        <span>
          What I built<span className="sr-only"> on {p.name}</span>
        </span>
        <svg viewBox="0 0 16 16" className="size-4 shrink-0" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M1 8h14" />
          <path className="pm-v" d="M8 1v14" />
        </svg>
      </summary>
      <div className="pb-4 text-base">
        <p>{p.role}</p>
        <ul className="mt-3 list-[square] space-y-1.5 pl-5">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {p.stack.length > 0 && <p className={`mt-3 ${dark ? "text-haze" : "text-steel"}`}>{p.stack.join(", ")}</p>}
      </div>
    </details>
  );
}

export function Links({ p }: { p: Project }) {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-1">
      {p.links?.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link py-1 font-bold">
          {l.label === "GitHub" ? (p.links!.length > 1 ? "Code" : "Code and full results") : `Visit ${l.label}`}
          <span className="sr-only"> for {p.name} (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}
