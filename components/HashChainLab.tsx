"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ICON, X } from "@/components/icons";

// The audit chain from the agent governance story, small enough to break by
// hand. It works the way the real one does: each event's hash is SHA-256 of
// the hash before it, its position and its fields, starting from 64 zeros,
// and a checkpoint signs the newest position with a P-256 ECDSA key. Here the
// key is made in this browser and can't be read back, which stands in for a
// KMS key the database can't reach. Editing the text is someone who owns the
// table; "recompute" is them covering their tracks.

type Row = { seq: number; text: string; prevHash: string; hash: string };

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
async function verify(rows: Row[]) {
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.prevHash !== (i === 0 ? GENESIS : rows[i - 1].hash)) return { at: row.seq, reason: "link" as const };
    if ((await entryHash(row.prevHash, row.seq, row.text)) !== row.hash) {
      return { at: row.seq, reason: "content" as const };
    }
  }
  return null;
}

const checkpointMessage = (seq: number, hash: string, signedAt: string) =>
  encoder.encode(`audit-checkpoint.v1|${seq}|${hash}|${signedAt}`);

type Seal = { key: CryptoKeyPair; signature: ArrayBuffer; signedAt: string; signedHash: string };

export function HashChainLab() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [seal, setSeal] = useState<Seal | null>(null);
  const [broken, setBroken] = useState<{ at: number; reason: "link" | "content" } | null>(null);
  const [sealHolds, setSealHolds] = useState(true);
  const [recomputed, setRecomputed] = useState(false);
  const [signed, setSigned] = useState<Row[] | null>(null);
  // The button pressed turns itself off, so focus moves on to what comes next.
  const inputRef = useRef<HTMLInputElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);

  async function start() {
    const fresh = await chainFrom(
      EVENTS.map((text, i) => ({ seq: i + 1, text, prevHash: "", hash: "" })),
      0,
    );
    const key = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]);
    const last = fresh[fresh.length - 1];
    const signedAt = new Date().toISOString();
    const signature = await crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      key.privateKey,
      checkpointMessage(last.seq, last.hash, signedAt),
    );
    setSigned(fresh);
    setSeal({ key, signature, signedAt, signedHash: last.hash });
    setRows(fresh);
    setRecomputed(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the chain is built once, after load
    start();
  }, []);

  // Check the chain and the checkpoint whenever the table changes.
  useEffect(() => {
    if (!rows || !seal) return;
    let current = true;
    (async () => {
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
      if (!current) return;
      setBroken(fault);
      setSealHolds(holds);
    })();
    return () => {
      current = false;
    };
  }, [rows, seal]);

  if (!rows || !seal) return null;

  const edited = rows[EDITABLE - 1].text !== signed?.[EDITABLE - 1].text;
  // The edited event keeps its mark after the rest are recomputed over it.
  const isEdited = (row: Row) => row.seq === EDITABLE && edited;
  const isRedone = (row: Row) => recomputed && row.hash !== signed?.[row.seq - 1].hash;

  const edit = (text: string) => {
    setRows(rows.map((row) => (row.seq === EDITABLE ? { ...row, text } : row)));
  };
  const recompute = async () => {
    setRows(await chainFrom(rows, EDITABLE - 1));
    setRecomputed(true);
    againRef.current?.focus();
  };
  const startOver = async () => {
    await start();
    inputRef.current?.focus();
  };

  return (
    <div className="lab">
      <ol className="lab-chain" aria-label="The audit chain">
        {rows.map((row) => (
          <li key={row.seq} data-edited={isEdited(row) ? "" : undefined} data-redone={isRedone(row) ? "" : undefined}>
            <span className="lab-event">
              <span className="lab-word">event </span>
              {row.seq}
            </span>
            <code>{row.hash.slice(0, 6)}</code>
          </li>
        ))}
        <li className="lab-seal" data-holds={sealHolds ? "" : undefined} aria-hidden="true">
          {sealHolds ? <Check {...ICON} /> : <X {...ICON} />}
          {sealHolds ? "signed" : "signature fails"}
        </li>
      </ol>

      <label className="lab-edit">
        <span>
          What event {EDITABLE} records. You own the table, so change it: try <em>allowed</em> to{" "}
          <em>denied</em>.
        </span>
        <input
          ref={inputRef}
          type="text"
          value={rows[EDITABLE - 1].text}
          onChange={(event) => edit(event.target.value)}
          spellCheck={false}
          autoComplete="off"
        />
      </label>

      <p className="lab-actions">
        <button type="button" onClick={recompute} disabled={broken?.reason !== "content"}>
          Recompute every hash after it
        </button>
        <button type="button" ref={againRef} onClick={startOver} disabled={!edited && !recomputed}>
          Start over
        </button>
      </p>

      <div role="status">
        <dl className="lab-status">
          <div data-bad={broken ? "" : undefined}>
            <dt>The chain</dt>
            <dd>
              {broken
                ? `Broken at event ${broken.at}: its fields no longer match its hash.`
                : recomputed
                  ? "Intact. Every hash after the edit was recomputed, so the chain agrees with itself."
                  : "Intact. Every event still hashes to what's stored, and points at the one before."}
            </dd>
          </div>
          <div data-bad={sealHolds ? undefined : ""}>
            <dt>The signed checkpoint</dt>
            <dd>
              {sealHolds
                ? `Verifies. Event ${rows.length}'s hash is still ${seal.signedHash.slice(0, 6)}, the one that was signed.`
                : `Doesn't verify. The signature was over ${seal.signedHash.slice(0, 6)}, and event ${rows.length} now hashes to ${rows[rows.length - 1].hash.slice(0, 6)}: something at or before it changed. The key that could re-sign it isn't in the table.`}
            </dd>
          </div>
        </dl>
      </div>
      <p className="lab-note">The hashes are real SHA-256, and the signature a real P-256 one, made in your browser.</p>
    </div>
  );
}
