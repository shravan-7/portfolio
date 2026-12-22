---
title: Music industry platform
year: 2024–25
# Position in the timeline: lower numbers come first.
order: 7
when: Oct 2024 to Feb 2025
place: Ardelis Technologies
role: Intern, and the main developer
short: My first production app, built almost entirely by me during my internship.
summary: A web platform where record labels and artist managers keep their artists, releases, contracts, tasks and files. I wrote 173 of its 195 commits, and almost all of the code that’s still there.
points:
  - "Company accounts with email invitations, and every record kept inside its own company."
  - "Contracts generated as PDFs, a task system with dependencies and templates, and spreadsheet import that checks every row before saving."
  - "Moved file storage into its own FastAPI service on Google Drive, with short-lived signed tokens between the services and a Redis cache."
  - "Moved the Vue frontend to Vite, Pinia and the Composition API, and pushed notifications to each company live over WebSockets."
  - "Docker, nginx, certificates that renew themselves, encrypted backups, and sign-out through Redis."
stack: [Python, Flask, FastAPI, Vue 3, Pinia, Vite, PostgreSQL, Redis, Google Drive API, Docker, nginx]
# What came of it, in one line under the row on the home page.
outcome: "My first production app: I wrote 173 of its 195 commits."
---
