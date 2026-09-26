import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blueprint /4 — Anas Khouaja",
};

export default function BlueprintPage() {
  return (
    <div
      id="top"
      className="font-archivo min-h-screen bg-[#0F0F0E] text-[#F0EFEA] selection:bg-[#FF3B26]/30"
    >
      <div className="mx-auto max-w-6xl border-x border-[#262624]">
        {/* Navbar */}
        <header className="sticky top-0 z-40 border-b border-[#262624] bg-[#0F0F0E]/90 backdrop-blur-sm">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <Link
              href="#top"
              className="text-sm font-extrabold uppercase tracking-widest"
            >
              <span className="mr-2 inline-block h-2.5 w-2.5 bg-[#FF3B26]" aria-hidden />
              Anas Khouaja
            </Link>
            <nav className="font-plex-mono flex gap-5 text-[11px] uppercase tracking-wider text-[#8F8E86] sm:gap-8">
              <a href="#projects" className="transition-colors hover:text-[#FF3B26]">
                01 Work
              </a>
              <a href="#about" className="transition-colors hover:text-[#FF3B26]">
                02 Profile
              </a>
              <a href="#contact" className="transition-colors hover:text-[#FF3B26]">
                03 Contact
              </a>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <section className="relative border-b border-[#262624]">
          <div className="grid md:grid-cols-[1.15fr_1fr]">
            <div className="px-5 py-16 sm:px-8 sm:py-24">
              <p className="font-plex-mono text-[11px] uppercase tracking-[0.25em] text-[#8F8E86]">
                Portfolio — Edition 2026 / Fig. 01
              </p>
              <h1 className="mt-6 text-[16vw] font-extrabold uppercase leading-[0.85] tracking-tight md:text-8xl lg:text-9xl">
                Anas
                <br />
                Khou
                <span className="text-[#FF3B26]">a</span>ja
              </h1>
              <p className="font-plex-mono mt-8 text-xs uppercase tracking-[0.2em] leading-relaxed text-[#B8B7AE]">
                Software engineer — full-stack systems,
                <br />
                designed &amp; built to specification.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="bg-[#FF3B26] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#F0EFEA] hover:text-[#0F0F0E]"
                >
                  Index of work ↓
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="border border-[#3A3A36] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#F0EFEA] transition-colors hover:border-[#FF3B26] hover:text-[#FF3B26]"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Cutout portrait on glow */}
            <div className="relative flex items-end justify-center overflow-hidden border-t border-[#262624] md:border-l md:border-t-0">
              <div className="signal-grid absolute inset-0" aria-hidden />
              <div
                className="absolute left-[12%] top-[18%] h-56 w-56 rounded-full bg-[#FF3B26]/30 blur-3xl"
                aria-hidden
              />
              <div
                className="absolute bottom-[8%] right-[8%] h-64 w-64 rounded-full bg-[#3D7BFF]/25 blur-3xl"
                aria-hidden
              />
              <div
                className="absolute bottom-[30%] left-[40%] h-40 w-40 rounded-full bg-[#B44BFF]/20 blur-3xl"
                aria-hidden
              />
              {/* Crop marks */}
              <span className="absolute left-4 top-4 h-3 w-px bg-[#8F8E86]" aria-hidden />
              <span className="absolute left-4 top-4 h-px w-3 bg-[#8F8E86]" aria-hidden />
              <span className="absolute bottom-4 right-4 h-3 w-px bg-[#8F8E86]" aria-hidden />
              <span className="absolute bottom-4 right-4 h-px w-3 bg-[#8F8E86]" aria-hidden />
              <Image
                src="/me-cutout.png"
                alt={`Portrait of ${profile.name}`}
                width={1024}
                height={1024}
                priority
                className="relative mt-10 w-72 drop-shadow-[0_0_40px_rgba(255,59,38,0.25)] sm:w-80 md:w-[22rem]"
              />
              <p className="font-plex-mono absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-[#8F8E86]">
                Fig. 02 — The engineer
              </p>
            </div>
          </div>
          <div className="blueprint-ruler h-4 border-t border-[#262624] opacity-40" aria-hidden />
        </section>

        {/* Projects — cards */}
        <section id="projects" className="scroll-mt-16 border-b border-[#262624]">
          <div className="px-5 py-16 sm:px-8">
            <div className="flex items-baseline justify-between">
              <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                Index of work
              </h2>
              <span className="font-plex-mono text-[11px] uppercase tracking-widest text-[#FF3B26]">
                01
              </span>
            </div>
            <div className="mt-10 grid gap-px border border-[#262624] bg-[#262624] sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <article
                  key={project.id}
                  className="group flex flex-col bg-[#0F0F0E] p-6 transition-colors hover:bg-[#161615]"
                >
                  <div className="font-plex-mono flex items-baseline justify-between text-[11px] uppercase tracking-widest text-[#8F8E86]">
                    <span className="transition-colors group-hover:text-[#FF3B26]">
                      No. {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-[#FF3B26]">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B8B7AE]">
                    {project.description}
                  </p>
                  <ul className="font-plex-mono mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#2E2E2B] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#8F8E86]"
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
        <section id="about" className="scroll-mt-16 border-b border-[#262624]">
          <div className="grid md:grid-cols-2">
            <div className="border-b border-[#262624] px-5 py-14 sm:px-8 md:border-b-0 md:border-r">
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                  Profile
                </h2>
                <span className="font-plex-mono text-[11px] uppercase tracking-widest text-[#FF3B26]">
                  02
                </span>
              </div>
              <p className="mt-6 leading-relaxed text-[#B8B7AE]">
                {profile.bio}
              </p>
            </div>
            <div className="px-5 py-14 sm:px-8">
              <h3 className="font-plex-mono text-[11px] uppercase tracking-[0.25em] text-[#8F8E86]">
                Technical specification
              </h3>
              <ul className="font-plex-mono mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-xs uppercase tracking-wide text-[#D9D8D0]">
                {skills.map((skill) => (
                  <li key={skill} className="flex items-baseline gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#FF3B26]" aria-hidden />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 border-b border-[#262624]">
          <div className="px-5 py-20 sm:px-8">
            <div className="flex items-baseline justify-between">
              <p className="font-plex-mono text-[11px] uppercase tracking-[0.25em] text-[#8F8E86]">
                Correspondence
              </p>
              <span className="font-plex-mono text-[11px] uppercase tracking-widest text-[#FF3B26]">
                03
              </span>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 block break-all text-3xl font-extrabold uppercase leading-tight tracking-tight transition-colors hover:text-[#FF3B26] sm:text-5xl lg:text-6xl"
            >
              {profile.email}
            </a>
            <p className="font-plex-mono mt-8 text-xs uppercase tracking-widest text-[#8F8E86]">
              <a href={profile.github} className="transition-colors hover:text-[#FF3B26]">
                github.com/{profile.githubHandle}
              </a>
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="font-plex-mono flex flex-wrap items-center justify-between gap-3 px-5 py-6 pb-20 text-[10px] uppercase tracking-[0.2em] text-[#8F8E86] sm:px-8">
          <p>© 2026 Anas Khouaja — All measurements in pixels</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-[#FF3B26]" aria-hidden />
            Built with Next.js
          </p>
        </footer>
      </div>

      <VariantSwitcher current="4" />
    </div>
  );
}
