---
title: Vaultly
headline: Vaultly, a secrets manager from scratch
year: Side project
# Position in the timeline: lower numbers come first.
order: 8
when: May 2026 to now
place: My own
role: Solo
short: A secrets manager for teams, written from scratch in Go and Next.js.
summary: A secrets manager for teams, planned around project vaults, access that expires, and an audit log. The sign-in backend is done and tested; workspaces, then vaults and secrets, come next.
points: []
stack: [Go, Chi, sqlc, Next.js, TypeScript, PostgreSQL, Docker, GitHub Actions]
# A small drawing beside the entry on the home page, and its note.
sketch: vault
margin: built from scratch, to understand every layer.
# What came of it, in one line under the row on the home page.
outcome: "From scratch: sign-in with token rotation and theft detection, done and tested."
inShort:
  what: A secrets manager for teams, with project vaults, access that expires, and an audit log.
  did: All of it, from scratch; a Go API, a Next.js web app, PostgreSQL, and a decision record for every significant choice.
  result: Sign-up, sign-in, token rotation with theft detection and password reset work, with about 145 Go tests. Workspaces come next, then vaults and secrets.
---

## Why I’m building it

Teams pass API keys, passwords, SSH keys and environment files around in chat, email and spreadsheets. It works until it doesn’t, and it leaves no record of who saw what. The tools that fix this are often too heavy or too expensive for a small team.

I wanted to build one myself, from the ground up, to understand every layer of it.

## What it is

The plan: secrets live in project vaults. Access is controlled by role, people can ask for access and get it for a limited time, and every touch of a secret goes into an audit log. A secret can also be shared with someone outside the team through a link that expires.

## How it’s built

Today there are two parts: a Go API and a Next.js web app, with PostgreSQL as the store. The design adds a third, a Go worker for background jobs, and two more pieces around it.

- The browser talks to the Go API over HTTPS. A WebSocket hub for live updates is planned.
- The API reads and writes PostgreSQL. Background jobs will go on a Redis queue.
- The worker will take jobs off that queue. It already shares one codebase with the API, though it doesn’t take jobs yet.

![The browser runs the Next.js web app, which calls the Go API over HTTPS and gets live updates from a WebSocket hub. The API reads and writes PostgreSQL and puts background jobs on a Redis queue, which the Go worker takes them from. The worker is the same Go code as the API.](diagram:vaultly "The design: three running parts and two stores. The API, the web app and PostgreSQL run today; the dashed parts are planned.")

> margin: 23 decision records so far. Past me keeps having opinions.

Every significant choice gets an architecture decision record. They cover things like using sqlc instead of an ORM, signing tokens with RS256, encrypting secrets with AES-256-GCM, making refresh token rotation atomic, and moving the API from Gin to Chi to stay closer to Go’s own `net/http`.

## Sign-in, done properly

Sign-in is the part a secrets manager can least afford to get wrong, so it came first, and it’s the part that’s finished.

- **Short-lived access, rotating refresh.** An access token lasts 15 minutes. The refresh token sits in a cookie scripts can’t read, and every refresh swaps it for a new one in a single transaction, so a crash halfway can’t leave someone signed out with no valid token.
- **Catching a stolen token.** If an old refresh token ever comes back, someone has a copy, so every session that person has is ended. For a while this check was dead code: the lookup skipped revoked tokens, so a replayed one just looked unknown. Now the lookup returns them on purpose, with a comment warning the next person not to filter them out.
- **One refresh at a time.** The web app makes sure only one refresh is in flight. Two at once would look exactly like a stolen token.
- **Passwords with Argon2id**, because bcrypt quietly ignores everything past 72 bytes.
- **A password reset that ends every session**, all in one transaction.
- **About 145 Go tests**, including integration tests against a real PostgreSQL in a container, which check, among other things, that a replayed token signs that person out everywhere and that expired tokens are refused.

![Each refresh swaps this browser’s refresh token for a new one: token 1 for token 2, token 2 for token 3, and the old ones are marked used. Then a copy of token 1 comes back. It was already used, so someone has a copy, and every session this person has is ended.](lab:token-rotation "Copy the cookie, then refresh in either order: whoever comes second gives the copy away.")

## Devlog

Newest first. A line goes here whenever something lands.

- **27 to 28 Aug 2026.** A design system of its own, and every public page rebuilt in it. Then the start of the signed-in app: a sidebar, a top bar, and places for workspaces and settings, on a branch.
- **1 Aug.** Integration tests against a real PostgreSQL in a container, in their own CI job. They prove that a password reset answers the same for an email with no account, and that expired tokens are refused.
- **29 Jul.** A hand-written OpenAPI 3.1 description of the API, with Swagger UI to try it.
- **27 to 28 Jul.** Moved the HTTP layer from Gin to Chi, with a new decision record replacing the old one. Logging for production: UTC times, sampling, and a level that can change.
- **22 to 23 Jul.** Passwords moved from bcrypt to Argon2id. Reset and verification tokens no longer come back in API responses, signing keys must be at least 2,048 bits, and a password reset happens in one transaction.
- **14 to 15 Jul.** A week of refactoring. It turned up that the stolen-token check was dead code, and brought it back. Refresh-token rotation became a single transaction.
- **12 Jul.** Every pull request now has to pass lint, formatting, tests and a build in CI, which replaced the pre-commit hooks.
- **27 to 30 May.** The web app: public pages, then the sign-in screens, with the refresh token in a cookie and a silent refresh.
- **24 to 25 May.** The sign-in backend in two days: accounts, password hashing, signed access tokens, refresh tokens with rotation and sign-out, then password reset, email verification and unit tests.
- **16 to 17 May.** Started with the documents, what it is and the milestones, then the foundation.

## Where it stands

The repository is private, and it’s still being built.

- **Working and tested:** sign-up, sign-in, token refresh with rotation and theft detection, sign-out, password reset and email verification in the API, though emails aren’t sent yet; the web app’s sign-in and public pages; a CI pipeline that lints, tests and builds every change.
- **In progress:** the app’s shell, with its sidebar, command palette and workspace switcher, on a branch.
- **Designed, not started:** workspaces, vaults, encrypted secret storage, access requests, share links, the audit log, background jobs and live notifications.
