import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { navItems, profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Signal /1 — Anas Khouaja",
};

export default function SignalPage() {
  return (
    <div
      id="top"
      className="min-h-screen scroll-smooth bg-[#0A0C10] text-[#E7EAF0] selection:bg-[#5B8CFF]/30"
    >
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0A0C10]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded border border-white/15 font-mono text-sm text-[#5B8CFF]">
              AK
            </span>
            <span className="text-sm font-medium tracking-tight">
              {profile.name}
            </span>
          </Link>
          <nav className="hidden items-center gap-8 sm:flex">
            {navItems.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#97A0B3] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-[#5B8CFF]/40 px-4 py-1.5 text-sm text-[#AFC6FF] transition-colors hover:border-[#5B8CFF] hover:bg-[#5B8CFF]/10"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="signal-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_0.8fr] md:py-32">
          <div className="rise">
            <p className="font-mono text-sm text-[#5B8CFF]">
              {"// software engineer"}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
              Building software
              <br />
              that{" "}
              <span className="bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] bg-clip-text text-transparent">
                ships.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#97A0B3]">
              {profile.tagline} Language platforms, mentorship tools, logistics
              systems — designed, built and deployed.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-md bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#5B8CFF]/20 transition-opacity hover:opacity-90"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="rounded-md border border-white/15 px-5 py-2.5 text-sm text-[#E7EAF0] transition-colors hover:border-white/40"
              >
                Contact me
              </a>
            </div>
            <p className="mt-10 font-mono text-xs text-[#606A80]">
              <a
                href={profile.github}
                className="transition-colors hover:text-[#AFC6FF]"
              >
                github.com/{profile.githubHandle}
              </a>
              <span className="mx-3">·</span>
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-[#AFC6FF]"
              >
                {profile.email}
              </a>
            </p>
          </div>
          <div className="rise-late relative mx-auto w-64 sm:w-80">
            <div
              className="spin-slow absolute -inset-4 rounded-full bg-[conic-gradient(from_0deg,#FF3D5E,#8B5CF6,#38BDF8,#FF3D5E)] opacity-30 blur-2xl"
              aria-hidden
            />
            <Image
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              priority
              className="relative rounded-2xl border border-white/10 shadow-2xl shadow-black/60"
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-16 border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-sm text-[#5B8CFF]">01 — selected work</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Projects
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <article
                key={project.id}
                className="group rounded-xl border border-white/[0.08] bg-[#0F1319] p-6 transition-all hover:-translate-y-1 hover:border-[#5B8CFF]/50"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#606A80]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs text-[#606A80]">
                    {project.year}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-white transition-colors group-hover:text-[#AFC6FF]">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#97A0B3]">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-white/10 px-2 py-0.5 font-mono text-[11px] text-[#97A0B3]"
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
      <section id="about" className="scroll-mt-16 border-t border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-[#5B8CFF]">02 — about</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Behind the commits
            </h2>
            <p className="mt-6 leading-relaxed text-[#97A0B3]">{profile.bio}</p>
          </div>
          <div>
            <p className="font-mono text-sm text-[#606A80]">stack &amp; tools</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="border-b border-white/[0.06] pb-2 font-mono text-sm text-[#C3CAD9]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-28 text-center">
          <p className="font-mono text-sm text-[#5B8CFF]">03 — contact</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build something.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[#97A0B3]">
            Open to interesting projects, collaborations and good conversations
            about software.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block text-xl font-medium text-white underline decoration-[#5B8CFF] decoration-2 underline-offset-8 transition-colors hover:text-[#AFC6FF] sm:text-2xl"
          >
            {profile.email}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-xs text-[#606A80] sm:flex-row">
          <p>© 2026 {profile.name}</p>
          <p>
            <a
              href={profile.github}
              className="transition-colors hover:text-[#AFC6FF]"
            >
              GitHub
            </a>
            <span className="mx-3">·</span>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-[#AFC6FF]"
            >
              Email
            </a>
          </p>
        </div>
      </footer>

      <VariantSwitcher current="1" />
    </div>
  );
}
