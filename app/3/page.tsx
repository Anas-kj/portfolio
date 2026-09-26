import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { navItems, profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Caravan /3 — Anas Khouaja",
};

function Star({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-block leading-none ${className}`}>
      ✦
    </span>
  );
}

export default function CaravanPage() {
  return (
    <div
      id="top"
      className="font-albert min-h-screen bg-[#F6F1E6] text-[#1E2B5E] selection:bg-[#D99A2B]/30"
    >
      {/* Woven band */}
      <div className="caravan-band h-2" aria-hidden />

      {/* Navbar */}
      <header className="border-b border-[#1E2B5E]/15">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-6 sm:flex-row sm:justify-between">
          <Link href="#top" className="font-fraunces text-2xl font-semibold">
            Anas <span className="italic text-[#A93F2E]">Khouaja</span>
          </Link>
          <nav className="flex items-center gap-7">
            {navItems.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#1E2B5E]/70 transition-colors hover:text-[#A93F2E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-16 text-center sm:pt-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D99A2B]">
          <Star className="mr-2" />
          Software Engineer
          <Star className="ml-2" />
        </p>
        <h1 className="font-fraunces mt-6 text-4xl font-medium leading-[1.15] sm:text-6xl">
          Building roads between{" "}
          <em className="italic text-[#A93F2E]">people</em> and{" "}
          <em className="italic text-[#A93F2E]">technology</em>.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#1E2B5E]/75">
          {profile.tagline} From language platforms for the Silk Road&apos;s
          mother tongues to tools that help people find mentors and move goods.
        </p>
        <div className="mx-auto mt-12 w-56 sm:w-64">
          <Image
            src={profile.image}
            alt={`Portrait of ${profile.name}`}
            width={512}
            height={512}
            priority
            className="rounded-t-[999px] border-4 border-double border-[#1E2B5E]/40 sepia-[0.2]"
          />
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-[#1E2B5E]/50">
            {profile.name}
          </p>
        </div>
      </section>

      {/* Projects — the route */}
      <section id="projects" className="scroll-mt-8 border-t border-[#1E2B5E]/15 bg-[#F1EADA]">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="font-fraunces text-center text-3xl font-medium sm:text-4xl">
            The route so far
          </h2>
          <p className="mt-3 text-center text-sm uppercase tracking-[0.25em] text-[#D99A2B]">
            six stops <Star className="mx-1" /> six products
          </p>
          <ol className="relative mt-14 space-y-12 border-l border-[#1E2B5E]/25 pl-8 sm:pl-10">
            {projects.map((project) => (
              <li key={project.id} className="relative">
                <span
                  className="absolute -left-[44px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#F1EADA] text-[#A93F2E] sm:-left-[52px]"
                  aria-hidden
                >
                  ✦
                </span>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h3 className="font-fraunces text-2xl font-medium">
                    {project.name}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#1E2B5E]/50">
                    {project.year}
                  </span>
                </div>
                <p className="mt-2 max-w-xl leading-relaxed text-[#1E2B5E]/75">
                  {project.description}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.15em] text-[#D99A2B]">
                  {project.stack.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-8 border-t border-[#1E2B5E]/15">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-fraunces text-3xl font-medium">
              About the traveler
            </h2>
            <p className="mt-6 leading-relaxed text-[#1E2B5E]/80">
              {profile.bio}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-[#D99A2B]">
              Carried in the pack
            </h3>
            <ul className="mt-5 space-y-2.5">
              {skills.map((skill) => (
                <li key={skill} className="flex items-baseline gap-3 text-sm">
                  <Star className="text-[10px] text-[#A93F2E]" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-8 border-t border-[#1E2B5E]/15 bg-[#F1EADA]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D99A2B]">
            <Star className="mr-2" />
            Send word
            <Star className="ml-2" />
          </p>
          <h2 className="font-fraunces mt-5 text-3xl font-medium sm:text-5xl">
            Every good project starts
            <br />
            with a <em className="italic text-[#A93F2E]">letter</em>.
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="font-fraunces mt-8 inline-block break-all text-xl italic text-[#1E2B5E] underline decoration-[#D99A2B] decoration-2 underline-offset-8 transition-colors hover:text-[#A93F2E] sm:text-2xl"
          >
            {profile.email}
          </a>
          <p className="mt-6 text-sm text-[#1E2B5E]/60">
            or find my work on{" "}
            <a
              href={profile.github}
              className="underline decoration-[#1E2B5E]/30 underline-offset-4 transition-colors hover:text-[#A93F2E]"
            >
              GitHub
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-xs uppercase tracking-[0.25em] text-[#1E2B5E]/50">
          © 2026 {profile.name} <Star className="mx-2 text-[#D99A2B]" /> built
          with Next.js
        </div>
        <div className="caravan-band h-2" aria-hidden />
      </footer>

      <VariantSwitcher current="3" />
    </div>
  );
}
