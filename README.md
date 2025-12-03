# HD Media Downloader (Chrome Extension)

Downloads all visible images and videos (including icons and CSS background images) from the current page in high quality with one click.

## Features

- **One-click download**: Click the extension button and then "Download media on this page".
- **High-quality images**: Uses `currentSrc` / `srcset` to prefer HD versions where the site provides them.
- **Videos and icons**: Collects `<video>` sources and CSS `background-image` URLs (so icons and sprites are included too).

## Install as an unpacked extension

1. **Download** this repository as a ZIP from GitHub and extract it.
2. Open Chrome and go to `chrome://extensions/`.
3. Turn on **Developer mode** (toggle in the top-right corner).
4. Click **"Load unpacked"**.
5. Select the extracted folder (the one containing `manifest.json`).

The **HD Media Downloader** icon should now appear in your Chrome toolbar.

## How to use

1. Open any page that has images or videos.
2. Click the **HD Media Downloader** extension icon.
3. In the popup, click **"Download media on this page"**.
4. Chrome will start downloading all detected media into a folder named after the page title.

## Permissions

- **downloads** – to save images and videos to your computer.
- **scripting**, **activeTab** – to inject a content script that scans the current page.
- **host_permissions: `<all_urls>`** – to allow scanning media on any site you open.

## Notes

- Some sites protect or lazy-load media in ways that may limit what can be downloaded.
- For images with multiple resolutions, the extension tries to pick the highest available size.


