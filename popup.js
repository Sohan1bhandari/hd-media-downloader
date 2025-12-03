document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("downloadBtn");
  const statusEl = document.getElementById("status");

  function setStatus(text) {
    if (statusEl) {
      statusEl.textContent = text;
    }
  }

  if (!button) return;

  button.addEventListener("click", async () => {
    button.disabled = true;
    setStatus("Scanning page for media...");

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) {
        setStatus("No active tab found.");
        button.disabled = false;
        return;
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["contentScript.js"],
      });

      // contentScript exports its result via return value
      const mediaUrls = (results && results[0] && results[0].result) || [];

      if (!mediaUrls.length) {
        setStatus("No media found on this page.");
        button.disabled = false;
        return;
      }

      setStatus(`Found ${mediaUrls.length} items. Starting downloads...`);

      await chrome.runtime.sendMessage({
        type: "DOWNLOAD_MEDIA",
        urls: mediaUrls,
        pageTitle: tab.title || "page",
      });

      setStatus(`Requested downloads for ${mediaUrls.length} items.`);
    } catch (err) {
      console.error(err);
      setStatus("Error: " + (err && err.message ? err.message : "check console"));
    } finally {
      button.disabled = false;
    }
  });
});


