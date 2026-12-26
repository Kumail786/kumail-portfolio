import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Tests } from "@/components/Tests";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-60 bg-ink p-4 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Tests />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  );
}
