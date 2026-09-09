"use client";

import dynamic from "next/dynamic";

// Client-only: both widgets pick their daily item from the wall clock.
const ChessPuzzle = dynamic(
  () => import("@/components/ChessPuzzle").then((m) => m.ChessPuzzle),
  { ssr: false },
);
const FlagQuiz = dynamic(
  () => import("@/components/FlagQuiz").then((m) => m.FlagQuiz),
  { ssr: false },
);

export function Games() {
  return (
    <section id="games" className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
          <div>
            <p className="mono mb-3 text-xs text-muted">
              THE GAMES PAGE
            </p>
            <h2 className="display text-[clamp(2.5rem,8vw,5rem)]">
              DAILY
              <br />
              DRILLS
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base">
            One chess puzzle, one flag. A new pair every day, pulled straight from two of the projects above.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="border border-ink bg-paper p-5 md:p-8 lg:col-span-7">
            <ChessPuzzle />
          </div>
          <div className="border border-ink bg-paper p-5 md:p-8 lg:col-span-5">
            <FlagQuiz />
          </div>
        </div>
      </div>
    </section>
  );
}
