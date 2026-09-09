"use client";

import { now } from "@/lib/content";

export function Now() {
  return (
    <section id="now" aria-label="Now" className="border-b border-rule bg-paper-2">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-6 md:flex-row md:items-center md:gap-10 md:px-8">
        <span className="display shrink-0 text-2xl text-ink md:text-3xl">NOW</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {now.map((item) => (
            <span key={item} className="mono text-xs text-ink-soft">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
