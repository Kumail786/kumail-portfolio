import { profile } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  return (
    <section id="contact" className="bg-signal">
      <div className="shell py-20 sm:py-28">
        <h2 className="display max-w-5xl text-[clamp(3rem,7.4vw,7rem)]">Have an AI product that needs to hold up?</h2>
        <p className="mt-6 max-w-2xl text-lg sm:text-xl">
          I&rsquo;m open to remote senior AI engineering roles. Email is the fastest way to reach me.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="link text-[clamp(1.25rem,3.4vw,2.5rem)] font-bold tracking-tight break-all"
          >
            {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-t-2 border-ink pt-6">
          <p>
            {profile.location}. {profile.availability}.
          </p>
          <p className="flex gap-6">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link py-1 font-bold">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="link py-1 font-bold">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
