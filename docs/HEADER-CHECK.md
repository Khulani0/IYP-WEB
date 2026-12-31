# Header overlap check

The header has three parts that can collide when the window is narrow, the text is large or the page is zoomed: the masthead (Contents, wordmark, Search, red button, section links, and on phones the sideways strip), the compact bar that slides in after scrolling, and the phone bottom bar. Any change to `src/components/Header.astro`, the header rules in `src/styles/global.css` or `public/scripts/site.js` must pass this check in every browser and zoom listed below before it is committed.

Rules the header keeps:
- The compact bar (`#bar`) never carries section links. It shows the monogram and wordmark on the left, then Search, Contents and the red "Writing competition" button on the right. Nothing else.
- There is no thin line above the masthead. The tagline under the wordmark on the front page stays.
- The section links under the masthead (`.mast-nav`) show on one line when they fit and wrap onto a second centred line when they do not. A link never wraps inside itself and is never cut.
- The phone strip scrolls sideways inside its own row. That is by design, so its links are only checked for overlap and for words that wrap.

## What it tests

`scripts/check-header.mjs` runs by hand. It is not part of the build and Playwright is not a project dependency. For every combination of:

- browsers: Chromium, Firefox, WebKit;
- window widths: 320, 360, 390, 430, 768, 1000, 1100, 1180, 1280, 1366, 1440, 1600, 1920, 2560 px;
- zoom: 100%, and 125% and 150% each done two ways, as real browser zoom (a narrower CSS window with a larger device scale factor) and as CSS zoom on the page;
- pages: the home page, a section page, an article, the course, the games hub and a game;

it opens the page, waits for the fonts, and checks the header at the top, then after scrolling 900 px (60 ms in, 200 ms in while the bar is still sliding, and once it has settled), then every 175 px while scrolling back up, then back at the top. In every state it fails if:

1. any two boxes in the masthead, the compact bar, the phone strip or the phone bottom bar intersect;
2. any link or button text wraps onto a second line, or is clipped by its own box;
3. any header box runs off the side of the window;
4. the compact bar carries section links, or the thin line above the masthead (`.mast-top`) is back.

## Steps

1. Install the test tools outside the project (never in `package.json`):
   ```
   mkdir -p /tmp/pw && cd /tmp/pw && npm init -y && npm i playwright
   npx playwright install chromium firefox webkit
   ```
   On a Linux machine without the system libraries WebKit needs, `sudo npx playwright install-deps` installs them.
2. Build the site and serve `dist/` with the real headers (the Content Security Policy in `public/_headers`). Any static server that sends those headers will do. Copy `dist/` first if other builds may run, so the files do not change under the check.
3. Run the check against the address of that server:
   ```
   PW_DIR=/tmp/pw node scripts/check-header.mjs --base http://localhost:4600
   ```
   Run one browser at a time in separate terminals to save time: `--browsers chromium`, `--browsers firefox`, `--browsers webkit`.
4. The table at the end must show 0 in every cell, and the last lines must read "0 problems". The exit code is 0 when it is clean and 1 when it is not.
5. Look at pictures too: `--shots /tmp/hdr-shots` saves the top of the page, the bar while it slides in and the scrolled bar for every home-page run (and for every failing run). Open a few at the narrowest and widest windows.
6. To prove the check can see a collision, run it once with `--selftest`. It breaks the header on purpose and must fail.

Other options: `--widths`, `--zooms`, `--pages` (comma lists) for a quicker run while working. The full run is the one that counts.

## Why it is built this way

An earlier fix measured the section links with a script and hid them when they did not fit. It missed cases, and the links still ran over the wordmark. The cause is removed instead: the compact bar has no section links to overflow, and its wordmark steps aside (the monogram stays) only if the bar itself is squeezed below 700 px, which happens only under CSS zoom or extreme text sizes.
