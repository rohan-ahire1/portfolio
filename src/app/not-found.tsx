import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="mono text-xs text-ink-soft mb-4">
        VOL. 01 — PAGE UNACCOUNTED FOR
      </p>
      <h1 className="display text-[clamp(4.5rem,23vw,16rem)] text-ink leading-none">
        4<span className="text-accent">0</span>4
      </h1>
      <div className="rule-thick my-8 max-w-[120px] w-full" />
      <p className="text-xl md:text-2xl text-ink-soft max-w-[65ch] mb-10">
        This page is not in this issue. It may have been cut in editing.
      </p>
      <Link
        href="/"
        className="display text-sm md:text-base border border-ink rounded bg-ink text-paper px-5 py-3 min-h-[44px] inline-flex items-center hover:bg-accent hover:border-accent transition-colors duration-300"
      >
        BACK TO THE FRONT PAGE →
      </Link>
    </main>
  );
}
