import { Check, X } from "lucide";
import { drawIcon } from "./icon";

// The audit chain from the agent governance story, small enough to break by
// hand. It works the way the real one does: each event's hash is SHA-256 of
// the hash before it, its position and its fields, starting from 64 zeros,
// and a checkpoint signs the newest position with a P-256 ECDSA key. Here the
// key is made in this browser and can't be read back, which stands in for a
// KMS key the database can't reach. Editing the text is someone who owns the
// table; "recompute" is them covering their tracks.

type Row = { seq: number; text: string; prevHash: string; hash: string };
type Fault = { at: number; reason: "link" | "content" };
type Seal = { key: CryptoKeyPair; signature: ArrayBuffer; signedAt: string; signedHash: string };

const GENESIS = "0".repeat(64);
const EVENTS = [
  "policy published: reports-read",
  "agent-7 granted reports-read",
  "agent-7 called read-report: allowed",
  "agent-7 called delete-report: denied",
  "agent-7's access revoked",
];
const EDITABLE = 3;
const encoder = new TextEncoder();
// The pulse that shows which hashes just changed: one box after another,
// down the chain, then the seal.
const STEP_MS = 90;
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const entryHash = (prevHash: string, seq: number, text: string) => sha256(`${prevHash}|${seq}|${text}`);

async function chainFrom(rows: Row[], start: number) {
  const next = rows.map((row) => ({ ...row }));
  for (let i = start; i < next.length; i++) {
    next[i].prevHash = i === 0 ? GENESIS : next[i - 1].hash;
    next[i].hash = await entryHash(next[i].prevHash, next[i].seq, next[i].text);
  }
  return next;
}

// The same checks the real verifier makes, in order: each event points at
// the one before it, and its fields still hash to what's stored.
async function verify(rows: Row[]): Promise<Fault | null> {
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.prevHash !== (i === 0 ? GENESIS : rows[i - 1].hash)) return { at: row.seq, reason: "link" };
    if ((await entryHash(row.prevHash, row.seq, row.text)) !== row.hash) return { at: row.seq, reason: "content" };
  }
  return null;
}

const checkpointMessage = (seq: number, hash: string, signedAt: string) =>
  encoder.encode(`audit-checkpoint.v1|${seq}|${hash}|${signedAt}`);

// A fresh chain, signed at its newest event.
async function begin() {
  const rows = await chainFrom(
    EVENTS.map((text, i) => ({ seq: i + 1, text, prevHash: "", hash: "" })),
    0,
  );
  const key = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]);
  const last = rows[rows.length - 1];
  const signedAt = new Date().toISOString();
  const signature = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key.privateKey,
    checkpointMessage(last.seq, last.hash, signedAt),
  );
  return { rows, seal: { key, signature, signedAt, signedHash: last.hash } satisfies Seal };
}

const LAB = `<div class="lab">
  <ol class="lab-chain" aria-label="The audit chain">${EVENTS.map(
    (_, i) =>
      `<li><span class="lab-event"><span class="lab-word">event </span>${i + 1}</span><code translate="no"></code></li>`,
  ).join("")}<li class="lab-seal" aria-hidden="true"></li></ol>
  <p class="lab-note">The hashes are real SHA-256, and the signature a real P-256 one, made in your browser.</p>
  <label class="lab-edit"><span>What event ${EDITABLE} records. You own the table, so change it: try <em>allowed</em> to <em>denied</em>.</span><input type="text" spellcheck="false" autocomplete="off"></label>
  <p class="lab-actions"><button type="button">Recompute every hash after it</button><button type="button">Start over</button></p>
  <dl class="lab-status"><div><dt>The chain</dt><dd></dd></div><div><dt>The signed checkpoint</dt><dd></dd></div></dl>
  <p class="visually-hidden" role="status"></p>
</div>`;
// How long the verdicts stay put before they are announced, so a screen reader
// isn't talked over while someone types.
const ANNOUNCE_MS = 600;

// Builds the working figure after the still drawing in a figure, and keeps it
// in step with the chain as it is edited, recomputed and started over.
export async function hashChainLab(figure: HTMLElement) {
  let { rows, seal } = await begin();
  // The chain as signed, to tell what has been edited and what recomputed.
  let signed = rows;
  let broken: Fault | null = null;
  let sealHolds = true;
  let recomputed = false;
  let checking = 0;
  let shownHashes = rows.map((row) => row.hash);

  const mount = document.createElement("div");
  mount.className = "lab-mount";
  mount.innerHTML = LAB;
  figure.querySelector(".diagram-frame")?.after(mount);
  figure.dataset.labReady = "";

  const chain = mount.querySelector<HTMLOListElement>(".lab-chain")!;
  const boxes = [...chain.querySelectorAll<HTMLLIElement>(":scope > li:not(.lab-seal)")];
  const sealMark = chain.querySelector<HTMLLIElement>(".lab-seal")!;
  const input = mount.querySelector<HTMLInputElement>("input")!;
  const [recomputeButton, againButton] = mount.querySelectorAll<HTMLButtonElement>(".lab-actions button");
  const [chainStatus, sealStatus] = mount.querySelectorAll<HTMLElement>(".lab-status > div");
  const spoken = mount.querySelector<HTMLElement>("[role=status]")!;
  let announcing: number | undefined;

  function render() {
    const edited = rows[EDITABLE - 1].text !== signed[EDITABLE - 1].text;
    rows.forEach((row, i) => {
      // The edited event keeps its mark after the rest are recomputed over it.
      boxes[i].toggleAttribute("data-edited", row.seq === EDITABLE && edited);
      boxes[i].toggleAttribute("data-redone", recomputed && row.hash !== signed[i].hash);
      boxes[i].querySelector("code")!.textContent = row.hash.slice(0, 6);
    });
    sealMark.toggleAttribute("data-holds", sealHolds);
    sealMark.replaceChildren(
      sealHolds ? drawIcon(Check, "check") : drawIcon(X, "x"),
      sealHolds ? "signed" : "signature fails",
    );
    if (input.value !== rows[EDITABLE - 1].text) input.value = rows[EDITABLE - 1].text;
    recomputeButton.disabled = broken?.reason !== "content";
    againButton.disabled = !edited && !recomputed;

    chainStatus.toggleAttribute("data-bad", broken !== null);
    chainStatus.querySelector("dd")!.textContent = broken
      ? `Broken at event ${broken.at}: its fields no longer match its hash.`
      : recomputed
        ? "Intact. Every hash after the edit was recomputed, so the chain agrees with itself."
        : "Intact. Every event still hashes to what’s stored, and points at the one before.";
    const last = rows[rows.length - 1];
    sealStatus.toggleAttribute("data-bad", !sealHolds);
    sealStatus.querySelector("dd")!.textContent = sealHolds
      ? `Verifies. Event ${rows.length}’s hash is still ${seal.signedHash.slice(0, 6)}, the one that was signed.`
      : `Doesn’t verify. The signature was over ${seal.signedHash.slice(0, 6)}, and event ${rows.length} now hashes to ${last.hash.slice(0, 6)}: something at or before it changed. The key that could re-sign it isn’t in the table.`;
    window.clearTimeout(announcing);
    announcing = window.setTimeout(announce, ANNOUNCE_MS);
  }

  function announce() {
    const verdicts = [chainStatus, sealStatus]
      .map((each) => `${each.querySelector("dt")!.textContent}: ${each.querySelector("dd")!.textContent}`)
      .join(" ");
    if (spoken.textContent !== verdicts) spoken.textContent = verdicts;
  }

  // Every box whose hash just changed lights up in turn, so the cascade a
  // recompute sets off can be seen. Typing changes no hash, so it sets off
  // nothing. With reduced motion the boxes flash together, in place. Returns
  // how many steps the cascade takes.
  function pulse() {
    const before = shownHashes;
    shownHashes = rows.map((row) => row.hash);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = `color-mix(in srgb, ${getComputedStyle(chain).getPropertyValue("--ink").trim()} 35%, transparent)`;
    let step = 0;
    shownHashes.forEach((hash, i) => {
      if (hash === before[i]) return;
      boxes[i].animate(
        reduce
          ? [{ backgroundColor: ring, offset: 0 }]
          : { boxShadow: [`0 0 0 0 ${ring}`, "0 0 0 0.5rem transparent"] },
        { duration: reduce ? 400 : 600, delay: reduce ? 0 : step * STEP_MS, easing: EASE_OUT },
      );
      step++;
    });
    return reduce ? 0 : step;
  }

  // Check the chain and the checkpoint whenever the table changes. The
  // seal's verdict arrives after the cascade that changed it.
  async function check(cascade: number) {
    const mine = ++checking;
    const last = rows[rows.length - 1];
    const [fault, holds] = await Promise.all([
      verify(rows),
      crypto.subtle.verify(
        { name: "ECDSA", hash: "SHA-256" },
        seal.key.publicKey,
        seal.signature,
        checkpointMessage(last.seq, last.hash, seal.signedAt),
      ),
    ]);
    if (mine !== checking) return;
    const sealChanged = holds !== sealHolds;
    broken = fault;
    sealHolds = holds;
    render();
    if (sealChanged) {
      sealMark.animate([{ opacity: 0, offset: 0 }], {
        duration: 250,
        delay: cascade * STEP_MS,
        easing: EASE_OUT,
        fill: "backwards",
      });
    }
  }

  function update(next: Row[]) {
    rows = next;
    render();
    check(pulse());
  }

  input.addEventListener("input", () => {
    update(rows.map((row) => (row.seq === EDITABLE ? { ...row, text: input.value } : row)));
  });
  // The button pressed turns itself off, so focus moves on to what comes next.
  recomputeButton.addEventListener("click", async () => {
    const next = await chainFrom(rows, EDITABLE - 1);
    recomputed = true;
    update(next);
    againButton.focus();
  });
  againButton.addEventListener("click", async () => {
    ({ rows: signed, seal } = await begin());
    recomputed = false;
    update(signed);
    input.focus();
  });

  render();
  check(0);
}
