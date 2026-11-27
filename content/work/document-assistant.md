---
title: A production setup and safe AI actions for a document assistant
year: "2026"
# Position in the timeline: lower numbers come first.
order: 2
when: Sep to Oct 2026
place: Interas Labs
role: Production platform and approval rules
short: A production setup, and rules for when an AI may act, for a document assistant.
summary: An internal tool that reads a team's notes and conversations, pulls out the decisions, and publishes them once someone approves.
points:
  - "Took it to production: Docker images, a CI pipeline with real database tests, EC2 deploys from GitHub with no stored keys, TLS and off-site backups."
  - "Wrote the rules for when the AI may act. Nobody can approve their own change, an approval can't overwrite a document someone else changed, and a publish that fails halfway is rolled back."
stack: [Next.js, TypeScript, Prisma, PostgreSQL, Docker, GitHub Actions, AWS]
---
