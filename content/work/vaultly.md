---
title: Vaultly
headline: Vaultly, a secrets manager from scratch
year: "2026"
# Position in the timeline: lower numbers come first.
order: 2
when: May 2026 to now
place: My own
role: Solo, open source
short: An open-source secrets manager that a team runs on its own server.
summary: An open-source secrets manager that a team runs on its own server. Passwords, API keys and environment files live in encrypted vaults, access can be asked for and expires, and every opening is in a log the app can’t edit.
points:
  - "Encrypted vaults with roles, access that expires, share links for people outside the team, and a full history of every secret."
  - "Sign-in with rotating tokens and theft detection, two-factor, and single sign-on with any OpenID Connect provider."
  - "A command line, a GitHub Action and tokens for scripts, so a deploy can fetch its secrets instead of keeping a copy."
stack: [Go, Chi, sqlc, Next.js, TypeScript, PostgreSQL, Redis, Docker, GitHub Actions]
# Where the code is, for an entry anyone can read.
repo: https://github.com/shravan-7/vaultly
# A small drawing beside the entry on the Work page.
sketch: vault
# What came of it, in one line under the row on the home page.
outcome: "Open source: encrypted vaults that a team runs on its own server."
inShort:
  what: A secrets manager for teams, with encrypted vaults, access that expires, and an audit log. Open source, and run on your own server.
  did: All of it, from scratch; a Go API and worker, a Next.js web app, a command line, and a decision record for every significant choice.
  result: Released and self-hostable with Docker Compose, with more than 670 Go tests. No outside security review yet; that is planned before 1.0.
---

## Why I’m building it

Teams pass API keys, passwords, SSH keys and environment files around in chat, email and spreadsheets. It works until it doesn’t, and it leaves no record of who saw what. The tools that fix this are often too heavy or too expensive for a small team.

I wanted to build one myself, from the ground up, to understand every layer of it.

## What it does

Secrets live in shared vaults, encrypted with a key that only your own server holds. Access is controlled by role, people can ask for access and get it for a limited time, and every opening of a secret goes into an audit log.

- **For people outside the team,** a link to one secret that expires, with a limit on views and an optional password. They don’t need an account.
- **For scripts and CI,** service accounts with their own tokens, a `vaultly` command line, and a GitHub Action.
- **For whoever runs it,** images for Docker Compose, imports from other password managers, encrypted exports, and a way to replace the master key without losing anything.

It’s open source, under AGPL-3.0.

## From hosted to self-hosted

> margin: the best reason to change the plan was already in the design.

I planned it as a hosted service, with a free plan and a paid one. The encryption argued against that. The server opens secrets with one master key, so whoever runs the server can read everything on it. On a hosted service, that would be me. When a team runs it, the team holds its own key.

A hosted store for other people’s secrets would also need an audit and someone on call before it had a single user. So the plans and the pricing page came out, the licence went in, and every feature has to work on one machine.

## How it’s built

A Go API, a Go worker and a Next.js web app, with PostgreSQL as the store. The worker sends the email, ends access that has run out and empties the trash.

![The browser runs the Next.js web app, which calls the Go API over HTTPS. The API reads and writes PostgreSQL and puts background jobs on a Redis queue, which the Go worker takes them from. The worker is the same Go code as the API.](diagram:vaultly "Three running parts and two stores, all on one machine if you like.")

> margin: 72 decision records so far. Past me keeps having opinions.

Every significant choice gets an architecture decision record. They cover things like using sqlc instead of an ORM, signing tokens with RS256, encrypting secrets with AES-256-GCM, making refresh token rotation atomic, and moving the API from Gin to Chi to stay closer to Go’s own `net/http`.

## Sign-in, done properly

Sign-in is the part a secrets manager can least afford to get wrong, so it came first.

- **Short-lived access, rotating refresh.** An access token lasts 15 minutes. The refresh token sits in a cookie scripts can’t read, and every refresh swaps it for a new one in a single transaction, so a crash halfway can’t leave someone signed out with no valid token.
- **Catching a stolen token.** If an old refresh token comes back, someone has a copy, so every session that person has is ended. For a while this check was dead code: the lookup skipped revoked tokens, so a replayed one just looked unknown. Now the lookup returns them on purpose, with a comment warning the next person not to filter them out.
- **Two tabs aren’t a thief.** Two tabs share one cookie, so refreshing both at once looked exactly like a stolen token, and signed the person out everywhere. Now a token that comes back within ten seconds of its swap is taken for the other tab. A thief that quick is caught a little later instead of at once, and the decision record says so.
- **Passwords with Argon2id**, because bcrypt quietly ignores everything past 72 bytes.
- **Two-factor**, by an authenticator app or an email code, and required for owners and admins.

![Each refresh swaps this browser’s refresh token for a new one: token 1 for token 2, token 2 for token 3, and the old ones are marked used. Then a copy of token 1 comes back. It was already used, so someone has a copy, and every session this person has is ended.](lab:token-rotation "Copy the cookie, then refresh in either order: whoever comes second gives the copy away.")

## A log the app can’t edit

The database itself refuses to change or delete an audit entry, whatever the app asks for. A change and its entry are saved together or not at all, and a secret isn’t shown if its opening can’t be recorded.

It has a limit, and the decision record names it: someone who owns the database can switch the rule off. Catching that takes a signature from outside, which is what I built on the [AI agent governance platform](/work/agent-governance).

## Devlog

Newest first. A line goes here whenever something lands.

- **22 Dec 2026.** v0.4.0: imports from `.env` files, Bitwarden, 1Password and CSV, secure notes, an admin area, and single sign-on with any OpenID Connect provider.
- **19 Dec.** v0.3.0: service accounts, the `vaultly` command line, a GitHub Action, and a promise about what may change in the API, checked in CI.
- **18 Dec.** v0.2.0: a list of where you’re signed in, a way back in after losing every second factor, a strict content security policy, and the whole web app redesigned.
- **15 Dec.** v0.1.0, the first release.

<details class="fold">
<summary>Before the first release</summary>

- **13 to 14 Dec.** Search, warnings before a secret expires, comparing versions, key rotation and exports. Then the decision to drop the paid plan and go open source.
- **5 to 8 Dec.** Workspaces, vaults, encrypted secrets with their history, the audit log and share links. Then members, roles, access requests, two-factor, and sign-in with Google and GitHub.
- **27 to 28 Aug.** A design system of its own, and every public page rebuilt in it. Then the start of the signed-in app: a sidebar, a top bar, and places for workspaces and settings.
- **1 Aug.** Integration tests against a real PostgreSQL in a container, in their own CI job. They prove that a password reset answers the same for an email with no account, and that expired tokens are refused.
- **29 Jul.** A hand-written OpenAPI 3.1 description of the API, with Swagger UI to try it.
- **27 to 28 Jul.** Moved the HTTP layer from Gin to Chi, with a new decision record replacing the old one. Logging for production: UTC times, sampling, and a level that can change.
- **22 to 23 Jul.** Passwords moved from bcrypt to Argon2id. Reset and verification tokens no longer come back in API responses, signing keys must be at least 2,048 bits, and a password reset happens in one transaction.
- **14 to 15 Jul.** A week of refactoring. It turned up that the stolen-token check was dead code, and brought it back. Refresh-token rotation became a single transaction.
- **12 Jul.** Every pull request now has to pass lint, formatting, tests and a build in CI, which replaced the pre-commit hooks.
- **27 to 30 May.** The web app: public pages, then the sign-in screens, with the refresh token in a cookie and a silent refresh.
- **24 to 25 May.** The sign-in backend in two days: accounts, password hashing, signed access tokens, refresh tokens with rotation and sign-out, then password reset, email verification and unit tests.
- **16 to 17 May.** Started with the documents, what it is and the milestones, then the foundation.

</details>

## Where it stands

Everything on this page works today, and it’s still under active development. Next come notifications, webhooks and live updates. Before 1.0, a security review by someone who isn’t me.
