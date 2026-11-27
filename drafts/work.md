# Work

Everything since my first production app, newest first. Most of it is under
NDA, so the titles describe the work instead of naming it, and the pictures are
diagrams instead of screenshots.

---

## 2026 · AI agent governance platform

**Interas Labs · Aug 2026 to now · backend and deployment, in a small team**

A control plane that deploys AI agents on AWS, decides which tools each one may
call, and keeps a record of what happened that nobody can quietly edit.

- Built the tamper-proof audit trail: a hash chain, plus checkpoints signed with
  a key the database can't reach.
- Ran governed agent sandboxes on machines the platform doesn't own, including
  one outside AWS, with signed commands and key rotation without a gap.
- Built the deployment setup almost alone: TLS edge, secrets, CI/CD with no
  long-lived keys, backups and separate environments.

TypeScript · NestJS · Prisma · PostgreSQL · Redis · AWS (KMS, IAM, SQS, SSM,
Bedrock AgentCore) · Cedar · Docker

**Read the full story →**

---

## 2026 · A production setup and safe AI actions for a document assistant

**Interas Labs · Sep to Oct 2026 · production platform and approval rules**

An internal tool that reads a team's notes and conversations, pulls out the
decisions, and publishes them once someone approves.

- Took it to production: Docker images, a CI pipeline with real database tests,
  EC2 deploys from GitHub with no stored keys, TLS and off-site backups.
- Wrote the rules for when the AI may act. Nobody can approve their own change,
  an approval can't overwrite a document someone else changed, and a publish
  that fails halfway is rolled back.

Next.js · TypeScript · Prisma · PostgreSQL · Docker · GitHub Actions · AWS

---

## 2026 · One server for every demo agent

**Interas Labs · Sep to Nov 2026 · platform**

A shared platform where each demo agent is a folder with one manifest. Merging
to `main` builds it, ships it and serves it on its own HTTPS address.

- Pull requests build and test but never deploy. Deploys are health-checked and
  roll back with one command.
- No long-lived cloud credentials anywhere: GitHub reaches AWS through OIDC, and
  the server uses its own role.
- A synthetic data generator that gives the same data every time from the same
  seed, so a demo can be reset in one command.

Docker · nginx · GitHub Actions · AWS (ECR, SSM, IAM) · Python

---

## 2025–26 · Audience-building web app

**Interas Labs · Nov 2025 to Mar 2026 · main frontend contributor, in a larger team**

An enterprise app where teams build data segments, size them and send them out.

- Built sign-in on top of the company directory, with write access that changes
  depending on which client you're working in.
- Moved repeated screens onto shared components, so every list, badge and
  dialog behaves the same.
- Added keyboard navigation and screen reader support across the app.

Angular · TypeScript · RxJS · Spring Boot

---

## 2025–26 · Enterprise map and data tool

**Interas Labs · Apr 2025 to Aug 2026 · main frontend contributor, plus some of the APIs**

Analysts build nested regions out of thousands of small areas, check them on a
map and in big tables, and send them off for processing.

- Built most of the region workflow: the map, the trees, file import with
  validation, and long jobs that run in the background.
- Took the hierarchy from six levels to twenty without breaking any existing data.
- Wrote Java APIs for the admin screens: CRUD, schema changes, bulk import and
  a change history.

Angular · TypeScript · RxJS · AG Grid · Mapbox GL · Java · JAX-RS · Hibernate ·
PostgreSQL

**Read the full story →**

---

## 2025 · Shelf-layout renderer

**Interas Labs · Feb to Apr 2025 · built the frontend**

A 2D canvas that draws store fixtures, shelves and products to scale.

- Zoom, pan, keyboard control, measuring tools, and switching between inches,
  centimetres and pixels.
- Cached product images so a busy shelf redraws smoothly.
- Packaged as a web component so another app can embed it.

Angular · TypeScript · HTML Canvas · NgRx

---

## 2024–25 · Music industry platform

**Ardelis Technologies · Sep 2024 to Jan 2025 · intern, and the main developer**

A web platform for record labels and artists to manage releases, contracts,
contacts and files. I wrote 173 of its 195 commits.

- A Flask API, a Vue 3 frontend, and a separate FastAPI service for file storage.
- Live updates over WebSockets, and sign-out handled through Redis.
- Docker, nginx and scripts that set up SSL certificates automatically.

Python · Flask · FastAPI · Vue 3 · PostgreSQL · Redis · Docker · nginx

---

## Side project · Vaultly

**Mine · 2026 · solo**

A secrets manager for teams: project vaults, access that expires, and an audit
log. Built from scratch in Go and Next.js. Sign-in, token rotation and the
deploy pipeline work today; storing secrets is being built next.

Go · Next.js · PostgreSQL · Redis · Docker

**Read about it →** (the existing Vaultly page, rewritten in this voice)
