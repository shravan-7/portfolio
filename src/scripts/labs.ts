// A drawing written as ![…](lab:name) in Markdown is a figure that can be
// played with. The figure ships with its still drawing, so it reads without
// scripts; once the page has loaded, the working version takes its place.
// Each lab's code loads only on a page that has it, and only where the
// browser has what it needs (the audit chain needs the browser's own SHA-256
// and signing); otherwise the still drawing stays.
const LABS: Record<string, { ready: () => boolean; load: () => Promise<(figure: HTMLElement) => unknown> }> = {
  "hash-chain": {
    ready: () => Boolean(window.crypto?.subtle),
    load: () => import("./hash-chain-lab").then((lab) => lab.hashChainLab),
  },
  "token-rotation": {
    ready: () => Boolean(window.crypto?.getRandomValues),
    load: () => import("./token-rotation-lab").then((lab) => lab.tokenRotationLab),
  },
};

for (const figure of document.querySelectorAll<HTMLElement>("figure[data-lab]")) {
  const lab = LABS[figure.dataset.lab ?? ""];
  if (lab?.ready()) lab.load().then((build) => build(figure));
}
