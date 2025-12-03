// Collect as many high-quality image and video URLs as we can from the page.
(() => {
  const urls = new Set();

  // Helper to normalize and filter URLs
  const addUrl = (url) => {
    if (!url) return;
    try {
      // Turn relative into absolute
      const abs = new URL(url, window.location.href).href;
      // Basic filter to skip data: URLs or blobs if you don't want them;
      // keep blob: because videos often use blob URLs.
      if (abs.startsWith("data:")) return;
      urls.add(abs);
    } catch {
      // ignore invalid
    }
  };

  // 1. <img> tags, preferring srcset (higher resolution) where possible
  document.querySelectorAll("img").forEach((img) => {
    // Prefer currentSrc if available (browser chooses best from srcset)
    if (img.currentSrc) {
      addUrl(img.currentSrc);
    } else {
      addUrl(img.src);
    }

    // Also inspect srcset manually to try to pick largest
    if (img.srcset) {
      const candidates = img.srcset
        .split(",")
        .map((s) => s.trim())
        .map((entry) => {
          const [url, size] = entry.split(/\s+/);
          const num = size ? parseInt(size, 10) || 0 : 0;
          return { url, num };
        })
        .sort((a, b) => b.num - a.num);
      if (candidates[0]) {
        addUrl(candidates[0].url);
      }
    }
  });

  // 2. <picture> source elements
  document.querySelectorAll("picture source").forEach((source) => {
    if (source.srcset) {
      const candidates = source.srcset
        .split(",")
        .map((s) => s.trim())
        .map((entry) => {
          const [url, size] = entry.split(/\s+/);
          const num = size ? parseInt(size, 10) || 0 : 0;
          return { url, num };
        })
        .sort((a, b) => b.num - a.num);
      if (candidates[0]) {
        addUrl(candidates[0].url);
      }
    }
  });

  // 3. CSS background images (including icons defined in CSS)
  const allElements = Array.from(document.querySelectorAll("*"));
  allElements.forEach((el) => {
    const style = window.getComputedStyle(el);
    const bgImage = style.getPropertyValue("background-image");
    if (bgImage && bgImage !== "none") {
      // background-image can contain multiple url("..."), we extract all
      const regex = /url\((['"]?)(.*?)\1\)/g;
      let match;
      while ((match = regex.exec(bgImage)) !== null) {
        addUrl(match[2]);
      }
    }
  });

  // 4. <video> and <source> tags
  document.querySelectorAll("video").forEach((video) => {
    if (video.currentSrc) addUrl(video.currentSrc);
    if (video.src) addUrl(video.src);
    video.querySelectorAll("source").forEach((source) => {
      if (source.src) addUrl(source.src);
    });
  });

  // 5. <source> tags not inside video (e.g. audio)
  document.querySelectorAll("source").forEach((source) => {
    if (source.src) addUrl(source.src);
  });

  // Return array back to popup
  return Array.from(urls);
})();


