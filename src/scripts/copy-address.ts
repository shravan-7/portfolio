// The Copy button beside the address (src/components/Address.astro), which
// says so on the button and to assistive tech.
document.querySelectorAll<HTMLButtonElement>(".copy-address").forEach((button) => {
  const label = button.querySelector<HTMLElement>(".copy-address-label")!;
  const link = button.parentElement!.querySelector<HTMLAnchorElement>(".email")!;
  const status = button.parentElement!.querySelector<HTMLElement>("[role=status]")!;
  let timer: number | undefined;

  const say = (word: string, announcement: string) => {
    label.textContent = word;
    status.textContent = announcement;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = "Copy";
      status.textContent = "";
    }, 1600);
  };

  button.addEventListener("click", () => {
    const copied = navigator.clipboard?.writeText(button.dataset.address!) ?? Promise.reject();
    copied.then(
      () => say("Copied", "Address copied"),
      () => {
        // No clipboard access: select the address so it can be copied by hand.
        window.getSelection()?.selectAllChildren(link);
        say("Selected", "Could not copy, so the address is selected instead");
      },
    );
  });
});
