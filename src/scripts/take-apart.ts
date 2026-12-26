// The home page, taken apart on request: its parts slide off the line that
// holds them and each gets a note on what it is (global.css does the moving,
// from data-taken-apart on the page). The last note says what this page cost
// to load, measured in the reader's own browser when they ask.
const page = document.querySelector<HTMLElement>(".home")!;
const toggle = page.querySelector<HTMLButtonElement>(".take-apart")!;
const back = page.querySelector<HTMLButtonElement>(".put-back")!;
const label = toggle.querySelector<HTMLElement>(".take-apart-label")!;
const status = page.querySelector<HTMLElement>(".take-apart-status")!;
const cost = page.querySelector<HTMLElement>(".page-cost")!;
const wholeLabel = label.textContent!;

function measure() {
  const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  // The page itself, and the files of ours that it asked for.
  const files = (performance.getEntriesByType("resource") as PerformanceResourceTiming[]).filter((file) =>
    file.name.startsWith(location.origin + "/_astro/"),
  );
  const bytes = [visit, ...files].reduce((sum, file) => sum + (file?.encodedBodySize ?? 0), 0);
  const paint = performance.getEntriesByName("first-contentful-paint")[0];
  if (!bytes) return;
  const seen = paint ? `, on your screen ${(paint.startTime / 1000).toFixed(1)} seconds after you asked for it` : "";
  cost.textContent = `The whole page is ${files.length + 1} files and ${Math.round(bytes / 1000)}\u00a0kB${seen}.`;
}

function set(apart: boolean) {
  if (apart) measure();
  // The transitions switch on first, and the page is measured once with them,
  // so the first time moves as well as the rest.
  page.dataset.moves = "";
  void page.offsetHeight;
  page.toggleAttribute("data-taken-apart", apart);
  label.textContent = apart ? "Put it back together" : wholeLabel;
  status.textContent = apart ? "Taken apart. A note follows each part of the page." : "Back together.";
}

const isApart = () => page.hasAttribute("data-taken-apart");

toggle.addEventListener("click", () => set(!isApart()));

// The button at the end closes up the page above it, so the reader goes back
// to the top, where they can watch it.
back.addEventListener("click", () => {
  set(false);
  toggle.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isApart()) set(false);
});
