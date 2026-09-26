import Link from "next/link";
import { variants } from "@/lib/data";

export function VariantSwitcher({ current }: { current: string }) {
  const round2 = variants.filter((v) => v.round === 2);
  const round1 = variants.filter((v) => v.round === 1);

  return (
    <nav
      aria-label="Design variants"
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[94vw] -translate-x-1/2 flex-wrap items-center justify-center gap-0.5 rounded-2xl border border-white/15 bg-black/75 px-2 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md"
    >
      <Link
        href="/"
        className="flex h-7 items-center rounded-full px-2.5 font-mono text-[11px] text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        All
      </Link>
      <span className="mx-1 h-4 w-px bg-white/15" aria-hidden />
      {[...round2, ...round1].map((v) => (
        <Link
          key={v.slug}
          href={`/${v.slug}`}
          title={v.name}
          aria-current={v.slug === current ? "page" : undefined}
          className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 font-mono text-[11px] transition-colors ${
            v.slug === current
              ? "bg-white text-black"
              : v.round === 2
                ? "text-neutral-300 hover:bg-white/10 hover:text-white"
                : "text-neutral-500 hover:bg-white/10 hover:text-white"
          }`}
        >
          {v.slug}
        </Link>
      ))}
    </nav>
  );
}
