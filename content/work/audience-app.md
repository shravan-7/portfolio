---
title: Audience-building web app
year: 2025–26
# Position in the timeline: lower numbers come first.
order: 4
when: Nov 2025 to Mar 2026
place: Interas Labs
role: Top frontend contributor, in a team of about fifteen
short: "Top frontend contributor: composite audiences, permissions per client, shared components."
summary: An enterprise app where teams build audiences from what people buy, see how big they are, and send them to ad platforms.
points:
  - "Built composite audiences: drag audiences together with AND, OR and AND NOT, with guards against deleting one that a composite still uses."
  - "Wrote the steps behind building a batch of audiences: what each step needs first, picking up where you left off, editing any step, and size estimates that update live."
  - "Built the permissions on top of the company directory, with write access that changes depending on which client you’re working in, and a guard on every screen."
  - "Wrote most of the shared components and a list library that all seven list screens use, and added keyboard navigation and screen reader support."
  - "Made one build serve every environment, and set up Docker, CI with rollback, a job that keeps two copies of the code in sync, and the end-to-end test pipeline."
stack: [Angular 19, TypeScript, RxJS, Signals, Docker, nginx, GitHub Actions, Playwright]
# What came of it, in one line under the row on the home page.
outcome: "Audiences built from other audiences, with a guard against deleting one still in use."
---
