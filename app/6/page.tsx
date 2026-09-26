import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Phosphor /6 — Anas Khouaja",
};

const bootLines = [
  "ANAS-BIOS v5.0 — 2026 EDITION",
  "MEMORY CHECK ............. 640K OK",
  "DETECTING ENGINEER ....... FOUND",
  "LOADING PROFILE .......... DONE",
];

export default function PhosphorPage() {
  return (
    <div
      id="top"
      className="font-vt323 min-h-screen bg-[#030A04] text-lg leading-relaxed text-[#35E65D] selection:bg-[#35E65D]/30 sm:text-xl"
    >
      {/* CRT overlays */}
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-40" aria-hidden />
      <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />

      <div className="relative mx-auto max-w-4xl px-5 pb-28 pt-6 sm:px-8">
        {/* Header */}
        <header className="phosphor flex flex-wrap items-center justify-between gap-3 border border-[#0F3317] px-4 py-2">
          <Link href="#top" className="tracking-widest text-[#A8FFC2]">
            ▓ ANAS KHOUAJA — SYSTEM CONSOLE
          </Link>
          <nav className="flex gap-4 text-base sm:text-lg">
            <a href="#projects" className="transition-colors hover:text-[#A8FFC2]">
              [F1] WORK
            </a>
            <a href="#about" className="transition-colors hover:text-[#A8FFC2]">
              [F2] PROFILE
            </a>
            <a href="#contact" className="transition-colors hover:text-[#A8FFC2]">
              [F3] CONTACT
            </a>
          </nav>
        </header>

        {/* Boot sequence + hero */}
        <section className="phosphor mt-10">
          <div className="space-y-1 text-[#1E9E46]">
            {bootLines.map((line, i) => (
              <p
                key={line}
                className="boot-line"
                style={{ animationDelay: `${i * 0.35}s` }}
              >
                {line}
              </p>
            ))}
          </div>
          <div
            className="boot-line mt-8 grid gap-8 sm:grid-cols-[1.4fr_1fr] sm:items-center"
            style={{ animationDelay: "1.5s" }}
          >
            <div>
              <h1 className="phosphor-bright text-6xl leading-none text-[#A8FFC2] sm:text-7xl">
                ANAS
                <br />
                KHOUAJA
              </h1>
              <p className="mt-4 text-2xl">
                &gt; SOFTWARE ENGINEER — FULL STACK
              </p>
              <p className="mt-3 max-w-md text-[#1E9E46]">
                {profile.tagline.toUpperCase()}
              </p>
              <p className="mt-6">
                &gt; READY<span className="blink text-[#A8FFC2]">█</span>
              </p>
            </div>
            <figure className="w-48 sm:w-56 sm:justify-self-end">
              <figcaption className="mb-2 text-base text-[#1E9E46]">
                [VIDEO FEED 01]
              </figcaption>
              <Image
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                width={448}
                height={448}
                priority
                className="border border-[#0F3317] grayscale sepia hue-rotate-60 saturate-[1.8] brightness-[0.95] contrast-[1.05]"
              />
            </figure>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="phosphor mt-16 scroll-mt-6">
          <h2 className="border-b border-[#0F3317] pb-2 text-2xl tracking-widest text-[#A8FFC2]">
            &gt; RUN PROJECTS.EXE
          </h2>
          <ol className="mt-6 space-y-7">
            {projects.map((project, i) => (
              <li key={project.id}>
                <div className="flex items-baseline">
                  <span className="text-[#1E9E46]">
                    [{String(i + 1).padStart(3, "0")}]
                  </span>
                  <span className="mx-3 text-2xl text-[#A8FFC2]">
                    {project.name.toUpperCase()}
                  </span>
                  <span
                    className="mx-1 mb-1.5 flex-1 border-b border-dotted border-[#1E7A38]"
                    aria-hidden
                  />
                  <span className="text-[#1E9E46]">{project.year}</span>
                </div>
                <p className="mt-1 max-w-2xl text-[#2BC554]">
                  {project.description}
                </p>
                <p className="mt-1 text-base text-[#1E9E46]">
                  SYS: {project.stack.join(" + ").toUpperCase()}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* About */}
        <section id="about" className="phosphor mt-16 scroll-mt-6">
          <h2 className="border-b border-[#0F3317] pb-2 text-2xl tracking-widest text-[#A8FFC2]">
            &gt; TYPE PROFILE.TXT
          </h2>
          <p className="mt-6 max-w-2xl text-[#2BC554]">{profile.bio}</p>
          <p className="mt-8 text-[#1E9E46]">MODULES LOADED:</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
            {skills.map((skill) => (
              <li key={skill}>
                <span className="text-[#1E9E46]">■ </span>
                {skill.toUpperCase()}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="phosphor mt-16 scroll-mt-6">
          <h2 className="border-b border-[#0F3317] pb-2 text-2xl tracking-widest text-[#A8FFC2]">
            &gt; OPEN CHANNEL
          </h2>
          <p className="mt-6 text-[#1E9E46]">
            TRANSMISSION LINES OPEN FOR PROJECTS, COLLABORATIONS AND GOOD
            SOFTWARE TALK.
          </p>
          <p className="mt-6 break-all text-2xl sm:text-3xl">
            <a
              href={`mailto:${profile.email}`}
              className="phosphor-bright text-[#A8FFC2] underline decoration-[#1E7A38] underline-offset-8 transition-colors hover:decoration-[#A8FFC2]"
            >
              {profile.email.toUpperCase()}
            </a>
          </p>
          <p className="mt-4 text-[#2BC554]">
            <a
              href={profile.github}
              className="transition-colors hover:text-[#A8FFC2]"
            >
              GITHUB.COM/{profile.githubHandle.toUpperCase()}
            </a>
          </p>
        </section>

        {/* Footer */}
        <footer className="phosphor mt-16 border-t border-[#0F3317] pt-4 text-base text-[#1E9E46]">
          <p>SESSION ENDED — 0 ERRORS — © 2026 ANAS KHOUAJA</p>
        </footer>
      </div>

      <VariantSwitcher current="6" />
    </div>
  );
}
