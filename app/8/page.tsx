import type { Metadata } from "next";
import Image from "next/image";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rice /8 — Anas Khouaja",
};

const paneColors = ["#7AA2F7", "#BB9AF7", "#9ECE6A", "#E0AF68", "#F7768E", "#7DCFFF"];

function Pane({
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
      className={`scroll-mt-20 overflow-hidden rounded-lg border border-[#2F334D] bg-[#1A1B26] ${className}`}
    >
      <p className="border-b border-[#2F334D] bg-[#16161E] px-4 py-2 text-xs text-[#565F89]">
        <span className="text-[#9ECE6A]">●</span> {title}
      </p>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export default function RicePage() {
  const neofetch: [string, string][] = [
    ["OS", "Software Engineer 5.0 LTS"],
    ["Host", profile.name],
    ["Kernel", "full-stack"],
    ["Uptime", "6 products shipped"],
    ["Shell", "typescript"],
    ["DE", "React + Node + Postgres"],
    ["Contact", profile.email],
  ];

  return (
    <div
      id="top"
      className="font-jetbrains min-h-screen bg-[#16161E] text-sm leading-relaxed text-[#C0CAF5] selection:bg-[#7AA2F7]/30 sm:text-[15px]"
    >
      {/* tmux status bar */}
      <header className="sticky top-0 z-40 flex items-center gap-2 overflow-x-auto border-b border-[#2F334D] bg-[#0F0F17] px-3 py-2 text-xs">
        <span className="shrink-0 rounded bg-[#7AA2F7] px-2.5 py-0.5 font-bold text-[#16161E]">
          ⬢ portfolio
        </span>
        <nav className="flex shrink-0 gap-1">
          <a href="#top" className="rounded bg-[#2F334D] px-2 py-0.5 text-[#C0CAF5]">
            0:home*
          </a>
          <a href="#projects" className="rounded px-2 py-0.5 text-[#565F89] transition-colors hover:bg-[#2F334D] hover:text-[#C0CAF5]">
            1:projects
          </a>
          <a href="#about" className="rounded px-2 py-0.5 text-[#565F89] transition-colors hover:bg-[#2F334D] hover:text-[#C0CAF5]">
            2:about
          </a>
          <a href="#contact" className="rounded px-2 py-0.5 text-[#565F89] transition-colors hover:bg-[#2F334D] hover:text-[#C0CAF5]">
            3:contact
          </a>
        </nav>
        <span className="ml-auto hidden shrink-0 rounded bg-[#BB9AF7] px-2.5 py-0.5 font-bold text-[#16161E] sm:inline">
          anas@dev · 2026
        </span>
      </header>

      <div className="mx-auto max-w-5xl space-y-5 px-4 pb-28 pt-6 sm:px-6">
        {/* Neofetch hero */}
        <Pane title="~/hello — fastfetch">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center">
            <Image
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              width={352}
              height={352}
              priority
              className="w-40 shrink-0 self-center rounded-lg border border-[#2F334D] sm:w-44"
            />
            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold">
                <span className="text-[#7AA2F7]">anas</span>
                <span className="text-[#565F89]">@</span>
                <span className="text-[#BB9AF7]">portfolio</span>
              </p>
              <p className="text-[#565F89]">─────────────────</p>
              <dl className="mt-2 space-y-1">
                {neofetch.map(([key, value]) => (
                  <div key={key} className="flex gap-2">
                    <dt className="w-20 shrink-0 font-bold text-[#7AA2F7]">
                      {key}
                    </dt>
                    <dd className="min-w-0 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex gap-1" aria-hidden>
                {["#414868", "#F7768E", "#9ECE6A", "#E0AF68", "#7AA2F7", "#BB9AF7", "#7DCFFF", "#C0CAF5"].map(
                  (c) => (
                    <span
                      key={c}
                      className="h-4 w-4 rounded-sm"
                      style={{ backgroundColor: c }}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </Pane>

        {/* Projects */}
        <Pane title="~/projects — git log --graph" id="projects">
          <ol className="space-y-6">
            {projects.map((project, i) => (
              <li key={project.id}>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span style={{ color: paneColors[i % paneColors.length] }}>
                    *
                  </span>
                  <span className="text-[#565F89]">
                    {project.id.slice(0, 2)}
                    {project.year.slice(2)}f{i + 1}c
                  </span>
                  <span
                    className="font-bold"
                    style={{ color: paneColors[i % paneColors.length] }}
                  >
                    ({project.id})
                  </span>
                  <span className="text-[#C0CAF5]">{project.name}</span>
                </p>
                <p className="mt-1 border-l border-[#2F334D] pl-4 text-[#A9B1D6]">
                  {project.description}
                </p>
                <p className="mt-1 border-l border-[#2F334D] pl-4 text-xs text-[#565F89]">
                  └─ stack: {project.stack.join(", ").toLowerCase()}
                </p>
              </li>
            ))}
          </ol>
        </Pane>

        {/* About + skills side by side */}
        <div className="grid gap-5 md:grid-cols-2">
          <Pane title="~/about — cat bio.md" id="about">
            <p className="text-[#A9B1D6]">{profile.bio}</p>
          </Pane>
          <Pane title="~/skills — btop">
            <ul className="space-y-2">
              {skills.map((skill, i) => {
                const width = 70 + ((i * 7) % 26);
                const color = paneColors[i % paneColors.length];
                return (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="w-32 shrink-0 truncate text-xs text-[#A9B1D6]">
                      {skill.toLowerCase()}
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#2F334D]">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${width}%`, backgroundColor: color }}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          </Pane>
        </div>

        {/* Contact */}
        <Pane title="~/contact — zsh" id="contact">
          <p>
            <span className="text-[#BB9AF7]">❯</span>{" "}
            <span className="text-[#7DCFFF]">mail</span> --to{" "}
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-bold text-[#9ECE6A] underline decoration-[#9ECE6A]/40 underline-offset-4 transition-colors hover:text-[#B9F27C]"
            >
              {profile.email}
            </a>
          </p>
          <p className="mt-2">
            <span className="text-[#BB9AF7]">❯</span>{" "}
            <span className="text-[#7DCFFF]">open</span>{" "}
            <a
              href={profile.github}
              className="break-all font-bold text-[#7AA2F7] underline decoration-[#7AA2F7]/40 underline-offset-4 transition-colors hover:text-[#A5C0FA]"
            >
              github.com/{profile.githubHandle}
            </a>
          </p>
          <p className="mt-4 text-[#565F89]">
            # inbox open for projects, ideas & interesting problems
          </p>
          <p className="mt-2">
            <span className="text-[#BB9AF7]">❯</span>{" "}
            <span className="blink text-[#C0CAF5]">▍</span>
          </p>
        </Pane>

        <footer className="px-1 pt-2 text-xs text-[#565F89]">
          <p>© 2026 {profile.name.toLowerCase()} · riced with next.js + tailwind</p>
        </footer>
      </div>

      <VariantSwitcher current="8" />
    </div>
  );
}
