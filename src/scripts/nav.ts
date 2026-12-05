// The phone menu. Escape, a tap anywhere else, or a screen grown past phone
// width closes it. While it is open, the page it covers is out of reach, and
// so is the skip link into it, so Tab stays in the header.
const nav = document.querySelector<HTMLElement>(".nav");
const button = nav?.querySelector<HTMLButtonElement>(".nav-toggle");
const card = nav?.querySelector<HTMLElement>(".nav-links");

if (nav && button && card) {
  const phone = window.matchMedia("(max-width: 39.999rem)");
  let closing: Animation | null = null;

  const isOpen = () => nav.dataset.open !== undefined;

  const setOpen = (open: boolean) => {
    if (open) nav.dataset.open = "";
    else delete nav.dataset.open;
    button.setAttribute("aria-expanded", String(open));
    document.querySelectorAll<HTMLElement>(".skip, main, body > footer").forEach((el) => (el.inert = open));
    // Once closed, the fade's hold is let go, ready for the next opening.
    if (!open) {
      closing?.cancel();
      closing = null;
      delete nav.dataset.closing;
    }
  };

  // The card fades out the way it came in, and the page comes back with it;
  // then the menu closes. With reduced motion it closes at once.
  const close = () => {
    if (closing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }
    nav.dataset.closing = "";
    closing = card.animate(
      [
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 0.96 },
      ],
      {
        duration: 150,
        easing: "cubic-bezier(0.4, 0, 1, 1)",
        fill: "forwards",
      },
    );
    closing.onfinish = () => setOpen(false);
  };

  button.addEventListener("click", () => (isOpen() ? close() : setOpen(true)));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    close();
    button.focus();
  });
  document.addEventListener("pointerdown", (event) => {
    if (isOpen() && !nav.contains(event.target as Node)) close();
  });
  phone.addEventListener("change", () => {
    if (!phone.matches) setOpen(false);
  });
  // Following one of its links closes it at once, so the page being left
  // fades out without it, and a page brought back from history is closed.
  card.addEventListener("click", (event) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setOpen(false);
  });
}
