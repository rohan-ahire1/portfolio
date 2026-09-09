"use client";

import { now } from "@/lib/content";

export function Now() {
  return (
    <section id="now" aria-label="Now" className="signal-now border-b border-rule bg-paper-secondary overflow-hidden">
      <p className="sr-only">Currently: {now.join("; ")}.</p>
      <div className="signal-now-row flex items-stretch">
        <span className="signal-now-label bg-ink text-paper display text-sm px-4 py-3 min-h-[44px] shrink-0 inline-flex items-center gap-2">
          <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-citron animate-pulse" />
          NOW
        </span>
        <div className="flex-1 overflow-hidden flex items-center" aria-hidden="true">
          <div className="marquee-track flex animate-marquee whitespace-nowrap">
            {[...now, ...now].map((item, i) => (
              <span key={i} className="mono text-xs text-ink-soft inline-flex items-center">
                <span className="mx-4">{item}</span>
                <span className="text-accent">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
