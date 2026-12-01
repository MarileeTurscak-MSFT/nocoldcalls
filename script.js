"use strict";

const copyButton = document.getElementById("copy-message");
const copyStatus = document.getElementById("copy-status");
const templateText = document.getElementById("template-text");

copyButton.hidden = false;

copyButton.addEventListener("click", async () => {
  copyButton.disabled = true;
  copyStatus.textContent = "";

  try {
    if (!navigator.clipboard || !window.isSecureContext) {
      copyStatus.textContent = "Automatic copying isn't available here. Select and copy the message above.";
      return;
    }

    await navigator.clipboard.writeText(templateText.textContent);
    copyStatus.textContent = "Copied. Fill in the brackets before sending.";
  } catch (error) {
    console.error("Could not copy the message:", error);
    copyStatus.textContent = "Couldn't access the clipboard. Select and copy the message above.";
  } finally {
    copyButton.disabled = false;
  }
});
