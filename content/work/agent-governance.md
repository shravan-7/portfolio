---
title: AI agent governance platform
# The page heading when this entry has a full story.
headline: Teaching AI agents to ask permission
# Shown in the date column, and used to sort: newest start first.
year: "2026"
# Position in the timeline: lower numbers come first.
order: 1
when: Sep 2026 to now
place: Interas Labs
role: Backend and deployment, plus some of the console
# One line for the home page.
short: A control plane that decides which tools an AI agent may call, and keeps a tamper-proof record of what it did.
summary: A control plane that deploys AI agents on AWS, decides which tools each one may call, and keeps a record of what happened that nobody can quietly edit.
points:
  - "Made the audit trail tamper-proof: checkpoints signed with a key the database can't reach, and audit packs anyone can check offline."
  - "Governed agent sandboxes: policy bundles the platform signs, a check at the gateway that refuses anything unsigned, and a kill switch."
  - "Ran those sandboxes on machines the platform doesn't own, including one outside AWS, with signed commands and key rotation without a gap."
  - "Built the checks that connect someone's AWS account, and measured how long it takes for a revoked permission to stop an agent."
  - "Built the deployment setup almost alone: TLS edge, secrets split by environment, CI/CD with no long-lived keys, backups and an incident log."
stack: [TypeScript, NestJS, PostgreSQL, AWS KMS, IAM, Bedrock AgentCore, Cedar, Docker, GitHub Actions]
# A note in the margin beside this entry.
margin: the audit trail survives someone who owns the database.
# A small drawing beside the entry on the home page.
sketch: chain
# The story in three lines, at the top of its page.
# What came of it, in one line under the row on the home page.
outcome: "A rewritten audit event is caught, even by the database's owner."
inShort:
  what: A control plane that deploys AI agents on AWS, decides which tools each one may call, and records what they did.
  did: Made the audit trail tamper-proof, governed agent sandboxes on our servers and on machines we don't own, and built almost all of the deployment setup.
  result: A rewritten audit event is caught even by someone who owns the database, and forged, expired or replayed commands are refused on a live host outside AWS.
---

## The problem

Getting an AI agent to call a real tool is easy now. The hard part is everything around it. Which tools is this agent allowed to touch? Who said so? And when something goes wrong, can you prove what it actually did?

The platform answers those three questions. It deploys agents onto AWS, decides which tools each one may call through written policies, and records every decision. I worked on the backend and some of the console, and built the deployment setup.

## A record nobody can quietly rewrite

An audit log is only useful if you can trust it. Ours already linked every event to the one before it with a hash, so changing one event breaks every link after it.

The trouble is that the chain lives in the same database as the data. Anyone who owns that database can lift the locks, change an event, recompute every hash after it, and the chain still checks out. It's tamper-evident against everyone except the people you most need it to catch.

So I added a signature from outside the database. Every few minutes the backend asks AWS KMS to sign the newest point in the chain. Each hash already covers everything before it, so one signature vouches for the whole history up to that point. The database never holds the private key.

![Five audit events linked by hashes, with a checkpoint signed by KMS pinned to the newest. Event 3 is rewritten and every later hash recomputed: the links still agree with each other, but the signed checkpoint no longer matches.](diagram:hash-chain "Rewrite one event and recompute the rest: the chain still agrees with itself, but not with the signature.")

Then I tested it the way an attacker would. With two checkpoints signed, I took full ownership of the table, rewrote event 3 and recomputed every hash after it. The old check said the chain was intact. Both signed checkpoints said it wasn't, and the backend refused to sign anything new on top of a broken chain.

Auditors can also download a signed pack of the trail and check it offline with a small script, using nothing of ours. The script won't pass unless you tell it which key to expect. A key shipped inside the pack only proves the pack agrees with itself.

## Sandboxes that only take signed orders

Agents can also run in sandboxes, behind a gateway that controls what each one may reach. Teammates got the first sandboxes running; I built the governance around them.

- **Signed policy bundles.** Each sandbox's rules are published as a bundle the platform signs.
- **A check in front of the gateway.** A small service refuses any change to a sandbox that the platform didn't sign, and reports what it refused to the audit trail.
- **A kill switch.** One action cuts a running sandbox off.
- **Rotation.** Tooling to swap signing keys and certificates, and certificates that renew themselves.

## Agents on machines we don't own

Some teams want to run agents on their own servers, not ours. That means sending commands to a machine we don't control, over a network we don't trust.

The machine registers with a certificate request over mutual TLS, and the small host agent on it only ever connects out. It only runs commands the platform has signed, and they are signed when they're queued, not when they're delivered, so writing a row into the database doesn't get anything signed. I tested every way a command could be wrong on a live machine outside AWS. A forged command, an expired one, one dated in the future, one meant for a different host, and a replay of a real one were all refused, each with a clear reason.

![The platform signs a command and relays it to a host agent on the customer's machine, which runs it in a sandbox. Forged, expired, future-dated, wrong-host and replayed commands stop at the host agent.](diagram:signed-relay "Only a command the platform signed, for this host, right now, and never seen before, reaches the sandbox.")

- **Key rotation without a gap.** The host trusts both the old and the new key for a while, so a signing key can be swapped with no downtime.
- **Working offline.** If the host loses its connection, it keeps refusing what it should, stores the refusals, and sends them to the audit trail when it's back. If that store fills up, it drops the oldest events and reports how many.
- **No stored AWS keys on a non-AWS host.** The machine proves who it is with a certificate (IAM Roles Anywhere), not a secret in a file.

## How fast does "no" arrive?

Taking an agent's access away is only useful if it takes effect quickly. So I measured it: from the moment someone asks the platform to revoke a permission, how long until the gateway refuses the agent's next call? I ran each path 20 times, with calls going out about five times a second.

- **AWS on its own**, deleting the permission directly: a median of 3.0 seconds, and 6.3 at worst.
- **Through the platform**: a median of 7.9 to 10.7 seconds depending on the path, and 26.4 at worst.

![Every run, in seconds from the revoke request to the first refused call. Deleting the permission in AWS directly: median 3.0, worst 6.3. Through the platform, suspending one agent's access: median 7.9, worst 10.2. Suspending the whole agent: median 9.4, worst 20.0. Disabling the policy: median 10.7, worst 26.4.](diagram:revoke-time "Each circle is one run. Suspending the whole agent shows 19, because one run lost its network connection on the testing side.")

The write-up also says what the test doesn't show: the calls came from a stand-in role, not from a deployed agent.

## The deployment setup

I built the setup that runs the platform, almost entirely on my own: all but two of its commits.

- An nginx edge with Let's Encrypt certificates that renew themselves, and HSTS turned on only after a forced renewal proved the renewal works.
- Secrets read from SSM at deploy time. Each environment's server is explicitly denied the other environment's secrets.
- GitHub deploys to AWS through OIDC, with no long-lived keys. Every action is pinned to a commit, and a bad deploy rolls back with one command.
- Postgres only accepts TLS connections, and is backed up off the server to S3.
- An incident log: what broke, why, and what changed so it can't happen the same way again.

## Smaller pieces

- **Account onboarding checks.** A ladder of checks that says exactly which step of connecting someone's AWS account failed, with an "Explain" button that says why in plain English.
- **Policy preview.** See what a policy change would block, or run it in log-only mode, before it takes effect.
- **Policies in plain English.** Cedar policies explained in a sentence, and drafted from one. The model only picks from a fixed list; code writes the policy.
- **Following one run.** Every event from one agent run, in order, with an export that can't smuggle formulas into a spreadsheet.
- **Security fixes.** Closed a route that let any signed-in user queue privileged tasks, two ways around the check on outbound addresses, and environment names that could hide look-alike characters.

## What broke

> margin: the same installer had another bug, with its own note: [umask 077 and the file nobody could read](/notes/umask-077).

- **A 4 KB limit that only the real thing found.** KMS refuses to sign a raw message over 4,096 bytes. Every mocked test passed. The first live run made an unsigned audit pack, because real manifests are bigger than that. The fallback did its job and said why in the pack. The fix was to sign the SHA-256 digest instead, which is the same signature a verifier checks. [The full note](/notes/kms-4kb).
- **The installer that quietly dropped credentials.** Re-running the host installer without one set of options regenerated its config without the credential helper, and the gateway lost its AWS access. Now the installer notices an existing setup and stops with "Nothing was installed" unless you opt out on purpose.
- **A file that changed on disk but not in the container.** The installer rewrote trusted-key files by replacing them, which creates a new file. A running container kept the old one, so after a key rotation the host trusted only the old key. Any file mounted on its own now gets written in place. [The full note](/notes/bind-mount-inode).
- **A trust policy AWS refused without saying so.** Connecting an account needs a role the platform can assume, with session tags. With the tag permission in the same statement as the external ID condition, AWS refuses the tags and gives no reason. The role template now splits them, and the onboarding checks warn about the combined shape.
- **A database that stayed down for 31 hours.** After a routine patch reboot, Postgres shut down so cleanly and so fast that Docker recorded it as stopped on purpose, and its restart policy never brought it back. The health check stayed green the whole time, because it only checked the edge. Every long-running service now restarts always, and the incident log says any probe must check the API, not just the edge.

## How I work on this

> margin: the mistakes section is usually the longest. That's the point.

The team's rule is that real AWS is the bar: a change that touches AWS isn't done until it has run against a real account. Each of us keeps a written log of our changes, including what wasn't tested live and the mistakes made along the way. It's the most useful file in the repository.
