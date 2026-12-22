# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (chosen by the owner, moved from Next.js in December 2026). Every page is statically generated, with a few small scripts and no framework in the browser. Work entries are Markdown files in `content/work/`, notes are Markdown files in `content/notes/`, drawings are SVG files in `content/diagrams/`, and everything else a visitor reads is in `content/site.ts`.

## Users

Startup founders first, then freelance clients, then fellow engineers. Founders and clients are deciding whether this person can take a product from idea to production; engineers are reading to see how the owner thinks. Most arrive from a link and stay a few minutes.

## Product Purpose

A personal site for a product engineer. It shows real work and how the owner thinks, so that a founder or client writes an email. Success is an email to shravank120@gmail.com.

## Positioning

A product engineer who takes systems apart to see why they work, then builds them again: curious, first principles, and comfortable from the screen down to Linux hosts, TLS and signing keys. The owner is employed (software engineer at Interas Labs since Jan 2025) and open to the right full-time role, remote or relocating, and takes on freelance projects: first versions of products, backends and APIs, and getting to production safely.

## Operating Context

Visitors arrive from a profile, a message or a shared link. Founders skim the home page and one story; engineers read stories and notes in full.

## Capabilities and Constraints

- Pages: home, Work (the full timeline), one page per story, Notes and one page per note, About (who the owner is, how they work, "Work with me" and the full résumé with a PDF). Old addresses (`/projects`, `/blog`, `/resume`, `/contact`) redirect through `public/_redirects`.
- Display name "Shravan Kumar" (full name "C S Shravan Kumar" on the résumé), title "Product engineer", headline "Curious how it all works, down to the last part.", all confirmed by the owner.
- Voice: plainspoken and a little wry, first person, short sentences. Work leads, with real personality. No photo.
- NDA: most work is under NDA. Titles are descriptions, never codenames; no client names, business domains, account IDs or real screenshots. Drawings stand in for screenshots, Vaultly's included, so every story looks the same. The owner's employer agreed to the work being described in general terms.
- Two deep stories (AI agent governance platform; enterprise map and data tool), each with a "What broke" part, plus a Vaultly page, which links to its code: it is open source, and the one project a visitor can read. Every other entry appears only in the timeline.
- Notes are "how things actually work" pieces. The first, "umask 077 and the file nobody could read", was drafted from the owner's work log and approved by the owner.
- The résumé PDF (`public/resume.pdf`) is made from the About page by `npm run resume`; it carries no phone number.
- Deploys as static files to Cloudflare Pages from the public GitHub repository `shravan-7/portfolio`, at `csshravankumar.pages.dev` until the owner buys a domain.

## Evidence on Hand

The owner's commits and work logs in six work repositories from Ardelis Technologies and Interas Labs, read with the owner's permission; the owner's answers in the planning rounds (hobbies: surfing at Mulki, chess online and over the board, poker with friends, cricket as an all-rounder, travelling India); the old résumé for education and the Ardelis internship; the Vaultly repository and screenshot. Copy was drafted for the redesign and approved by the owner before it went on the site.

Future work must not fabricate any of these. Never add a plausible-looking invented project, employer, number, quote or outcome; claims come from the commits and logs, and team work says what the owner's own commits show.

## Product Principles

1. Show how the owner thinks, not just what was built: decisions, and what broke.
2. Truth over polish. Only real work, real numbers and real mistakes.
3. A human, not a template: the owner's voice, the margin notes, real details from life off the clock.
4. One outcome: everything leads to an email.

## Brand Commitments

- **Minimal, by the owner's choice (Nov 2026).** After comparing eleven prototype directions, the owner chose a minimal, text-first site in one narrow column, with Lee Robinson's and Rauno Freiberg's personal sites as the bar for restraint and craft, and asked that it keep a personal touch and stay unique. The personal touch lives in behaviour (such as the headline that comes apart), not decoration. Two other directions, a 1960s product manual and a system-design whiteboard, were kept for reference until December 2026; they are in the git history, in `prototypes/` before commit 9b9424a.
