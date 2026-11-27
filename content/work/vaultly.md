---
title: Vaultly
headline: Vaultly, a secrets manager from scratch
year: Side project
# Position in the timeline: lower numbers come first.
order: 8
when: "2026"
place: My own
role: Solo
short: A secrets manager for teams, written from scratch in Go and Next.js.
summary: A secrets manager for teams, with project vaults, access that expires, and an audit log. Sign-in, token rotation and the deploy pipeline work today; storing secrets is being built next.
points: []
stack: [Go, Chi, Next.js, TypeScript, PostgreSQL, Redis, Docker]
# A small drawing beside the entry on the home page, and its note.
sketch: vault
margin: built from scratch, to understand every layer.
# What came of it, in one line under the row on the home page.
outcome: "Built alone, from scratch: sign-in, token rotation and deploys work today."
inShort:
  what: A secrets manager for teams, with project vaults, access that expires, and an audit log.
  did: All of it, alone and from scratch; a Go API and worker, a Next.js web app, PostgreSQL and Redis.
  result: Sign-in, token rotation and the deploy pipeline work today. Encrypted secret storage is next.
---

## Why I'm building it

Teams pass API keys, passwords, SSH keys and environment files around in chat, email and spreadsheets. It works until it doesn't, and it leaves no record of who saw what. The tools that fix this are often too heavy or too expensive for a small team.

I wanted to build one myself, from the ground up, to understand every layer of it.

## What it is

Secrets live in project vaults. Access is controlled by role, people can ask for access and get it for a limited time, and every touch of a secret goes into an audit log. A secret can also be shared with someone outside the team through a link that expires.

## How it's built

Three running parts: a Next.js web app, a Go API, and a Go worker for background jobs. PostgreSQL is the main store, and Redis backs the job queue.

- The browser talks to the Go API over HTTPS, and to a WebSocket hub for live updates.
- The API reads and writes PostgreSQL, and puts background jobs on a Redis queue.
- The worker takes jobs off that queue. It shares one codebase with the API.

![The browser runs the Next.js web app, which calls the Go API over HTTPS and gets live updates from a WebSocket hub. The API reads and writes PostgreSQL and puts background jobs on a Redis queue, which the Go worker takes them from. The worker is the same Go code as the API.](diagram:vaultly "Three running parts and two stores; the API and the worker share one codebase.")

> margin: 23 decision records so far. Past me keeps having opinions.

Every significant choice gets an architecture decision record. They cover things like using sqlc instead of an ORM, signing tokens with RS256, encrypting secrets with AES-256-GCM, and making refresh token rotation atomic.

## Where it stands

The repository is private, and it's still being built.

- **Working today:** sign-up, sign-in, token refresh with rotation, password reset and email verification in the API; the web app's pages; the containers and the CI pipeline.
- **Designed, still being built:** encrypted secret storage, vault membership, access requests, share links and live notifications.
