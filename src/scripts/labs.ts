// A drawing written as ![…](lab:name) in Markdown is a figure that can be
// played with. The figure ships with its still drawing, so it reads without
// scripts; once the page has loaded, the working version takes its place.
// It needs the browser's own SHA-256 and signing, so without them the still
// drawing stays. Its code loads only on a page that has one.
const figures = document.querySelectorAll<HTMLElement>("figure[data-lab='hash-chain']");

if (figures.length > 0 && window.crypto?.subtle) {
  import("./hash-chain-lab").then(({ hashChainLab }) => figures.forEach(hashChainLab));
}
