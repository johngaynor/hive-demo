// Shows each code block's Copy button, which copies its commands without the `$ ` prompts.
// Without this script, or without a clipboard, the button stays hidden and the page works as it is.
if (navigator.clipboard) {
  for (const button of document.querySelectorAll("[data-copy]")) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const code = button.closest("figure").querySelector("code").cloneNode(true);
      for (const prompt of code.querySelectorAll(".prompt")) prompt.remove();
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      setTimeout(() => (button.textContent = "Copy"), 2000);
    });
  }
}
