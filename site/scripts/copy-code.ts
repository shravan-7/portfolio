// Makes the Copy button on every code block work, and announces the result.
const status = document.querySelector<HTMLElement>("[data-copy-status]");

document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button.copy");
  const code = button?.parentElement?.querySelector("pre");
  if (!button || !code) return;

  const done = (label: string, announcement: string) => {
    button.textContent = label;
    if (status) status.textContent = announcement;
    window.setTimeout(() => {
      button.textContent = "Copy";
      if (status) status.textContent = "";
    }, 1600);
  };
  navigator.clipboard.writeText(code.textContent ?? "").then(
    () => done("Copied", "Code copied"),
    () => {
      // No clipboard access: select the code so it can be copied by hand.
      window.getSelection()?.selectAllChildren(code);
      done("Selected", "Could not copy, so the code is selected instead");
    },
  );
});
