import Link from "next/link";
import { profile, variants, type Variant } from "@/lib/data";

function VariantRow({ v, dimmed = false }: { v: Variant; dimmed?: boolean }) {
  return (
    <li className={dimmed ? "opacity-55 transition-opacity hover:opacity-100" : ""}>
      <Link
        href={`/${v.slug}`}
        className="group flex items-baseline gap-5 py-6 transition-colors hover:bg-white/[0.03] sm:gap-8"
      >
        <span className="w-12 shrink-0 font-mono text-2xl text-neutral-600 transition-colors group-hover:text-white">
          /{v.slug}
        </span>
        <span className="flex-1">
          <span className="flex items-center gap-3">
            <span className="text-lg font-medium text-white">{v.name}</span>
            <span className="flex gap-1" aria-hidden>
              {v.palette.map((c) => (
                <span
                  key={c}
                  className="h-3 w-3 rounded-full border border-white/20"
                  style={{ backgroundColor: c }}
                />
              ))}
            </span>
          </span>
          <span className="mt-1 block text-sm text-neutral-400">
            {v.concept}
          </span>
        </span>
        <span
          className="self-center text-neutral-600 transition-transform group-hover:translate-x-1 group-hover:text-white"
          aria-hidden
        >
          →
        </span>
      </Link>
    </li>
  );
}

export default function VariantPicker() {
  const round2 = variants.filter((v) => v.round === 2);
  const round1 = variants.filter((v) => v.round === 1);

  return (
    <main className="flex min-h-screen flex-col bg-[#0A0A0B] text-neutral-200">
      <div className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
          {profile.name} — portfolio
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
          Pick a direction.
        </h1>
        <p className="mt-3 max-w-xl text-neutral-400">
          Same content, different worlds. Round 2 leans all the way into
          terminal UI — five different machines, five different eras.
        </p>

        <h2 className="mt-14 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">
          Round 2 — terminal series
        </h2>
        <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {round2.map((v) => (
            <VariantRow key={v.slug} v={v} />
          ))}
        </ul>

        <h2 className="mt-14 font-mono text-xs uppercase tracking-[0.25em] text-neutral-600">
          Round 1 — first exploration
        </h2>
        <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {round1.map((v) => (
            <VariantRow key={v.slug} v={v} dimmed />
          ))}
        </ul>

        <p className="mt-10 font-mono text-xs text-neutral-600">
          Tip: every page has a floating switcher so you can flip between
          designs from anywhere.
        </p>
      </div>
    </main>
  );
}
