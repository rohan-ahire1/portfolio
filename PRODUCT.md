# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Hiring teams: recruiters and engineering managers at remote-first US/EU companies (and companies in Pune/Mumbai) deciding whether to interview Rohan for a full-stack or AI engineering role. They usually arrive from a resume, LinkedIn, or an application link, skim for under a minute, and decide whether to dig in or reach out.

## Product Purpose
rohanahire.com is Rohan Ahire's personal portfolio. Success is a hiring team leaving convinced he ships whole products, opening at least one live project, and then downloading the resume or emailing him.

## Positioning
Rohan takes products from idea to live software on his own: payments, data pipelines, AI tooling, and the interface and design layer. The proof is that the projects are real and running (Recoup, Pointer, Flaggo, the concept sites), not just mockups or repos.

## Operating Context
- Day job: Software Engineer II at Pattern (Sep 2023 – present, promoted from SE I in Oct 2025). This work is under NDA, so it's described in words and numbers, not shown in screenshots.
- Looking for remote US/EU roles, or on-site in Pune/Mumbai.
- Visitors often come straight from the one-page resume, so the site should back it up and add to it, not repeat it.

## Capabilities and Constraints
- Stack: Next.js 16 static export (`output: "export"`), Tailwind v4, Framer Motion. Deployed by rsyncing `out/` to the VPS Caddy root `/var/www/rohanahire.com`.
- Content source of truth: `src/lib/content.ts`.
- Must keep: the resume PDF download (`/resume.pdf`), the email (ahirerohan3.14@gmail.com), GitHub (github.com/rohan-ahire1), LinkedIn (linkedin.com/in/rohan-ahire1), and links to the live projects.
- Flaggo allows iframe embedding from rohanahire.com (CSP frame-ancestors). The other live projects send no frame headers.
- Don't mention GoodShigoto anywhere. The concept sites are presented as Rohan's own, at kokeandstone.rohanahire.com and tideandtimber.rohanahire.com.

## Brand Commitments
- Name: Rohan Ahire.
- Voice: plain words, short sentences, no jargon or hype.

## Evidence on Hand
- Pattern numbers (from the resume): billing and payments for 48+ paying brands; a commission system for 67,000+ ambassadors across 50+ brands; 1,200+ TikTok creators onboarded through the NextWave system; TikTok halo research across 70+ brands ($3M+ monthly GMV); a query cut from ~60s to 0.5s; a zero-downtime Meta Graph API v20→v23 migration.
- Pattern AI tooling: an AI error-triage pipeline (files Linear tickets, raises PRs for simple fixes); a read-only database MCP server used by many engineers with Cursor, Claude Code and Codex; an MCP chat for support staff.
- Awards: 5th of 60+ global teams in Pattern's Innovation Cup 2026 (livestream intelligence for TikTok and Douyin; Rohan led shop and livestream metrics); 4th in Pattern's Clickwars hackathon (CTR prediction model).
- Live projects:
  - Recoup (recoup.rohanahire.com/explore): runs as a demo with sample data and has no real customers.
  - Pointer (pointer.rohanahire.com).
  - Flaggo (flaggo.rohanahire.com).
  - Koke & Stone and Tide & Timber (concept sites).
- Private projects: Scoutline (lead-research engine) and Multibagger (NSE research and paper trading).
- Screenshots in `public/work/` (placeholders for now). Resume at `public/resume.pdf`.
- Photo of Rohan, final screenshots, and screen recordings: the user will provide these later. Build with slots for them; don't invent stand-ins that pass as real.
- Don't fabricate: testimonials, user counts for side projects, revenue, or any metric not listed above.

## Product Principles
1. Show, don't claim. Lead with running work and real numbers.
2. Respect a one-minute skim. The key facts (role, what he ships, how to reach him) should be clear without scrolling far.
3. Every project gets a way to see it live, or an honest note on why it's private.
4. The site itself is evidence of craft. It should feel like something a strong product engineer built.

## Accessibility & Inclusion
Respect prefers-reduced-motion. Text must stay readable at normal contrast, and the site must work fully on a phone, since recruiters often open links on mobile.
