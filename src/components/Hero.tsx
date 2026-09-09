"use client";

import { Magnetic } from "@/components/Magnetic";
import { marquee, site } from "@/lib/content";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Fragment } from "react";

const MarketStatus = dynamic(
  () => import("@/components/MarketStatus").then((m) => m.MarketStatus),
  { ssr: false },
);

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const nameWords = site.name.toUpperCase().split(" ");
  let charIndex = 0;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16 md:pt-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="grid grid-cols-2 gap-x-4 gap-y-2 border-b border-rule py-3 mono text-[11px] text-ink-soft md:grid-cols-4 md:text-xs"
        >
          <span>VOL. 01 / PERSONAL ISSUE</span>
          <span className="hidden md:block md:text-center">
            <MarketStatus />
          </span>
          <span className="text-right md:text-center">{site.location}</span>
          <span className="col-span-2 md:col-span-1 md:text-right">{site.role}</span>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-4 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <h1
              className="display max-w-[10ch] text-[clamp(4.1rem,12.5vw,10.5rem)] leading-[0.86] text-ink"
              aria-label={site.name}
            >
              {nameWords.map((word, w) => (
                <Fragment key={`${word}-${w}`}>
                  <span className="inline-block whitespace-nowrap">
                    {word.split("").map((ch, i) => (
                      <motion.span
                        key={`${ch}-${i}`}
                        className="inline-block"
                        initial={{ y: "110%", rotate: 6 }}
                        animate={{ y: "0%", rotate: 0 }}
                        transition={{
                          duration: 0.75,
                          delay: 0.35 + charIndex++ * 0.035,
                          ease,
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                  {w < nameWords.length - 1 && " "}
                </Fragment>
              ))}
              <span className="text-accent">.</span>
            </h1>
          </div>

          <div className="md:col-span-4 md:pb-1">
            <motion.p
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease }}
              className="max-w-[34ch] text-xl leading-snug text-ink-soft md:text-2xl"
            >
              {site.tagline}
            </motion.p>

            <motion.div
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 1.05, ease }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  data-cursor="READ"
                  className="display inline-flex min-h-[44px] items-center border border-ink bg-ink px-5 py-3 text-sm text-paper transition-colors duration-200 hover:border-accent hover:bg-accent md:text-base"
                >
                  READ THE WORK <span aria-hidden className="ml-2 text-accent">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODE ↗"
                  className="display inline-flex min-h-[44px] items-center border border-ink px-5 py-3 text-sm text-ink invert-hover md:text-base"
                >
                  GITHUB
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>

      <p className="sr-only">Tools of the trade: {marquee.join(", ")}.</p>
      <div className="overflow-hidden border-y border-rule bg-paper-2" aria-hidden="true">
        <div className="marquee-track flex animate-marquee whitespace-nowrap py-3">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={`a-${i}`}
              className="display mx-6 inline-flex items-center gap-6 text-lg text-ink md:mx-10 md:text-2xl"
            >
              {item}
              <span className="text-accent" aria-hidden>+</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
