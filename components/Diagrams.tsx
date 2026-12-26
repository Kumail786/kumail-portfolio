import type { ReactNode } from "react";

type Node = { t: string; s?: string; tone?: "ink" | "signal" | "fail" };

const tones = {
  plain: "bg-white border-ink",
  ink: "bg-ink text-white border-ink",
  signal: "bg-signal border-ink",
  fail: "bg-white border-fail text-fail border-dashed",
};

function Box({ t, s, tone }: Node) {
  return (
    <div className={`border-2 px-1.5 py-2 text-center text-sm leading-tight sm:px-3 sm:text-[0.9375rem] ${tones[tone ?? "plain"]}`}>
      <strong className="block">{t}</strong>
      {s && <span className="mt-0.5 block text-[0.8125rem] sm:text-sm">{s}</span>}
    </div>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 28 12" className="my-2.5 w-7 shrink-0 rotate-90 self-center sm:my-0 sm:w-8 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M0 6h26M21 1l5 5-5 5" />
  </svg>
);

/** Groups of boxes joined by arrows: left to right, or top to bottom on a phone. */
function Flow({ cols, note }: { cols: Node[][]; note?: ReactNode }) {
  return (
    <figure className="flex min-h-72 flex-col bg-mist p-4 sm:p-6">
      <figcaption className="text-sm text-steel">Diagram, not a screenshot</figcaption>
      <div className="my-auto flex flex-col py-5 sm:flex-row sm:items-center sm:gap-3">
        {cols.map((c, i) => (
          <div key={i} className="contents">
            {i > 0 && <Arrow />}
            <div className="flex min-w-0 gap-2 *:flex-1 sm:grid sm:flex-1 sm:gap-2.5">
              {c.map((n) => (
                <Box key={n.t} {...n} />
              ))}
            </div>
          </div>
        ))}
      </div>
      {note && <p className="text-[0.9375rem]">{note}</p>}
    </figure>
  );
}

export function Diagram({ slug }: { slug: string }) {
  switch (slug) {
    case "acttov":
      return (
        <Flow
          cols={[
            [{ t: "2,745 past conversations" }],
            [{ t: "Old agent", s: "76% resolved" }, { t: "Rebuilt agent", s: "96% resolved", tone: "signal" }],
            [{ t: "Launch", s: "only after the test", tone: "ink" }],
          ]}
          note="Both agents answer the same conversations, so the results can be compared one by one."
        />
      );
    case "dextruss":
      return (
        <Flow
          cols={[
            [
              { t: "Company A", s: "own sign-in" },
              { t: "Company B", s: "own sign-in" },
              { t: "Company C", s: "own sign-in" },
            ],
            [{ t: "One AI platform", tone: "signal" }],
            [
              { t: "A’s data", tone: "ink" },
              { t: "B’s data", tone: "ink" },
              { t: "C’s data", tone: "ink" },
            ],
          ]}
          note="One system serves every company, and each company’s data is kept separate."
        />
      );
    case "clea":
      return (
        <Flow
          cols={[
            [{ t: "Text" }, { t: "Voice" }, { t: "Image" }, { t: "PDF" }],
            [{ t: "AI interviewer", s: "asks and listens", tone: "signal" }],
            [{ t: "Research team", tone: "ink" }],
          ]}
          note="People answer in whatever form suits them, and the interview keeps going."
        />
      );
    default:
      return (
        <Flow
          cols={[
            [{ t: "Research team", s: "one live document" }],
            [{ t: "Router", s: "tracks spend", tone: "signal" }],
            [{ t: "AI provider 1", s: "down", tone: "fail" }, { t: "AI provider 2", s: "takes over", tone: "ink" }],
          ]}
          note="If one AI provider fails, the next one answers."
        />
      );
  }
}
