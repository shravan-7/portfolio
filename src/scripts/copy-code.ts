// Makes the Copy button on every code block work, and announces the result.
const status = document.querySelector<HTMLElement>("[data-copy-status]");
// Each button's wait before it reads Copy again, so that a second press
// starts the wait afresh.
const timers = new WeakMap<HTMLButtonElement, number>();

document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button.copy");
  const code = button?.parentElement?.querySelector("pre");
  if (!button || !code) return;

  const label = button.querySelector<HTMLElement>(".copy-label");
  const done = (word: string, announcement: string) => {
    if (label) label.textContent = word;
    if (status) status.textContent = announcement;
    window.clearTimeout(timers.get(button));
    timers.set(
      button,
      window.setTimeout(() => {
        if (label) label.textContent = "Copy";
        if (status) status.textContent = "";
      }, 1600),
    );
  };
  // Some browsers have no clipboard to write to on a page without HTTPS.
  const copied = navigator.clipboard?.writeText(code.textContent ?? "") ?? Promise.reject();
  copied.then(
    () => done("Copied", "Code copied"),
    () => {
      // No clipboard access: select the code so it can be copied by hand.
      window.getSelection()?.selectAllChildren(code);
      done("Selected", "Could not copy, so the code is selected instead");
    },
  );
});
