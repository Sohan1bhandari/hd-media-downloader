chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "DOWNLOAD_MEDIA" && Array.isArray(message.urls)) {
    const pageTitle = (message.pageTitle || "page").replace(/[\\\/:*?"<>|]+/g, "_");

    let index = 1;
    const downloads = message.urls.map((url) => {
      // Try to get extension from URL if present
      let extension = "";
      try {
        const u = new URL(url);
        const pathname = u.pathname || "";
        const match = pathname.match(/\.([a-zA-Z0-9]+)(?:$|\?)/);
        if (match) {
          extension = "." + match[1].toLowerCase();
        }
      } catch {
        // ignore
      }

      const filename = `${pageTitle}/${String(index++).padStart(3, "0")}${extension}`;

      return chrome.downloads.download({
        url,
        filename,
        conflictAction: "uniquify",
        saveAs: false,
      });
    });

    Promise.allSettled(downloads).then(() => {
      if (sendResponse) {
        sendResponse({ ok: true });
      }
    });

    // indicate async response
    return true;
  }
});


