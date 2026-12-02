// The link beside each section's heading (lib/markdown.ts). Pressing it goes
// to the section, as any link to it would, and copies the section's full
// address, showing a tick in its place for a moment.
document.addEventListener("click", (event) => {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a.section-link");
  if (!link) return;
  navigator.clipboard?.writeText(link.href).then(
    () => {
      link.toggleAttribute("data-done", true);
      window.clearTimeout(Number(link.dataset.timer));
      link.dataset.timer = String(window.setTimeout(() => link.removeAttribute("data-done"), 1600));
    },
    () => {},
  );
});
