import type { Metadata } from "next";
import Image from "next/image";
import { VariantSwitcher } from "@/components/VariantSwitcher";
import { profile, projects, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Teletype /9 — Anas Khouaja",
};

const TYPED = "HELLO. I BUILD SOFTWARE THAT SHIPS.";

function Rule() {
  return <hr className="border-0 border-t border-[#8A5E00]/60" />;
}

export default function TeletypePage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#0C0700] font-mono text-[15px] leading-loose text-[#FFB000] selection:bg-[#FFB000]/25"
    >
      <div className="mx-auto max-w-2xl px-5 pb-32 pt-10 sm:px-6">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex items-baseline justify-between text-xs tracking-[0.3em] text-[#8A5E00]">
            <p>AK-01 · TRANSMISSION</p>
            <p>31 JUL 2026</p>
          </div>
          <Rule />
          <nav className="text-xs tracking-[0.2em] text-[#8A5E00]">
            INDEX:{" "}
            <a href="#projects" className="text-[#FFB000] transition-colors hover:text-[#FFD470]">
              01 WORK
            </a>{" "}
            /{" "}
            <a href="#about" className="text-[#FFB000] transition-colors hover:text-[#FFD470]">
              02 PROFILE
            </a>{" "}
            /{" "}
            <a href="#contact" className="text-[#FFB000] transition-colors hover:text-[#FFD470]">
              03 CONTACT
            </a>
          </nav>
          <Rule />
        </header>

        {/* Hero */}
        <section className="mt-14">
          <p className="text-lg text-[#FFD470] sm:text-xl">
            <span
              className="type-line"
              style={{ "--type-w": "35ch" } as React.CSSProperties}
            >
              {TYPED}
            </span>
            <span className="blink" aria-hidden>
              ▊
            </span>
          </p>
          <h1 className="mt-10 text-3xl uppercase leading-snug tracking-[0.35em] text-[#FFD470] sm:text-4xl">
            Anas
            <br />
            Khouaja
          </h1>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#8A5E00]">
            Software Engineer
          </p>
          <p className="mt-8 max-w-lg text-[#D89500]">{profile.tagline}</p>

          <figure className="mt-10 flex items-end gap-5">
            <Image
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              width={288}
              height={288}
              priority
              className="w-36 grayscale sepia saturate-[1.4] contrast-[1.05] sm:w-40"
            />
            <figcaption className="pb-1 text-xs uppercase tracking-[0.25em] text-[#8A5E00]">
              Fig. A
              <br />
              The operator
            </figcaption>
          </figure>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-16 scroll-mt-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8A5E00]">
            Section 01 — Work log
          </p>
          <div className="mt-6 space-y-10">
            {projects.map((project, i) => (
              <article key={project.id}>
                <Rule />
                <h3 className="mt-5 text-lg uppercase tracking-[0.15em] text-[#FFD470]">
                  No.{String(i + 1).padStart(2, "0")} — {project.name}{" "}
                  <span className="text-[#8A5E00]">({project.year})</span>
                </h3>
                <p className="mt-2 text-[#D89500]">{project.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#8A5E00]">
                  Kit: {project.stack.join(" / ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-16 scroll-mt-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8A5E00]">
            Section 02 — Profile
          </p>
          <Rule />
          <p className="mt-6 text-[#D89500]">{profile.bio}</p>
          <p className="mt-6 text-xs uppercase leading-relaxed tracking-[0.15em] text-[#8A5E00]">
            Capabilities: {skills.join(" · ")}
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 scroll-mt-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8A5E00]">
            Section 03 — Contact
          </p>
          <Rule />
          <p className="mt-8 uppercase tracking-[0.2em] text-[#FFD470]">
            End of transmission.
          </p>
          <p className="mt-2 text-[#D89500]">
            Reply on any frequency below — lines are open.
          </p>
          <p className="mt-6 break-all text-lg sm:text-xl">
            <a
              href={`mailto:${profile.email}`}
              className="text-[#FFD470] underline decoration-[#8A5E00] underline-offset-8 transition-colors hover:decoration-[#FFD470]"
            >
              {profile.email}
            </a>
          </p>
          <p className="mt-3 text-sm">
            <a
              href={profile.github}
              className="text-[#D89500] transition-colors hover:text-[#FFD470]"
            >
              github.com/{profile.githubHandle}
            </a>
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-20 space-y-4">
          <Rule />
          <p className="text-xs uppercase tracking-[0.3em] text-[#8A5E00]">
            Carrier dropped — © 2026 Anas Khouaja
          </p>
        </footer>
      </div>

      <VariantSwitcher current="9" />
    </div>
  );
}
