---
title: "KMS won’t sign more than 4\u00a0KB"
date: 2026-11-27
summary: Every mocked test passed. The first run against real AWS made an audit pack nobody had signed.
evidence: "Found on a live run in a real AWS account. The fix has a regression test that signs a 50,000-byte message."
---

Every test passed. Then the first run against real AWS made an audit pack that nobody had signed.

## A pack an auditor can check

On a platform I work on, every action an AI agent takes goes into an audit trail. Auditors can download a pack of that trail and check it offline, with a small script and nothing of ours. For that to mean anything, the pack has to be signed with a key the database can’t reach, so the backend asks AWS KMS to sign it.

The tests mocked KMS, as tests usually do. The mock took the pack, returned a signature, and everything was green.

## Unsigned, and it said so

On the first live run, the pack came out unsigned. The fallback did what it was built to do: it still produced the pack, and said in it why there was no signature. The message was too big to sign.

> margin: a mock agrees with whatever you assumed when you wrote it.

KMS will sign a raw message of at most 4,096 bytes. Real manifests, listing a real trail, are bigger than that. The mock had no limit, because nobody had written one into it, so the size of the test data never mattered.

## Why the limit is there

A signature never covers the message directly. It covers a hash of the message: a short, fixed-size fingerprint. With the usual RSA and ECDSA algorithms, a SHA-256 hash is 32 bytes, whatever the size of what was hashed.

When you send KMS a raw message, it computes that hash itself, then signs the hash. Shipping megabytes to KMS just so it can turn them into 32 bytes is wasteful, so it caps raw messages at 4&nbsp;KB and asks you to do the hashing for anything larger.

![On the left, a message of up to 4 KB goes to KMS, which hashes it with SHA-256 and signs the hash. On the right, a pack of any size is hashed locally to 32 bytes, and only the hash goes to KMS, which signs it. Both produce a signature over the same hash.](diagram:kms-digest "Either way, what gets signed is the same 32-byte hash. Only who computes it changes.")

## Send the hash, not the pack

Hash the manifest ourselves, and send KMS the 32-byte digest instead of the message. In code, roughly:

```ts
const digest = createHash("sha256").update(manifest).digest();

await kms.send(
  new SignCommand({
    KeyId: keyId,
    Message: digest,
    MessageType: "DIGEST",
    // One of the key's SHA-256 algorithms,
    // such as "ECDSA_SHA_256".
    SigningAlgorithm: algorithm,
  }),
);
```

`MessageType: "DIGEST"` tells KMS the hashing is already done. The verifier doesn’t change at all. It hashes the pack and checks the signature against that hash, which is exactly what it did before. The signature covers the same 32 bytes either way. The only difference is where they were computed.

## What the mock didn’t know

- A mock only knows the limits you put in it. Size limits, rate limits and timeouts live in the real service, and only the real service finds them.
- The fallback was worth having. An unsigned pack that says why it’s unsigned is a bug report. A missing pack is an outage.
- On that team the rule is that real AWS is the bar: a change that touches AWS isn’t done until it has run against a real account. This is the kind of bug the rule is there for.

This came from the [AI agent governance platform](/work/agent-governance). Another note from the same platform: [umask 077 and the file nobody could read](/notes/umask-077).
