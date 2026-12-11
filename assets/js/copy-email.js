const copyButton = document.querySelector("[data-copy-email]");

if (copyButton && navigator.clipboard?.writeText) {
  const feedback = copyButton.nextElementSibling;
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
      feedback.textContent = "Copied.";
    } catch {
      feedback.textContent = "Select the email address to copy it.";
    }
  });
}
