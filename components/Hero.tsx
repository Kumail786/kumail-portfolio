import { profile } from "@/lib/data";
import { DotGrid } from "./DotGrid";
import { Retest } from "./Retest";

export function Hero() {
  return (
    <section id="top" className="bg-signal">
      <div className="shell grid items-center gap-x-14 gap-y-10 pt-10 pb-12 lg:min-h-[calc(100svh-3.75rem)] lg:grid-cols-[1fr_1.02fr] lg:py-10">
        <div>
          <h1 className="display text-[clamp(3rem,min(7vw,12.2svh),6.3rem)]">
            I build AI agents, then <span className="whitespace-nowrap">crash-test</span> them before your customers do.
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg sm:text-xl">
            I&rsquo;m {profile.name}, a senior AI engineer with {profile.yearsExperience} years in software. I take AI
            from impressive demo to dependable product, and I measure before I ship.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#work" className="bg-ink px-6 py-3.5 font-bold text-white hover:bg-ink-2">
              See the work
            </a>
            <a href={`mailto:${profile.email}`} className="link py-2 font-bold">
              Email me
            </a>
          </div>
        </div>

        <figure>
          <Retest
            onLoad
            tone="signal"
            oldSide={{ name: "Old agent", big: "654", small: "handed to staff. 76% resolved without a human." }}
            newSide={{ name: "Rebuilt agent", big: "98", small: "handed to staff. 96% resolved without a human." }}
          >
            <DotGrid
              cols={61}
              rows={45}
              before={654}
              after={98}
              fresh={36}
              tone="signal"
              label="2,745 dots, one for each real past conversation. With the old agent 654 were handed to staff. With the rebuilt agent, 98 were."
            />
          </Retest>
          <figcaption className="mt-4 text-[0.9375rem]">
            A real pre-launch test: 2,745 past customer-support conversations, one dot each. Red dots had to be handed
            to a person. Dot positions are illustrative; the counts are real.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
