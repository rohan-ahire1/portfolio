"use client";

import { site } from "@/lib/content";
import { useEffect } from "react";

let logged = false;

export function ConsoleNote() {
  useEffect(() => {
    if (logged) return;
    logged = true;
    console.log(
      "%c ROHAN. %c VOL. 01 / PERSONAL ISSUE %c\n\nInspecting the source? Correct instinct.\nThe whole thing is hand-set Next.js + Tailwind, no template.\nWant to talk shop? " +
        site.email,
      "background:#e2472f;color:#fafaf7;font-family:monospace;font-size:14px;padding:4px 8px;",
      "background:#151515;color:#fafaf7;font-family:monospace;font-size:14px;padding:4px 8px;",
      "color:#66645f;font-family:monospace;font-size:12px;",
    );
  }, []);

  return null;
}
