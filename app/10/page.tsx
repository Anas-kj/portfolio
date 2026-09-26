import type { Metadata } from "next";
import Image from "next/image";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Agent /10 — Anas Khouaja",
};

function UserPrompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#E8E8EF]">
      <span className="mr-2 font-bold text-[#FF6AC1]">❯</span>
      {children}
    </p>
  );
}

export default function AgentPage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#0E0E12] font-mono text-sm leading-relaxed text-[#E8E8EF] selection:bg-[#A78BFA]/30 sm:text-[15px]"
    >
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-[#26262E] bg-[#0E0E12]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3 text-xs">
          <p>
            <span className="text-[#FF6AC1]">✳</span>{" "}
            <span className="font-bold">anas-code</span>{" "}
            <span className="text-[#8B8B98]">v5.0</span>
          </p>
          <nav className="flex gap-4 text-[#8B8B98]">
            <a href="#projects" className="transition-colors hover:text-[#A78BFA]">
              /projects
            </a>
            <a href="#about" className="transition-colors hover:text-[#A78BFA]">
              /about
            </a>
            <a href="#contact" className="transition-colors hover:text-[#A78BFA]">
              /contact
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-12 px-5 pb-32 pt-10">
        {/* Hero conversation */}
        <section className="space-y-5">
          <UserPrompt>who are you?</UserPrompt>
          <div className="border-l-2 border-[#A78BFA] pl-5">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-[#FF6AC1] to-[#A78BFA] bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="mt-2 text-[#A78BFA]">
              software engineer — full-stack, product-minded
            </p>
            <p className="mt-4 max-w-lg text-[#B8B8C4]">{profile.tagline}</p>
            <div className="mt-6 flex items-end gap-4">
              <Image
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                width={288}
                height={288}
                priority
                className="w-32 rounded-xl border border-[#26262E] sm:w-36"
              />
              <p className="pb-1 text-xs text-[#8B8B98]">
                ⎿ attached: me.jpg
                <span className="blink ml-1 text-[#E8E8EF]" aria-hidden>
                  ▍
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 space-y-5">
          <UserPrompt>/projects — what have you shipped?</UserPrompt>
          <div className="overflow-hidden rounded-xl border border-[#26262E] bg-[#16161C]">
            <p className="border-b border-[#26262E] px-5 py-2.5 text-xs text-[#8B8B98]">
              <span className="text-[#7EE787]">●</span> shipping-log.diff —{" "}
              {projects.length} additions, 0 deletions
            </p>
            <ol className="divide-y divide-[#26262E]">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="px-5 py-4 transition-colors hover:bg-[#1B1B22]"
                >
                  <p className="font-bold text-[#7EE787]">
                    +++ {project.id}/{" "}
                    <span className="font-normal text-[#8B8B98]">
                      ({project.year})
                    </span>
                  </p>
                  <p className="mt-1.5 text-[#B8B8C4]">
                    <span className="mr-2 text-[#7EE787]">+</span>
                    {project.description}
                  </p>
                  <p className="mt-1.5 text-xs text-[#8B8B98]">
                    ⎿ {project.stack.join(" · ").toLowerCase()}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 space-y-5">
          <UserPrompt>/about — tell me more</UserPrompt>
          <div className="border-l-2 border-[#A78BFA] pl-5">
            <p className="max-w-lg text-[#B8B8C4]">{profile.bio}</p>
          </div>
          <UserPrompt>anas --capabilities</UserPrompt>
          <ul className="flex flex-wrap gap-2 pl-5">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-[#26262E] bg-[#16161C] px-2.5 py-1 text-xs text-[#B8B8C4]"
              >
                {skill.toLowerCase()}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 space-y-5">
          <UserPrompt>/contact</UserPrompt>
          <div className="rounded-xl border border-[#26262E] bg-[#16161C] p-6">
            <p className="text-xs text-[#8B8B98]">
              # inbox is open — projects, ideas, interesting problems
            </p>
            <p className="mt-4 break-all text-lg font-bold sm:text-xl">
              <a
                href={`mailto:${profile.email}`}
                className="bg-gradient-to-r from-[#FF6AC1] to-[#A78BFA] bg-clip-text text-transparent underline decoration-[#A78BFA]/50 underline-offset-8 transition-opacity hover:opacity-80"
              >
                {profile.email}
              </a>
            </p>
            <p className="mt-3 text-sm">
              <a
                href={profile.github}
                className="text-[#8B8B98] underline decoration-[#26262E] underline-offset-4 transition-colors hover:text-[#A78BFA]"
              >
                github.com/{profile.githubHandle}
              </a>
            </p>
            <p className="mt-6 rounded-lg border border-[#26262E] bg-[#0E0E12] px-4 py-3">
              <span className="mr-2 font-bold text-[#FF6AC1]">❯</span>
              <span className="text-[#8B8B98]">say hello…</span>
              <span className="blink ml-1" aria-hidden>
                ▍
              </span>
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#26262E] pt-5 text-xs text-[#8B8B98]">
          <p>
            session: portfolio · model: anas-5 · tokens: ∞ · © 2026{" "}
            {profile.name.toLowerCase()} · ctrl+c to exit
          </p>
        </footer>
      </div>

      <VariantSwitcher current="10" />
    </div>
  );
}
