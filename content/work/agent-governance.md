---
title: AI agent governance platform
# The page heading when this entry has a full story.
headline: Teaching AI agents to ask permission
# Shown in the date column, and used to sort: newest start first.
year: "2026"
# Position in the timeline: lower numbers come first.
order: 1
when: Aug 2026 to now
place: Interas Labs
role: Backend and deployment, in a small team
# One line for the home page.
short: A control plane that decides which tools an AI agent may call, and keeps a tamper-proof record of what it did.
summary: A control plane that deploys AI agents on AWS, decides which tools each one may call, and keeps a record of what happened that nobody can quietly edit.
points:
  - "Built the tamper-proof audit trail: a hash chain, plus checkpoints signed with a key the database can't reach."
  - "Ran governed agent sandboxes on machines the platform doesn't own, including one outside AWS, with signed commands and key rotation without a gap."
  - "Built the deployment setup almost alone: TLS edge, secrets, CI/CD with no long-lived keys, backups and separate environments."
stack: [TypeScript, NestJS, Prisma, PostgreSQL, Redis, BullMQ, AWS KMS, IAM, SQS, SSM, Bedrock AgentCore, Cedar, Docker, nginx, GitHub Actions]
# A note in the margin beside this entry.
margin: the audit trail survives someone who owns the database.
# A small drawing beside the entry on the home page.
sketch: chain
# The story in three lines, at the top of its page.
# What came of it, in one line under the row on the home page.
outcome: "A rewritten audit event is caught, even by the database's owner."
inShort:
  what: A control plane that deploys AI agents on AWS, decides which tools each one may call, and records what they did.
  did: Built the tamper-proof audit trail, the signed commands for agents on machines we don't own, and almost all of the deployment setup.
  result: A rewritten audit event is caught even by someone who owns the database, and forged, expired or replayed commands are refused on a live host outside AWS.
---

## The problem

Getting an AI agent to call a real tool is easy now. The hard part is everything around it. Which tools is this agent allowed to touch? Who said so? And when something goes wrong, can you prove what it actually did?

The platform answers those three questions. It deploys agents onto AWS, decides which tools each one may call through written policies, and records every decision. I worked on the backend and built the deployment setup.

## A record nobody can quietly rewrite

An audit log is only useful if you can trust it. Ours already linked every event to the one before it with a hash, so changing one event breaks every link after it.

The trouble is that the chain lives in the same database as the data. Anyone who owns that database can lift the locks, change an event, recompute every hash after it, and the chain still checks out. It's tamper-evident against everyone except the people you most need it to catch.

So I added a signature from outside the database. Every few minutes the backend asks AWS KMS to sign the newest point in the chain. Each hash already covers everything before it, so one signature vouches for the whole history up to that point. The database never holds the private key.

![Five audit events linked by hashes, with a checkpoint signed by KMS pinned to the newest. Event 3 is rewritten and every later hash recomputed: the links still agree with each other, but the signed checkpoint no longer matches.](diagram:hash-chain "Rewrite one event and recompute the rest: the chain still agrees with itself, but not with the signature.")

Then I tested it the way an attacker would. With two checkpoints signed, I took full ownership of the table, rewrote event 3 and recomputed every hash after it. The old check said the chain was intact. Both signed checkpoints said it wasn't, and the backend refused to sign anything new on top of a broken chain.

Auditors can also download a signed pack of the trail and check it offline with a small script, using nothing of ours. The script won't pass unless you tell it which key to expect. A key shipped inside the pack only proves the pack agrees with itself.

## Agents on machines we don't own

Some teams want to run agents on their own servers, not ours. That means sending commands to a machine we don't control, over a network we don't trust.

A small host agent on their machine only runs commands the platform has signed. I tested every way a command could be wrong on a live machine outside AWS. A forged command, an expired one, one dated in the future, one meant for a different host, and a replay of a real one were all refused, each with a clear reason.

![The platform signs a command and relays it to a host agent on the customer's machine, which runs it in a sandbox. Forged, expired, future-dated, wrong-host and replayed commands stop at the host agent.](diagram:signed-relay "Only a command the platform signed, for this host, right now, and never seen before, reaches the sandbox.")

- **Key rotation without a gap.** The host trusts both the old and the new key for a while, so a signing key can be swapped with no downtime.
- **Working offline.** If the host loses its connection, it keeps refusing what it should, stores the refusals, and sends them to the audit trail when it's back. If that store fills up, it drops the oldest events and reports how many.
- **No stored AWS keys on a non-AWS host.** The machine proves who it is with a certificate (IAM Roles Anywhere), not a secret in a file.

## The deployment setup

I built the setup that runs the platform, almost entirely on my own: 55 of its 57 commits.

- An nginx edge with Let's Encrypt certificates that renew themselves, and HSTS turned on only after a forced renewal proved the renewal works.
- Secrets read from SSM at deploy time. Each environment's server is explicitly denied the other environment's secrets.
- GitHub deploys to AWS through OIDC, with no long-lived keys. Every action is pinned to a commit, and a bad deploy rolls back with one command.
- Postgres only accepts TLS connections, and is backed up off the server to S3.

## Smaller pieces

- **Account onboarding checks.** A ladder of checks that says exactly which step of connecting someone's AWS account failed, with an "Explain" button that says why in plain English.
- **Policy preview.** See what a policy change would block, or run it in log-only mode, before it takes effect.
- **Policies in plain English.** Cedar policies explained in a sentence, and drafted from one.

## What broke

> margin: the same installer had another bug, with its own note: [umask 077 and the file nobody could read](/notes/umask-077).

- **A 4 KB limit that only the real thing found.** KMS refuses to sign a raw message over 4,096 bytes. Every mocked test passed. The first live run made an unsigned audit pack, because real manifests are bigger than that. The fallback did its job and said why in the pack. The fix was to sign the SHA-256 digest instead, which is the same signature a verifier checks.
- **The installer that quietly dropped credentials.** Re-running the host installer without one set of options regenerated its config without the credential helper, and the gateway lost its AWS access. Now the installer notices an existing setup and stops with "Nothing was installed" unless you opt out on purpose.
- **A file that changed on disk but not in the container.** The installer rewrote trusted-key files by replacing them, which creates a new file. A running container kept the old one, so after a key rotation the host trusted only the old key. Any file mounted on its own now gets written in place.

## How I work on this

> margin: the mistakes section is usually the longest. That's the point.

The team's rule is that real AWS is the bar: a change that touches AWS isn't done until it has run against a real account. I keep a written log of every change, including what wasn't tested live and the mistakes I made along the way. It's the most useful file in the repository.
