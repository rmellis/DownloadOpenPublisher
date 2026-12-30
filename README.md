# OpenPublisher - Get Portal (get.openpublisher.app)

The official landing and download portal for **OpenPublisher**, the 100% free, open-source (GNU GPL v2) alternative to Microsoft Publisher. It is WebApp-first: visitors can launch the web app instantly, or pick an installed desktop package for Windows, macOS, Linux or FreeBSD, in any of **30 built-in languages**.

<p align="center">
  <img src="images/op-30Languages.webp" alt="OpenPublisher Multilingual Showcase across 30 Languages Worldwide" width="900"/>
</p>

## Page structure

* **Sticky topbar:** logo mark, nav links (Features, Tour, Downloads, FAQ, Knowledge Base, Status), **30-language switcher**, Light / Dark theme toggle and the **Launch Web App** call to action.
* **Hero:** DTP-framed split hero with a millimeter ruler strip, registration and crop marks, dual calls to action (web app and auto-detected desktop download).
* **Feature bento:** capabilities of the live web engine (30 built-in languages + RTL, offline `.docx`/`.pdf`/Excel/TIFF & optional RAM-only `.pub`/`.doc` import, 11 offline puzzle & craft studios, 384 DPI print-shop output, pro page-layout tools, open `.opub` format).
* **Interface Tour:** 6-tab zero-CLS WebP screenshot showcase (Start Dashboard, `.pub` Import, Wrap Text & Columns, 11 Puzzle Studios, 30 Languages & RTL, Dark Mode) plus publication use-case pills.
* **Downloads:** Windows / macOS / Linux / FreeBSD switcher with every package pinned to a specific GitHub release, plus smart macOS architecture detection.
* **FAQ:** 10 collapsible, topic-isolated Q&As synced with `FAQPage` + `SoftwareApplication` JSON-LD schema and a direct link to the full Knowledge Base FAQ.
* **Community and footer:** Knowledge Base, Status, GitHub, YouTube and Patreon.

## Files

* `index.html`: page structure, Schema.org `@graph` JSON-LD, and pre-rendered English + Windows download panel for zero CLS.
* `style.css`: design tokens (Light by default, Dark via `data-theme="dark"`), full Arabic RTL mirroring, lazy script font stacks, and responsive layout rules.
* `script.js`: 30-language i18n engine, theme toggle, mobile menu, OS detection, Interface Tour switcher, download panel rendering, and macOS recommender. All 12 pinned release URLs live in this file.
* `locales/`: 30 complete UTF-8 JSON locale files (`226` keys each) matching OpenPublisher's built-in language pack.
* `images/`: optimized local WebP screenshots, the 30-language showcase banner (`op-30Languages.webp`), and package icons.
* `CNAME`, `robots.txt`, and `sitemap.xml`: custom domain (`get.openpublisher.app`) and search crawler metadata.

## Design language

Brand teal (`#007670`, `#1e9495`, `#0f5f60`) on paper (`#f4f6f5`) and white, deep ink text (`#0b2222`), with Bricolage Grotesque (display), Inter (body) and JetBrains Mono (metadata). Dark mode uses the same `#041010` palette as `stats.openpublisher.app`.

## Local use

The site is plain HTML, CSS and JavaScript with no build step. Serve the folder with any static file server (e.g., `npx serve .` or `python -m http.server`) so local `locales/*.json` fetches work cleanly.

## License

OpenPublisher is licensed under the GNU General Public License v2.
