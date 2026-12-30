# OpenPublisher - Get Portal (get.openpublisher.app)

The official landing and download portal for **OpenPublisher**, the free, open-source alternative to Microsoft Publisher. It is WebApp-first: visitors can launch the web app instantly, or pick an installed desktop package for Windows, macOS, Linux or FreeBSD.

## Page structure

* **Sticky topbar:** logo mark, nav links (Web App, Features, Downloads, Knowledge Base, Status, GitHub), Light / Dark theme toggle and the **Launch Web App** call to action.
* **Hero:** DTP-framed split hero with a millimeter ruler strip, registration and crop marks, dual calls to action (web app and auto-detected desktop download).
* **Feature bento:** the capabilities of the live web engine (30 languages, document import, creative and puzzle studios, print-shop output, page-layout tools, open format).
* **Downloads:** Windows / macOS / Linux / FreeBSD switcher with every package pinned to a specific GitHub release, plus smart macOS architecture detection.
* **Community and footer:** Knowledge Base, Status, GitHub, YouTube and Patreon.

## Files

* `index.html`: page structure and content. The default Windows download panel is pre-rendered here so there is no layout shift on load.
* `style.css`: design tokens (Light by default, Dark via `data-theme="dark"`), layout and responsive rules.
* `script.js`: theme toggle, mobile menu, OS detection, download panel rendering and the macOS recommender. All pinned release URLs live in this file.
* `images/`: local screenshots and package icons (WebP siblings are used for the heavy screenshots).
* `CNAME` and `sitemap.xml`: custom domain (`get.openpublisher.app`) and search engine sitemap.

## Design language

Brand teal (`#007670`, `#1e9495`, `#0f5f60`) on paper (`#f4f6f5`) and white, deep ink text (`#0b2222`), with Bricolage Grotesque (display), Inter (body) and JetBrains Mono (metadata). Dark mode uses the same `#041010` palette as `stats.openpublisher.app`.

## Local use

The site is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or serve the folder with any static file server.

## License

OpenPublisher is licensed under the GNU General Public License v2.
