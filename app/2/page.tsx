import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terminal /2 — Anas Khouaja",
};

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-medium">
      <span className="text-[#6BDD8D]">anas@portfolio</span>
      <span className="text-[#6E7F6E]">:</span>
      <span className="text-[#7BAEE0]">~</span>
      <span className="text-[#6E7F6E]">$ </span>
      <span className="text-[#E8F0E8]">{children}</span>
    </p>
  );
}

export default function TerminalPage() {
  return (
    <div
      id="top"
      className="font-jetbrains min-h-screen bg-[#080B08] px-3 py-6 text-[15px] leading-relaxed text-[#D6E2D6] selection:bg-[#6BDD8D]/25 sm:px-6 sm:py-10"
    >
      <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-[#223024] bg-[#0C100D] shadow-2xl shadow-black/60">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-[#223024] bg-[#101510] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#F26D6D]" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-[#FFB454]" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-[#6BDD8D]" aria-hidden />
          <p className="ml-3 flex-1 truncate text-center text-xs text-[#6E7F6E]">
            anas@portfolio: ~ — zsh
          </p>
          <nav className="hidden gap-3 text-xs sm:flex">
            {["projects", "about", "contact"].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="text-[#6E7F6E] transition-colors hover:text-[#6BDD8D]"
              >
                [{section}]
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-12 px-5 py-8 sm:px-8">
          {/* Hero */}
          <section className="space-y-4">
            <Prompt>whoami</Prompt>
            <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[#F2F8F2] sm:text-5xl">
                  {profile.name}
                </h1>
                <p className="mt-2 text-[#FFB454]">
                  {profile.role.toLowerCase()} — full-stack, AI-curious
                </p>
                <p className="mt-4 max-w-lg text-sm text-[#9DB09D]">
                  <span className="text-[#6E7F6E]"># </span>
                  {profile.tagline}
                </p>
              </div>
              <figure className="w-40 sm:w-48">
                <figcaption className="mb-2 text-xs text-[#6E7F6E]">
                  $ open me.jpg
                </figcaption>
                <Image
                  src={profile.image}
                  alt={`Portrait of ${profile.name}`}
                  width={384}
                  height={384}
                  priority
                  className="rounded border border-dashed border-[#3A4A3C]"
                />
              </figure>
            </div>
            <p aria-hidden>
              <span className="text-[#6E7F6E]">$ </span>
              <span className="blink text-[#6BDD8D]">▮</span>
            </p>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-6 space-y-4">
            <Prompt>ls ~/projects</Prompt>
            <ul className="divide-y divide-[#1A231B]">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="group px-2 py-4 transition-colors hover:bg-[#101510]"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-bold text-[#6BDD8D]">
                      {project.id}/
                    </h3>
                    <span className="text-xs text-[#6E7F6E]">
                      last modified {project.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#9DB09D]">
                    <span className="text-[#6E7F6E]"># </span>
                    {project.description}
                  </p>
                  <p className="mt-2 text-xs text-[#FFB454]">
                    {project.stack.map((tech) => `--${tech.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`).join(" ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* About */}
          <section id="about" className="scroll-mt-6 space-y-4">
            <Prompt>cat about.txt</Prompt>
            <p className="max-w-2xl text-sm leading-relaxed text-[#B9C9B9]">
              {profile.bio}
            </p>
            <Prompt>printenv SKILLS</Prompt>
            <ul className="flex max-w-2xl flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded border border-[#223024] bg-[#101510] px-2 py-1 text-xs text-[#9DB09D]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          {/* Contact */}
          <section id="contact" className="scroll-mt-6 space-y-4">
            <Prompt>contact --now</Prompt>
            <div className="rounded border border-[#223024] bg-[#101510] p-5">
              <p className="text-sm text-[#9DB09D]">
                <span className="text-[#6E7F6E]"># </span>
                stdout: open to projects, collabs and good software talk.
              </p>
              <p className="mt-4">
                <span className="text-[#6E7F6E]">→ </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-bold text-[#6BDD8D] underline decoration-[#6BDD8D]/40 underline-offset-4 transition-colors hover:text-[#8FF0AD]"
                >
                  {profile.email}
                </a>
              </p>
              <p className="mt-2">
                <span className="text-[#6E7F6E]">→ </span>
                <a
                  href={profile.github}
                  className="break-all font-bold text-[#7BAEE0] underline decoration-[#7BAEE0]/40 underline-offset-4 transition-colors hover:text-[#A5C9F0]"
                >
                  github.com/{profile.githubHandle}
                </a>
              </p>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-[#1A231B] pt-5 text-xs text-[#6E7F6E]">
            <p>
              # © 2026 {profile.name.toLowerCase()} · built with next.js ·{" "}
              <Link href="/" className="hover:text-[#6BDD8D]">
                cd ../variants
              </Link>{" "}
              · exit 0
            </p>
          </footer>
        </div>
      </div>

      <VariantSwitcher current="2" />
    </div>
  );
}
