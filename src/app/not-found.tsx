import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-4 text-center">
      <p className="mono mb-4 text-xs text-ink-soft">
        VOL. 01 / PAGE UNACCOUNTED FOR
      </p>
      <h1 className="display text-[clamp(4.5rem,23vw,16rem)] text-ink leading-none">
        4<span className="text-accent">0</span>4
      </h1>
      <div className="rule-thick my-8 w-full max-w-[120px]" />
      <p className="mb-10 max-w-[65ch] text-xl text-ink-soft md:text-2xl">
        This page is not in this issue. It may have been cut in editing.
      </p>
      <Link
        href="/"
        className="display inline-flex min-h-[44px] items-center border border-ink bg-ink px-5 py-3 text-sm text-paper transition-colors duration-200 hover:border-accent hover:bg-accent md:text-base"
      >
        BACK TO THE FRONT PAGE →
      </Link>
    </main>
  );
}
