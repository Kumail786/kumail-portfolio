import Image, { type StaticImageData } from "next/image";
import { projects, type Project } from "@/lib/data";
import caseyShot from "@/public/work/casey.webp";
import pqShot from "@/public/work/pqcheckup.webp";
import qoveShot from "@/public/work/qove.webp";
import waveEstimate from "@/public/work/wave-estimate.webp";
import waveSketch from "@/public/work/wave-sketch.webp";
import { Built, Links } from "./Built";
import { Diagram } from "./Diagrams";

const get = (slug: string) => projects.find((p) => p.slug === slug) as Project;

function Shot({ src, alt, href, sizes }: { src: StaticImageData; alt: string; href: string; sizes: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="shot block overflow-hidden border-2 border-ink">
      <Image src={src} alt={alt} sizes={sizes} className="block w-full" />
      <span className="sr-only"> (opens the live site in a new tab)</span>
    </a>
  );
}

export function Work() {
  const wave = get("wave");
  const live = [
    { p: get("pqcheckup"), src: pqShot, alt: "pqcheckup.com home page: a box to check a website, next to a sample result graded A" },
    { p: get("qove"), src: qoveShot, alt: "qove.ai home page: self-healing tests made from real user journeys" },
    { p: get("casey"), src: caseyShot, alt: "usecasey.com home page: AI agents for insurance and legal investigations" },
  ];
  const closed = ["acttov", "dextruss", "clea", "arcade"].map(get);

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="shell">
        <h2 className="display text-5xl sm:text-7xl">Products you can open today</h2>

        <article className="mt-12">
          <div className="grid gap-6 md:grid-cols-2">
            <Shot
              href="https://buildwithwave.com"
              src={waveEstimate}
              sizes="(min-width: 48rem) 39rem, 100vw"
              alt="Wave sample job: a chat about a water leak on the left, the finished line-item estimate on the right"
            />
            <Shot
              href="https://buildwithwave.com"
              src={waveSketch}
              sizes="(min-width: 48rem) 39rem, 100vw"
              alt="Wave sample job: a measured floor plan of five rooms made from a phone scan"
            />
          </div>
          <div className="mt-7 grid gap-x-14 gap-y-4 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h3 className="display text-4xl sm:text-5xl">{wave.name}</h3>
              <p className="mt-2 text-lg font-medium">{wave.tagline}</p>
              <p className="text-steel">{wave.status}</p>
            </div>
            <div>
              <p className="text-lg">{wave.blurb}</p>
              <div className="mt-3">
                <Links p={wave} />
              </div>
              <Built p={wave} />
            </div>
          </div>
        </article>

        <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {live.map(({ p, src, alt }) => (
            <article key={p.slug}>
              <Shot href={p.links![0].href} src={src} alt={alt} sizes="(min-width: 48rem) 26rem, 100vw" />
              <h3 className="display mt-5 text-3xl">{p.name}</h3>
              <p className="mt-1 font-medium">{p.tagline}</p>
              <p className="text-steel">{p.status}</p>
              <p className="mt-3">{p.blurb}</p>
              <div className="mt-3">
                <Links p={p} />
              </div>
              <Built p={p} />
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-[0.9375rem] text-steel">
          Screenshots are from each product&rsquo;s public website, December 2026. The Wave screens show its sample job. Wave, Qove and Casey belong to
          BetterFuture Labs, where I work.
        </p>

        <div className="mt-24 border-t-2 border-ink pt-10">
          <h2 className="display text-5xl sm:text-7xl">Private products</h2>
          <p className="mt-4 max-w-2xl text-lg">
            These run behind a login, so I can&rsquo;t show their screens. The drawings show how each one works.
          </p>
          <div className="mt-12 grid gap-x-14 gap-y-16 lg:grid-cols-2">
            {closed.map((p) => (
              <article key={p.slug}>
                <Diagram slug={p.slug} />
                <h3 className="display mt-6 text-4xl">{p.name}</h3>
                <p className="mt-1 text-lg font-medium">{p.tagline}</p>
                <p className="text-steel">{p.status}</p>
                <p className="mt-3">{p.blurb}</p>
                <Built p={p} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
