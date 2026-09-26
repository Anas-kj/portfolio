import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { navItems, profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aurora /5 — Anas Khouaja",
};

export default function AuroraPage() {
  return (
    <div
      id="top"
      className="font-sora relative min-h-screen overflow-hidden bg-[#0B0714] text-[#F2EFFA] selection:bg-[#FF3D81]/30"
    >
      {/* Aurora backdrop */}
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div className="aurora-blob absolute -top-32 left-[10%] h-[420px] w-[420px] rounded-full bg-[#7C3AED]/25 blur-3xl" />
        <div className="aurora-blob-slow absolute top-[30%] right-[5%] h-[380px] w-[380px] rounded-full bg-[#FF3D81]/20 blur-3xl" />
        <div className="aurora-blob absolute bottom-[-10%] left-[30%] h-[400px] w-[400px] rounded-full bg-[#22D3EE]/15 blur-3xl" />
      </div>

      <div className="relative">
        {/* Floating pill navbar */}
        <header className="fixed left-1/2 top-5 z-40 -translate-x-1/2">
          <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 shadow-xl shadow-black/30 backdrop-blur-xl">
            <Link
              href="#top"
              className="flex h-8 items-center gap-2 rounded-full px-3 text-sm font-semibold"
            >
              <span
                className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF3D81] to-[#22D3EE]"
                aria-hidden
              />
              Anas
            </Link>
            {navItems.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex h-8 items-center rounded-full px-3 text-sm text-[#A79FC2] transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Hero */}
        <section className="mx-auto max-w-3xl px-6 pb-24 pt-36 text-center sm:pt-44">
          <div className="rise relative mx-auto w-40 sm:w-48">
            <div
              className="spin-slow absolute -inset-2 rounded-full bg-[conic-gradient(from_0deg,#FF3D81,#7C3AED,#22D3EE,#FF3D81)] opacity-70 blur-md"
              aria-hidden
            />
            <div className="relative rounded-full bg-gradient-to-br from-[#FF3D81] via-[#7C3AED] to-[#22D3EE] p-[3px]">
              <Image
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                width={384}
                height={384}
                priority
                className="rounded-full"
              />
            </div>
          </div>
          <p className="rise-late mt-8 text-xs font-medium uppercase tracking-[0.3em] text-[#22D3EE]">
            Software Engineer
          </p>
          <h1 className="rise-late mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
            Hey, I&apos;m {profile.firstName}.
            <br />I make software{" "}
            <span className="bg-gradient-to-r from-[#FF3D81] via-[#B15CFF] to-[#22D3EE] bg-clip-text text-transparent">
              glow.
            </span>
          </h1>
          <p className="rise-late mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#A79FC2]">
            {profile.tagline}
          </p>
          <div className="rise-late mt-9 flex justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-[#FF3D81] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/30 transition-transform hover:scale-105"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/10"
            >
              Say hello
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Things I&apos;ve{" "}
              <span className="bg-gradient-to-r from-[#FF3D81] to-[#22D3EE] bg-clip-text text-transparent">
                built
              </span>
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF3D81] to-transparent opacity-40 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-semibold">{project.name}</h3>
                    <span className="text-xs text-[#A79FC2]/70">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A79FC2]">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#CFC8E6]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-12">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                A bit about me
              </h2>
              <p className="mt-5 leading-relaxed text-[#A79FC2]">
                {profile.bio}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-[#CFC8E6]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s make something{" "}
              <span className="bg-gradient-to-r from-[#FF3D81] via-[#B15CFF] to-[#22D3EE] bg-clip-text text-transparent">
                together
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[#A79FC2]">
              My inbox is open for projects, ideas and interesting problems.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-9 inline-block rounded-full bg-gradient-to-r from-[#FF3D81] via-[#7C3AED] to-[#22D3EE] p-[2px] transition-transform hover:scale-105"
            >
              <span className="block rounded-full bg-[#0B0714] px-8 py-3.5 text-sm font-semibold">
                {profile.email}
              </span>
            </a>
            <p className="mt-6 text-sm text-[#A79FC2]/80">
              <a
                href={profile.github}
                className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
              >
                github.com/{profile.githubHandle}
              </a>
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-[#A79FC2]/70 sm:flex-row">
            <p>© 2026 {profile.name}</p>
            <p>Built with Next.js &amp; Tailwind — under the aurora</p>
          </div>
        </footer>
      </div>

      <VariantSwitcher current="5" />
    </div>
  );
}
