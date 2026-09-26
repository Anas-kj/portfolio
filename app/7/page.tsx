import type { Metadata } from "next";
import Image from "next/image";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cobalt /7 — Anas Khouaja",
};

function Panel({
  title,
  id,
  children,
  className = "",
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative border-4 border-double border-[#55FFFF] p-5 scroll-mt-16 sm:p-6 ${className}`}
    >
      <h2 className="absolute -top-3.5 left-4 bg-[#0000AA] px-2 text-sm font-semibold uppercase tracking-widest text-[#55FFFF]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function CobaltPage() {
  return (
    <div
      id="top"
      className="font-plex-mono min-h-screen bg-[#0000AA] text-[15px] leading-relaxed text-white selection:bg-[#00AAAA] selection:text-black"
    >
      {/* Menu bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#00AAAA] px-4 py-1.5 text-sm font-semibold text-black">
        <p className="flex gap-5">
          <span>≡</span>
          <span className="hidden sm:inline">Portfolio</span>
          <span className="hidden sm:inline">File</span>
          <span className="hidden sm:inline">View</span>
          <span className="sm:hidden">ANAS.EXE</span>
          <span>Help</span>
        </p>
        <p>2026-07-31</p>
      </header>

      <div className="mx-auto max-w-5xl space-y-10 px-4 pb-32 pt-10 sm:px-6">
        {/* Hero */}
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <Panel title="About.exe">
            <p className="text-[#55FFFF]">C:\ANAS&gt; ver</p>
            <h1 className="mt-4 text-4xl font-bold uppercase leading-none tracking-tight text-[#FFFF55] sm:text-6xl">
              Anas
              <br />
              Khouaja
            </h1>
            <p className="mt-4 font-semibold uppercase tracking-widest">
              Software Engineer
            </p>
            <p className="mt-4 max-w-md text-[#9999FF]">{profile.tagline}</p>
            <p className="mt-6">
              C:\ANAS&gt; <span className="blink text-[#FFFF55]">▌</span>
            </p>
          </Panel>
          <Panel title="Photo.bmp" className="md:self-start">
            <Image
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              width={448}
              height={448}
              priority
              className="w-full border-2 border-[#55FFFF]"
            />
            <p className="mt-3 text-center text-xs uppercase tracking-widest text-[#9999FF]">
              1024×1024 — 256 colors
            </p>
          </Panel>
        </div>

        {/* Projects */}
        <Panel title="Projects — C:\ANAS\WORK\*.*" id="projects">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="text-left text-xs uppercase tracking-widest text-[#55FFFF]">
                  <th className="py-2 pr-4 font-semibold">Name</th>
                  <th className="py-2 pr-4 font-semibold">Description</th>
                  <th className="py-2 font-semibold">Year</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, i) => (
                  <tr
                    key={project.id}
                    className={
                      i === 0
                        ? "bg-[#00AAAA] text-black"
                        : "transition-colors hover:bg-[#0000D4]"
                    }
                  >
                    <td className="py-2.5 pr-4 align-top font-bold uppercase">
                      {i === 0 ? "▶ " : "  "}
                      {project.name}
                    </td>
                    <td className="max-w-md py-2.5 pr-4 align-top">
                      {project.description}
                      <span
                        className={
                          i === 0 ? "block text-black/70" : "block text-[#9999FF]"
                        }
                      >
                        [{project.stack.join("] [")}]
                      </span>
                    </td>
                    <td className="py-2.5 align-top">{project.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs uppercase tracking-widest text-[#9999FF]">
            6 file(s) — all shipped
          </p>
        </Panel>

        {/* About + skills */}
        <div className="grid gap-10 md:grid-cols-2">
          <Panel title="Profile.txt" id="about">
            <p className="text-[#DDDDFF]">{profile.bio}</p>
          </Panel>
          <Panel title="Drivers loaded">
            <ul className="space-y-1.5">
              {skills.map((skill, i) => (
                <li key={skill} className="flex items-center gap-3">
                  <span className="text-[#55FFFF]" aria-hidden>
                    {"▓".repeat(Math.max(4, 10 - (i % 4) * 2))}
                    {"░".repeat(Math.min(6, (i % 4) * 2))}
                  </span>
                  <span className="uppercase">{skill}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        {/* Contact dialog */}
        <div id="contact" className="scroll-mt-16 py-6">
          <div className="mx-auto max-w-lg bg-[#AAAAAA] text-black shadow-[10px_10px_0_#000066]">
            <p className="bg-[#00AAAA] px-4 py-1.5 text-center text-sm font-bold uppercase tracking-widest">
              ■ Contact — System Message
            </p>
            <div className="px-6 py-6 text-center">
              <p className="font-semibold">Reach Anas Khouaja?</p>
              <p className="mt-2 text-sm">
                Open for projects, collaborations and good software talk.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="border-2 border-black bg-[#00AA00] px-5 py-1.5 text-sm font-bold uppercase text-white shadow-[4px_4px_0_#000000] transition-transform hover:-translate-y-0.5"
                >
                  [ Send mail ]
                </a>
                <a
                  href={profile.github}
                  className="border-2 border-black bg-[#AAAAAA] px-5 py-1.5 text-sm font-bold uppercase shadow-[4px_4px_0_#000000] transition-transform hover:-translate-y-0.5"
                >
                  [ GitHub ]
                </a>
              </div>
              <p className="mt-5 break-all text-xs">{profile.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* F-key bar */}
      <footer className="bg-[#00AAAA] px-4 py-1.5 text-sm font-semibold text-black">
        <p className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-1">
          <a href="#projects" className="hover:underline">
            <span className="text-[#AA0000]">F2</span> Projects
          </a>
          <a href="#about" className="hover:underline">
            <span className="text-[#AA0000]">F3</span> Profile
          </a>
          <a href="#contact" className="hover:underline">
            <span className="text-[#AA0000]">F4</span> Contact
          </a>
          <span className="ml-auto hidden sm:inline">
            © 2026 Anas Khouaja — <span className="text-[#AA0000]">F10</span>{" "}
            Quit
          </span>
        </p>
      </footer>

      <VariantSwitcher current="7" />
    </div>
  );
}
