// Refresh-token rotation from the Vaultly story, small enough to break by
// hand. The rules are the API's: a live refresh token is swapped for a new
// one, and the old one is marked used. If a used token ever comes back,
// someone has a copy, so every session that person has is ended. The API lets
// one come back within ten seconds of its swap, for two tabs refreshing at
// once; that is left out here, where every press is seconds apart. The switch
// brings back the bug the story tells of: a lookup that skipped used tokens,
// so a replayed one looked unknown and the check never ran. The tokens are
// random, made in this browser.

type State = "live" | "used" | "ended";
type Token = { n: number; id: string; state: State };
type HolderName = "browser" | "copy";
type Holder = { token: number | null; out: boolean };

const SHOWN = 5;
const NAMES: Record<HolderName, string> = { browser: "this browser", copy: "the copy" };
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

const randomId = () =>
  [...crypto.getRandomValues(new Uint8Array(3))].map((b) => b.toString(16).padStart(2, "0")).join("");

const LAB = `<div class="lab">
  <ol class="lab-chain lab-tokens" aria-label="This person’s refresh tokens, oldest first"></ol>
  <p class="lab-note">Random tokens, made in your browser. Vaultly’s rules, less its ten seconds of grace for two tabs.</p>
  <p class="lab-actions"><button type="button">Refresh in this browser</button><button type="button">Copy the cookie</button><button type="button">Refresh with the copy</button></p>
  <div class="lab-foot"><label class="lab-switch"><input type="checkbox"><span>Use the old lookup, which skipped used tokens</span></label><button type="button">Start over</button></div>
  <div role="status"><dl class="lab-status"><div><dt>What the server did</dt><dd></dd></div><div><dt>Signed in</dt><dd></dd></div></dl></div>
</div>`;

// Builds the working figure after the still drawing, and keeps it in step as
// tokens are refreshed, copied and replayed.
export function tokenRotationLab(figure: HTMLElement) {
  let tokens: Token[];
  let holders: Record<HolderName, Holder>;
  let phoneIn: boolean;
  let said: string;
  let bad: boolean;
  let fresh: number | null;

  const mount = document.createElement("div");
  mount.className = "lab-mount";
  mount.innerHTML = LAB;
  figure.querySelector(".diagram-frame")?.after(mount);
  figure.dataset.labReady = "";

  const list = mount.querySelector<HTMLOListElement>(".lab-tokens")!;
  const [refreshButton, copyButton, replayButton] = mount.querySelectorAll<HTMLButtonElement>(".lab-actions button");
  const againButton = mount.querySelector<HTMLButtonElement>(".lab-foot button")!;
  const oldLookup = mount.querySelector<HTMLInputElement>(".lab-switch input")!;
  const [whatStatus, whoStatus] = mount.querySelectorAll<HTMLElement>(".lab-status > div");

  const token = (n: number | null) => tokens.find((t) => t.n === n);
  const holderOf = (n: number) => (Object.keys(holders) as HolderName[]).filter((name) => holders[name].token === n);

  function begin() {
    tokens = [{ n: 1, id: randomId(), state: "live" }];
    holders = { browser: { token: 1, out: false }, copy: { token: null, out: false } };
    phoneIn = true;
    said = "Token 1 is live, and this browser holds it.";
    bad = false;
    fresh = null;
  }

  // A holder hands its refresh token to the server, which answers by the
  // token's state.
  function present(name: HolderName) {
    const holder = holders[name];
    const t = token(holder.token)!;
    const who = NAMES[name];
    bad = false;
    fresh = null;
    if (t.state === "live") {
      t.state = "used";
      const next: Token = { n: tokens.length + 1, id: randomId(), state: "live" };
      tokens.push(next);
      holder.token = next.n;
      fresh = next.n;
      said = `Token ${t.n} was live, so it’s now used, and ${who} gets token ${next.n}, in one transaction.`;
      if (name === "copy") said += " The server can’t tell the copy from the real thing.";
    } else if (t.state === "ended") {
      holder.out = true;
      said = `Token ${t.n} was ended, so ${who} is refused.`;
    } else if (oldLookup.checked) {
      holder.out = true;
      bad = true;
      said = `Token ${t.n} came back, but the old lookup skips used tokens, so it looks unknown and is only refused. ${capital(who)} is signed out, and nothing else happens.`;
      const other = name === "browser" ? "copy" : "browser";
      if (token(holders[other].token)?.state === "live") {
        said += ` ${capital(NAMES[other])} stays signed in, and nobody is told.`;
      }
    } else {
      for (const each of tokens) each.state = "ended";
      phoneIn = false;
      bad = true;
      said = `Token ${t.n} came back, but it was already used, so someone has a copy. Every session this person has is ended, the phone’s too.`;
    }
    update();
  }

  function render() {
    const shown = tokens.slice(-SHOWN);
    list.replaceChildren(
      ...shown.map((t) => {
        const li = document.createElement("li");
        li.dataset.state = t.state;
        const holding = holderOf(t.n).map(
          (name) => `${name === "browser" ? "browser" : "copy"}${holders[name].out ? " · signed out" : ""}`,
        );
        li.innerHTML = `<span class="lab-holder">${holding.join(", ")}</span><span class="lab-event"><span class="lab-word">token </span>${t.n}</span><code translate="no">${t.id}</code><span class="lab-state">${t.state}</span>`;
        return li;
      }),
    );

    const browser = holders.browser;
    const copy = holders.copy;
    refreshButton.disabled = browser.out;
    copyButton.disabled = copy.token !== null || browser.out || token(browser.token)?.state === "ended";
    replayButton.disabled = copy.token === null || copy.out;
    againButton.disabled = tokens.length === 1 && copy.token === null && !browser.out;

    whatStatus.toggleAttribute("data-bad", bad);
    whatStatus.querySelector("dd")!.textContent = said;
    const signedIn = [
      token(browser.token)?.state === "live" && !browser.out ? "this browser" : "",
      copy.token !== null && token(copy.token)?.state === "live" && !copy.out ? "the copy" : "",
      phoneIn ? "your phone" : "",
    ].filter(Boolean);
    whoStatus.querySelector("dd")!.textContent =
      signedIn.length === 0 ? "Nobody. Every session has to sign in again." : capital(listed(signedIn)) + ".";
  }

  // The token just issued comes up with a ring, as a hash does in the audit
  // chain's lab; with reduced motion it flashes in place.
  function pulse() {
    if (fresh === null) return;
    const box = list.lastElementChild as HTMLElement | null;
    if (!box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = `color-mix(in srgb, ${getComputedStyle(list).getPropertyValue("--ink").trim()} 35%, transparent)`;
    box.animate(
      reduce ? [{ backgroundColor: ring, offset: 0 }] : { boxShadow: [`0 0 0 0 ${ring}`, "0 0 0 0.5rem transparent"] },
      { duration: reduce ? 400 : 600, easing: EASE_OUT },
    );
  }

  function update() {
    render();
    pulse();
  }

  // A refused holder's button turns itself off, so focus moves to Start over.
  const onPress = (button: HTMLButtonElement, name: HolderName) =>
    button.addEventListener("click", () => {
      present(name);
      if (button.disabled) againButton.focus();
    });
  onPress(refreshButton, "browser");
  onPress(replayButton, "copy");
  copyButton.addEventListener("click", () => {
    holders.copy = { token: holders.browser.token, out: false };
    bad = false;
    fresh = null;
    said = `Someone copies the cookie, with token ${holders.browser.token} in it. The server hasn’t seen anything yet.`;
    update();
    replayButton.focus();
  });
  // The button pressed turns itself off, so focus moves to the first action.
  againButton.addEventListener("click", () => {
    begin();
    update();
    refreshButton.focus();
  });

  begin();
  render();
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const listed = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
