// Today I learned: short, dated things learned the hard way, newest first on
// the page. One or two sentences each; the longer ones become notes. `text`
// is Markdown (inline only). `link` points at where it happened, if anywhere.

export type Til = {
  date: string;
  text: string;
  link?: { text: string; href: string };
};

export const til: Til[] = [
  {
    date: "2026-11-16",
    text: "Folding case and spaces isn’t enough to stop two names looking the same. A Cyrillic `о`, full-width letters or a zero-width space make `prod` a different string, so new environment names now have to match a plain-letters pattern.",
    link: { text: "Security fixes on the agent platform", href: "/work/agent-governance#smaller-pieces" },
  },
  {
    date: "2026-11-11",
    text: "A CSV cell that starts with `=`, `+`, `-` or `@` is a formula to Excel and Google Sheets. Text that came from somewhere you don’t control gets a leading apostrophe, so it’s shown, never run.",
  },
  {
    date: "2026-09-20",
    text: "Docker’s `restart: unless-stopped` can lose a container across a reboot. Postgres shut down cleanly in under 100\u00a0ms, Docker recorded it as stopped on purpose, and it stayed down for 31 hours. Long-running services now use `restart: always`.",
    link: { text: "What broke on the agent platform", href: "/work/agent-governance#what-broke" },
  },
  {
    date: "2026-09-20",
    text: "A health check that only asks the edge stays green while everything behind it is down. A probe has to touch something only the API can answer.",
  },
  {
    date: "2026-09-18",
    text: "Making a certificate’s key file readable isn’t enough. Certbot creates its `live/` and `archive/` folders readable only by root, so Postgres couldn’t even reach the key, while nginx, whose master process runs as root, never noticed.",
  },
  {
    date: "2026-09-18",
    text: "Turn HSTS on only after a forced renewal has proved the certificates renew. Once browsers remember it, a lapsed certificate can’t be clicked past.",
  },
  {
    date: "2026-09-10",
    text: "In an IAM trust policy, `sts:TagSession` in the same statement as an `sts:ExternalId` condition gets refused when session tags are passed, and AWS doesn’t say why. Give it a statement of its own.",
    link: { text: "What broke on the agent platform", href: "/work/agent-governance#what-broke" },
  },
  {
    date: "2026-08-04",
    text: "A config loader that falls back to a hard-coded address is worse than one that fails. With one build shipped to several environments, a failed load quietly points a whole environment at the wrong server.",
    link: { text: "What broke on the map tool", href: "/work/map-tool#what-broke" },
  },
  {
    date: "2026-07-22",
    text: "bcrypt quietly ignores everything past the first 72 bytes of a password. Vaultly hashes with Argon2id instead.",
    link: { text: "Vaultly", href: "/work/vaultly" },
  },
  {
    date: "2026-07-17",
    text: "An API can answer `200 OK` for a row it never saved, when the database rejects it after the response has gone out. Check required fields before replying.",
    link: { text: "What broke on the map tool", href: "/work/map-tool#what-broke" },
  },
  {
    date: "2026-07-14",
    text: "A check for stolen refresh tokens can be dead code without anyone noticing: if the lookup skips revoked tokens, a replayed one just looks unknown.",
    link: { text: "Vaultly", href: "/work/vaultly" },
  },
];
