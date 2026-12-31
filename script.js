/**
 * OpenPublisher Get Portal - interactive logic
 * 30-language i18n engine, Light/Dark toggle, mobile menu, OS auto-detection,
 * segmented download switcher, smart macOS recommender, and Interface Tour.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       0. 30-Language i18n Engine (0 CLS English default, lazy JSON locales)
       ========================================================================== */
    const LOCALES = [
        { code: 'en', badge: 'EN', native: 'English', dir: 'ltr' },
        { code: 'ar', badge: 'AR', native: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629', dir: 'rtl' },
        { code: 'fil', badge: 'FIL', native: 'Filipino', dir: 'ltr' },
        { code: 'de', badge: 'DE', native: 'Deutsch', dir: 'ltr' },
        { code: 'ja', badge: 'JA', native: '\u65e5\u672c\u8a9e', dir: 'ltr' },
        { code: 'es', badge: 'ES', native: 'Espa\u00f1ol', dir: 'ltr' },
        { code: 'th', badge: 'TH', native: '\u0e20\u0e32\u0e29\u0e32\u0e44\u0e17\u0e22', dir: 'ltr' },
        { code: 'pt', badge: 'PT', native: 'Portugu\u00eas', dir: 'ltr' },
        { code: 'it', badge: 'IT', native: 'Italiano', dir: 'ltr' },
        { code: 'fr', badge: 'FR', native: 'Fran\u00e7ais', dir: 'ltr' },
        { code: 'uk', badge: 'UK', native: '\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430', dir: 'ltr' },
        { code: 'nl', badge: 'NL', native: 'Nederlands', dir: 'ltr' },
        { code: 'id', badge: 'ID', native: 'Bahasa Indonesia', dir: 'ltr' },
        { code: 'pl', badge: 'PL', native: 'Polski', dir: 'ltr' },
        { code: 'hi', badge: 'HI', native: '\u0939\u093f\u0928\u094d\u0926\u0940', dir: 'ltr' },
        { code: 'zh-cn', badge: 'ZH-CN', native: '\u7b80\u4f53\u4e2d\u6587', dir: 'ltr' },
        { code: 'zh-tw', badge: 'ZH-TW', native: '\u7e41\u9ad4\u4e2d\u6587', dir: 'ltr' },
        { code: 'ro', badge: 'RO', native: 'Rom\u00e2n\u0103', dir: 'ltr' },
        { code: 'tr', badge: 'TR', native: 'T\u00fcrk\u00e7e', dir: 'ltr' },
        { code: 'da', badge: 'DA', native: 'Dansk', dir: 'ltr' },
        { code: 'el', badge: 'EL', native: '\u0395\u03bb\u03bb\u03b7\u03bd\u03b9\u03ba\u03ac', dir: 'ltr' },
        { code: 'km', badge: 'KM', native: '\u1781\u17d2\u1798\u17c2\u179a', dir: 'ltr' },
        { code: 'ms', badge: 'MS', native: 'Bahasa Melayu', dir: 'ltr' },
        { code: 'cs', badge: 'CS', native: '\u010ce\u0161tina', dir: 'ltr' },
        { code: 'hu', badge: 'HU', native: 'Magyar', dir: 'ltr' },
        { code: 'sv', badge: 'SV', native: 'Svenska', dir: 'ltr' },
        { code: 'sr', badge: 'SR', native: 'Srpski', dir: 'ltr' },
        { code: 'ko', badge: 'KO', native: '\ud55c\uad6d\uc5b4', dir: 'ltr' },
        { code: 'vi', badge: 'VI', native: 'Ti\u1ebfng Vi\u1ec7t', dir: 'ltr' },
        { code: 'nb', badge: 'NB', native: 'Norsk', dir: 'ltr' }
    ];

    const LOCALE_MAP = new Map(LOCALES.map((l) => [l.code, l]));
    const LAZY_FONTS = {
        ar: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700&display=swap',
        km: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer:wght@400;600;700&display=swap',
        ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap',
        'zh-tw': 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap'
    };

    const normalizeLocale = (raw) => {
        if (!raw) return null;
        const v = String(raw).trim().toLowerCase().replace(/_/g, '-');
        if (!v || v === 'ru' || v.startsWith('ru-') || v === 'ko-kp') return 'en';
        if (LOCALE_MAP.has(v)) return v;
        if (v === 'zh-hant' || v.startsWith('zh-hant-') || v === 'zh-tw' || v === 'zh-hk' || v === 'zh-mo') return 'zh-tw';
        if (v === 'zh' || v === 'zh-hans' || v.startsWith('zh-hans-') || v === 'zh-cn' || v === 'zh-sg') return 'zh-cn';
        if (v === 'tl' || v.startsWith('tl-') || v.startsWith('fil-')) return 'fil';
        if (v === 'no' || v.startsWith('no-') || v === 'nn' || v.startsWith('nn-') || v.startsWith('nb-')) return 'nb';
        if (v === 'zsm' || v.startsWith('ms-')) return 'ms';
        if (v.startsWith('ko-kr') || v === 'ko') return 'ko';
        const base = v.split('-')[0];
        if (base === 'ru') return 'en';
        return LOCALE_MAP.has(base) ? base : null;
    };

    const localeCache = {};
    let currentLang = 'en';
    let currentDict = {};
    let enSnapshot = null;

    const snapshotEnglishDom = () => {
        if (enSnapshot) return;
        enSnapshot = {
            title: document.title,
            desc: (document.querySelector('meta[name="description"]') || {}).content || '',
            text: new Map(),
            html: new Map()
        };
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            enSnapshot.text.set(el, el.textContent);
        });
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            enSnapshot.html.set(el, el.innerHTML);
        });
    };

    const tr = (key, fallback, vars) => {
        let val = (currentLang !== 'en' && currentDict && Object.prototype.hasOwnProperty.call(currentDict, key))
            ? currentDict[key]
            : fallback;
        if (vars && typeof val === 'string') {
            Object.keys(vars).forEach((k) => {
                val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
            });
        }
        return val;
    };

    const ensureScriptFont = (code) => {
        const href = LAZY_FONTS[code];
        if (!href) return;
        const id = `op-font-${code}`;
        if (document.getElementById(id)) return;
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
    };

    /* ==========================================================================
       1. Light / Dark theme toggle (Light is the default, preference persists)
       ========================================================================== */
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const syncThemeAria = () => {
        const isDark = root.getAttribute('data-theme') === 'dark';
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', isDark ? tr('ui.theme_to_light', 'Switch to light theme') : tr('ui.theme_to_dark', 'Switch to dark theme'));
            themeToggle.setAttribute('title', tr('ui.theme_title', 'Toggle light / dark theme'));
            themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        }
    };

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#041010' : '#f4f6f5');
        syncThemeAria();
    };

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('op-theme', next); } catch (err) { /* storage unavailable */ }
        });
    }

    /* ==========================================================================
       2. Mobile navigation menu
       ========================================================================== */
    const navBurger = document.getElementById('navBurger');
    const siteNav = document.getElementById('siteNav');

    const setNavOpen = (open) => {
        if (!siteNav || !navBurger) return;
        siteNav.classList.toggle('is-open', open);
        navBurger.setAttribute('aria-expanded', open ? 'true' : 'false');
        navBurger.setAttribute('aria-label', open ? tr('ui.menu_close', 'Close menu') : tr('ui.menu_open', 'Open menu'));
    };

    if (navBurger && siteNav) {
        navBurger.addEventListener('click', () => setNavOpen(!siteNav.classList.contains('is-open')));
        siteNav.addEventListener('click', (e) => {
            if (e.target.closest('a')) setNavOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setNavOpen(false);
        });
    }

    /* ==========================================================================
       3. Download packages (all 12 pinned release URLs live here, never translated)
       ========================================================================== */
    const DL_SVG = '<svg class="pkg-dl" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
    const INFO_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>';
    const WARN_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>';

    const img = (file, w, h) => `<img class="pkg-img" src="images/${file}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async">`;
    const ICON_WIN_INSTALLER = img('icon_windows_installer.png', 128, 128);
    const ICON_WIN_PORTABLE = img('icon_windows_portable.png', 128, 128);
    const ICON_MAC = img('icon_macos_dmg.png', 256, 256);
    const ICON_APPIMAGE = img('icon_linux_appimage.png', 211, 256);
    const ICON_DEB = img('icon_linux_deb.png', 211, 256);
    const ICON_RPM = img('icon_linux_rpm.png', 256, 311);
    const ICON_FLATPAK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2.06 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z"/></svg>';
    const ICON_RUN = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M20 19V7H4V19H20M20 3C21.1 3 22 3.9 22 5V19C22 20.1 21.1 21 20 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3H20M13 13.5L8.5 9L9.9 7.6L14.4 12.1L13 13.5M16 17H11V15H16V17Z"/></svg>';
    const ICON_PKG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>';

    const buildOsData = (profile) => {
        const macOrderMap = {
            arm64: ['arm64', 'intel-modern', 'intel-legacy'],
            'intel-modern': ['intel-modern', 'intel-legacy', 'arm64'],
            'intel-legacy': ['intel-legacy', 'intel-modern', 'arm64']
        };
        const macBuilds = {
            arm64: {
                title: tr('dl.mac_arm_t', 'Apple Silicon (.dmg)'),
                desc: tr('dl.mac_arm_d', 'Native arm64 for M1/M2/M3/M4+ (macOS 13+) · Zero Rosetta 2, Liquid Glass'),
                pillDefault: tr('dl.mac_arm_pill', '205 MB · Apple Silicon M1+'),
                sizeLabel: '205 MB',
                url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_arm64-macos.dmg'
            },
            'intel-modern': {
                title: tr('dl.mac_im_t', 'Intel Tahoe+ (.dmg)'),
                desc: tr('dl.mac_im_d', 'Intel x86_64 for macOS 26 Tahoe+ (also 13 - 15) · Liquid Glass'),
                pillDefault: tr('dl.mac_im_pill', '229 MB · Intel Tahoe+'),
                sizeLabel: '229 MB',
                url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_amd64-macos-tahoe.dmg'
            },
            'intel-legacy': {
                title: tr('dl.mac_il_t', 'Intel Legacy (.dmg)'),
                desc: tr('dl.mac_il_d', 'Pinned 5.1.4 build for Intel Macs on macOS 10.15 Catalina through 15 Sequoia'),
                pillDefault: tr('dl.mac_il_pill', '222 MB · Catalina - Sequoia'),
                sizeLabel: '222 MB',
                url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-macos.dmg'
            }
        };
        const macOrder = macOrderMap[profile.recommended] || macOrderMap.arm64;
        const macBadge = tr(profile.badgeKey, profile.badgeFallback);
        const macDetected = tr(profile.detKey, profile.detFallback);

        return {
            win: {
                title: tr('dl.win_title', 'OpenPublisher for Windows'),
                sub: tr('dl.win_sub', 'Windows 10 & 11 (64-bit) installers, plus a dedicated 32-bit build for legacy Windows XP.'),
                badge: tr('dl.win_badge', '3 Windows Builds'),
                arch: tr('dl.win_arch', '64-bit amd64 · 32-bit x86'),
                packages: [
                    {
                        title: tr('dl.win_p1_t', 'Windows Installer (.exe)'),
                        desc: tr('dl.win_p1_d', '64-bit · Start Menu shortcuts and .opub file associations'),
                        pill: tr('dl.win_p1_pill', '158 MB · SmartScreen Cleared'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows.exe',
                        primary: true,
                        icon: ICON_WIN_INSTALLER
                    },
                    {
                        title: tr('dl.win_p2_t', 'Standalone Portable (.exe)'),
                        desc: tr('dl.win_p2_d', '64-bit · Run from a USB drive, no admin rights needed'),
                        pill: tr('dl.win_p2_pill', 'Zero Install'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows-portable.exe',
                        primary: false,
                        icon: ICON_WIN_PORTABLE
                    },
                    {
                        title: tr('dl.win_p3_t', 'Windows XP Edition (.exe)'),
                        desc: tr('dl.win_p3_d', 'Legacy 32-bit x86 · Standalone build tuned for Windows XP SP3'),
                        pill: tr('dl.win_p3_pill', 'Legacy · 32-bit'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.8.0/OpenPublisher5-i386-windowsXP.exe',
                        primary: false,
                        icon: ICON_WIN_PORTABLE
                    }
                ],
                notesHtml:
                    `<div class="note">${INFO_SVG}<p>${tr('dl.win_note1_html', '<strong>Why Windows 5.1.4?</strong> The Windows installer stays pinned to version 5.1.4 to preserve its Microsoft Defender SmartScreen trust. The desktop wrapper loads the latest live web engine on every launch, so you still get every new feature immediately.')}</p></div>` +
                    `<div class="note note-warn">${WARN_SVG}<p>${tr('dl.win_note2_html', '<strong>Windows XP legacy warning:</strong> Running the legacy XP app on modern Windows (10/11) will result in being unable to drag the app around or close it, due to specific Windows XP tuning. Please use the 64-bit builds on modern systems.')}</p></div>`
            },
            mac: {
                title: tr('dl.mac_title', 'OpenPublisher for macOS'),
                sub: tr('dl.mac_sub', 'macOS 10.15 Catalina through macOS 26 Tahoe+ · Native Apple Silicon & Intel builds.'),
                badge: macBadge,
                arch: profile.arch,
                packages: macOrder.map((key, idx) => {
                    const item = macBuilds[key];
                    const isPrimary = idx === 0;
                    return {
                        title: item.title,
                        desc: item.desc,
                        pill: isPrimary && profile.onMac ? tr('dl.mac_pill_rec', 'Recommended · {size}', { size: item.sizeLabel }) : item.pillDefault,
                        url: item.url,
                        primary: isPrimary,
                        icon: ICON_MAC
                    };
                }),
                notesHtml:
                    `<div class="note">${INFO_SVG}<p>${tr('dl.mac_note1_html', '<strong>Architecture guide:</strong> {detected} Modern builds run on Chromium 159 with Liquid Glass styling and a refreshed menu bar.', { detected: macDetected })}</p></div>` +
                    `<div class="note note-warn">${WARN_SVG}<div><details class="note-details" open><summary>${tr('dl.mac_warn_summary', 'macOS first-launch note (unsigned freeware)')}</summary><ul>` +
                    `<li>${tr('dl.mac_warn_arm_html', '<strong>Apple Silicon (arm64):</strong> Drag <code>OpenPublisher.app</code> to <code>/Applications</code>, then run <code>xattr -cr /Applications/OpenPublisher.app</code> once in Terminal (macOS labels ad-hoc signed <code>arm64</code> downloads as "damaged").')}</li>` +
                    `<li>${tr('dl.mac_warn_intel_html', '<strong>Intel Macs:</strong> If blocked on first launch, open <strong>System Settings -> Privacy & Security</strong> and click <strong>Open Anyway</strong>.')}</li>` +
                    `<li>${tr('dl.mac_warn_school_html', '<strong>School / work Macs (no Terminal):</strong> Open <code>openpublisher.app</code> in Safari and choose <strong>File -> Add to Dock</strong> (or <strong>Install App</strong> in Chrome or Edge).')}</li>` +
                    '</ul></details></div></div>'
            },
            lin: {
                title: tr('dl.lin_title', 'OpenPublisher for Linux'),
                sub: tr('dl.lin_sub', 'All modern distributions (GLIBC 2.28+) · Native Wayland & X11 integration.'),
                badge: tr('dl.lin_badge', '5 Package Formats'),
                arch: tr('dl.lin_arch', '64-bit amd64'),
                packages: [
                    {
                        title: tr('dl.lin_p1_t', 'Portable AppImage (.AppImage)'),
                        desc: tr('dl.lin_p1_d', 'Universal portable binary · Runs on all modern distributions'),
                        pill: tr('dl.lin_p1_pill', 'Universal'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.23.2/openpublisher5_amd64-linux.AppImage',
                        primary: true,
                        icon: ICON_APPIMAGE
                    },
                    {
                        title: tr('dl.lin_p2_t', 'Debian / Ubuntu (.deb)'),
                        desc: tr('dl.lin_p2_d', 'Debian, Ubuntu, Linux Mint, Pop!_OS, Zorin OS'),
                        pill: tr('dl.lin_p2_pill', 'APT'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.deb',
                        primary: false,
                        icon: ICON_DEB
                    },
                    {
                        title: tr('dl.lin_p3_t', 'Fedora / RHEL (.rpm)'),
                        desc: tr('dl.lin_p3_d', 'Fedora, RHEL, openSUSE, CentOS, Rocky Linux'),
                        pill: tr('dl.lin_p3_pill', 'RPM'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.rpm',
                        primary: false,
                        icon: ICON_RPM
                    },
                    {
                        title: tr('dl.lin_p4_t', 'Flatpak Bundle (.flatpak)'),
                        desc: tr('dl.lin_p4_d', 'Sandboxed package · Ideal for SteamOS, Arch, Silverblue'),
                        pill: tr('dl.lin_p4_pill', 'Sandboxed'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.flatpak',
                        primary: false,
                        icon: ICON_FLATPAK
                    },
                    {
                        title: tr('dl.lin_p5_t', 'Universal Installer (.run)'),
                        desc: tr('dl.lin_p5_d', 'Self-extracting POSIX shell bundle with desktop registration'),
                        pill: tr('dl.lin_p5_pill', 'POSIX Shell'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.run',
                        primary: false,
                        icon: ICON_RUN
                    }
                ],
                notesHtml:
                    `<div class="note">${INFO_SVG}<p>${tr('dl.lin_note_html', '<strong>Linux desktop integration:</strong> Bundled with the Noto Color Emoji font (prevents missing-glyph tofu boxes) and registers the MIME type <code>application/x-openpublisher</code> in the XDG desktop database.')}</p></div>` +
                    `<div class="note">${INFO_SVG}<div><p>${tr('dl.lin_flatpark_html', '<strong>Community Flatpak Repo (FlatPark):</strong> Prefer managed updates via Flatpak? Install the developer-approved <a href="https://flatpark.org/apps/org.openpublisher.OpenPublisher/" target="_blank" rel="noopener noreferrer">FlatPark package</a> (wraps our official <code>.deb</code> unmodified with <code>.opub</code> file associations):')}</p><code class="cmd" dir="ltr" style="margin-top:8px">flatpak remote-add --if-not-exists --user flatpark https://dl.flatpark.org/flatpark.flatpakrepo &amp;&amp; flatpak install --user flatpark org.openpublisher.OpenPublisher</code></div></div>` +
                    `<div class="note">${INFO_SVG}<p>${tr('dl.lin_rpi_html', '<strong>Raspberry Pi &amp; ARM Linux:</strong> Open <a href="https://openpublisher.app">openpublisher.app</a> in Chromium and click <strong>Install</strong> in the address bar for a fast hardware-accelerated desktop app, or self-host offline with <code>git clone https://github.com/rmellis/open-publisher.git</code> and <code>python3 -m http.server 8080</code>.')}</p></div>`
            },
            bsd: {
                title: tr('dl.bsd_title', 'OpenPublisher for FreeBSD'),
                sub: tr('dl.bsd_sub', 'Native package for FreeBSD 13, 14 & 15 (amd64) · Zero Linuxulator overhead.'),
                badge: tr('dl.bsd_badge', 'Native Port'),
                arch: tr('dl.bsd_arch', 'amd64 native'),
                packages: [
                    {
                        title: tr('dl.bsd_p1_t', 'FreeBSD Package (.pkg)'),
                        desc: tr('dl.bsd_p1_d', 'Native FreeBSD Electron bridge · Smooth 60 FPS vector canvas'),
                        pill: tr('dl.bsd_p1_pill', 'Native .pkg'),
                        url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-freebsd.pkg',
                        primary: true,
                        icon: ICON_PKG
                    }
                ],
                notesHtml: `<div class="note">${INFO_SVG}<div><strong>${tr('dl.bsd_note_title', 'Install from the terminal:')}</strong><code class="cmd">pkg install ./openpublisher5_amd64-freebsd.pkg</code><p style="margin-top:10px">${tr('dl.bsd_note_p', 'Tested on FreeBSD 15-CURRENT / 15, and backward compatible with FreeBSD 14 and 13. Bypasses the Linuxulator for native X11 and Wayland vector rendering.')}</p></div></div>`
            }
        };
    };

    /* ==========================================================================
       4. Smart macOS architecture detection (Apple Silicon vs Intel Tahoe+ vs Legacy)
       ========================================================================== */
    const detectWebGLRenderer = () => {
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (!gl) return '';
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            if (dbg) {
                const unmasked = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
                if (unmasked) return String(unmasked);
            }
            return String(gl.getParameter(gl.RENDERER) || '');
        } catch (err) {
            return '';
        }
    };

    const parseMacOsMajor = (verStr) => {
        if (!verStr) return null;
        const m = String(verStr).match(/^(\d+)/);
        return m ? parseInt(m[1], 10) : null;
    };

    const buildMacProfile = (arch, osMajor, onMac) => {
        if (!onMac) {
            return {
                onMac: false,
                recommended: 'arm64',
                badgeKey: 'dl.mac_badge_default',
                badgeFallback: '3 macOS Builds · Apple Silicon & Intel',
                arch: 'arm64 & x86_64',
                detKey: 'dl.mac_det_generic',
                detFallback: 'Choose Apple Silicon (M1+) for modern ARM Macs, Intel Tahoe+ for Liquid Glass on Intel, or Legacy for macOS 10.15 Catalina - 15 Sequoia.'
            };
        }
        if (arch === 'arm') {
            return {
                onMac: true,
                recommended: 'arm64',
                badgeKey: 'dl.mac_badge_arm',
                badgeFallback: 'Recommended for Your Mac · Apple Silicon',
                arch: 'Apple Silicon (arm64)',
                detKey: 'dl.mac_det_arm',
                detFallback: 'Detected an Apple Silicon Mac. The native arm64 build runs with zero Rosetta 2 on macOS 13 Ventura through macOS 26 Tahoe+.'
            };
        }
        if (arch === 'x86' && osMajor !== null && osMajor >= 16) {
            return {
                onMac: true,
                recommended: 'intel-modern',
                badgeKey: 'dl.mac_badge_intel_modern',
                badgeFallback: 'Recommended for Your Mac · Intel Tahoe+',
                arch: 'Intel x86_64 · macOS 26+',
                detKey: 'dl.mac_det_intel_modern',
                detFallback: 'Detected an Intel Mac on macOS Tahoe+ (Liquid Glass). Recommending the modern Intel build.'
            };
        }
        if (arch === 'x86') {
            return {
                onMac: true,
                recommended: 'intel-legacy',
                badgeKey: 'dl.mac_badge_intel_legacy',
                badgeFallback: 'Recommended for Your Mac · Catalina - Sequoia',
                arch: 'Intel x86_64 · macOS 10.15 - 15',
                detKey: 'dl.mac_det_intel_legacy',
                detFallback: 'Detected an Intel Mac (macOS Catalina - Sequoia). Recommending the pinned 5.1.4 build, with the modern Tahoe+ Intel build also available.'
            };
        }
        return buildMacProfile(null, null, false);
    };

    const detectMacProfileSync = (onMac) => {
        if (!onMac) return buildMacProfile(null, null, false);
        const ua = navigator.userAgent || '';
        let arch = null;
        if (/arm64|aarch64/i.test(ua)) {
            arch = 'arm';
        } else {
            const renderer = detectWebGLRenderer();
            if (/Apple M\d|Apple GPU/i.test(renderer)) arch = 'arm';
            else if (/Intel|AMD|Radeon|NVIDIA/i.test(renderer)) arch = 'x86';
        }
        let osMajor = null;
        const macVer = ua.match(/Mac OS X (\d+)[_.](\d+)/i);
        if (macVer) {
            const maj = parseInt(macVer[1], 10);
            osMajor = maj >= 16 ? maj : 10;
        }
        return buildMacProfile(arch, osMajor, true);
    };

    const resolveMacProfileAsync = (onMac, onResolved) => {
        if (!onMac || !(navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function')) {
            return;
        }
        navigator.userAgentData.getHighEntropyValues(['architecture', 'platformVersion']).then((hints) => {
            if (!hints) return;
            let arch = null;
            if (/arm/i.test(hints.architecture || '')) {
                arch = 'arm';
            } else if (/x86|amd64|intel/i.test(hints.architecture || '')) {
                arch = 'x86';
            } else {
                const renderer = detectWebGLRenderer();
                if (/Apple M\d|Apple GPU/i.test(renderer)) arch = 'arm';
                else if (/Intel|AMD|Radeon|NVIDIA/i.test(renderer)) arch = 'x86';
            }
            const osMajor = parseMacOsMajor(hints.platformVersion);
            onResolved(buildMacProfile(arch, osMajor, true));
        }).catch(() => {});
    };

    /* ==========================================================================
       5. Platform detection + segmented download panel
       ========================================================================== */
    const OS_LABELS = { win: 'Windows', mac: 'macOS', lin: 'Linux', bsd: 'FreeBSD' };

    const detectPlatform = () => {
        const ua = navigator.userAgent || '';
        const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
        const touchMac = /Mac/i.test(platform) && navigator.maxTouchPoints > 1;
        if (/Android|iPhone|iPad|iPod|CrOS|Mobile/i.test(ua) || touchMac) {
            return { os: 'win', mobile: true };
        }
        if (/FreeBSD/i.test(ua) || /FreeBSD/i.test(platform)) return { os: 'bsd', mobile: false };
        if (/Mac/i.test(ua) || /Mac/i.test(platform)) return { os: 'mac', mobile: false };
        if (/Linux|X11/i.test(ua) || /Linux/i.test(platform)) return { os: 'lin', mobile: false };
        return { os: 'win', mobile: false };
    };

    const panelTitle = document.getElementById('panelTitle');
    const panelSub = document.getElementById('panelSub');
    const panelBadge = document.getElementById('panelBadge');
    const panelArch = document.getElementById('panelArch');
    const panelButtons = document.getElementById('panelButtons');
    const panelNotes = document.getElementById('panelNotes');
    const osTabs = Array.from(document.querySelectorAll('.os-tab'));
    const heroDownloadLabel = document.getElementById('heroDownloadLabel');
    let currentOs = 'win';
    let macProfile = buildMacProfile(null, null, false);
    const platform = detectPlatform();

    const updateHeroDownloadLabel = () => {
        if (!heroDownloadLabel) return;
        heroDownloadLabel.textContent = platform.mobile
            ? tr('hero.btn_dl_generic', 'Download Desktop App')
            : tr('hero.btn_dl_os', 'Download for {os}', { os: OS_LABELS[platform.os] });
    };

    const packageHtml = (p) =>
        `<a class="pkg${p.primary ? ' pkg-primary' : ''}" href="${p.url}">` +
        `<span class="pkg-icon">${p.icon}</span>` +
        `<span class="pkg-text"><span class="pkg-title">${p.title}</span><span class="pkg-desc">${p.desc}</span></span>` +
        `<span class="pkg-pill">${p.pill}</span>${DL_SVG}</a>`;

    const setActiveTab = (osKey) => {
        osTabs.forEach((tab) => {
            const active = tab.getAttribute('data-os') === osKey;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            tab.setAttribute('tabindex', active ? '0' : '-1');
        });
    };

    const renderPanel = (osKey) => {
        currentOs = osKey;
        const osData = buildOsData(macProfile);
        const data = osData[osKey] || osData.win;

        if (panelTitle) panelTitle.textContent = data.title;
        if (panelSub) panelSub.textContent = data.sub;
        if (panelBadge) panelBadge.textContent = data.badge;
        if (panelArch) panelArch.textContent = data.arch;
        if (panelButtons) {
            panelButtons.innerHTML = data.packages.map(packageHtml).join('');
            panelButtons.removeAttribute('data-prerendered-os');
        }
        if (panelNotes) panelNotes.innerHTML = data.notesHtml;
        setActiveTab(osKey);
    };

    osTabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => renderPanel(tab.getAttribute('data-os')));
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const next = osTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + osTabs.length) % osTabs.length];
            next.focus();
            next.click();
        });
    });

    /* ==========================================================================
       6. Interface Tour screenshot switcher (0 CLS fixed stage)
       ========================================================================== */
    const TOUR_FALLBACKS = [
        {
            t: 'Start Dashboard & 280+ Templates',
            d: 'Launch straight into blank page sizes, ready-made flyers, brochures, and newsletters, or reopen local Recent Files with live Page 1 thumbnails.'
        },
        {
            t: 'Microsoft Publisher (.pub) Import',
            d: 'Bring legacy .pub publications into OpenPublisher as editable text boxes, shapes, arrows, images, and tables.'
        },
        {
            t: 'Wrap Text Contours & Multi-Column Layouts',
            d: 'Flow newsletters and bulletins cleanly around artwork with linked text boxes and custom Edit Wrap Points.'
        },
        {
            t: '11 Offline Creative & Puzzle Studios',
            d: 'Generate pure-vector word searches, crosswords, mazes, sudoku, calcudoku, tournament brackets, coloring pages, mandalas, and 3D paper nets.'
        },
        {
            t: '30 Built-In Languages & Full RTL Mirroring',
            d: 'Switch instantly between 30 native UI languages including full Arabic right-to-left workspace mirroring, Khmer, Korean, Japanese, and Chinese.'
        },
        {
            t: 'Dark Mode & Crisp Print Workflow',
            d: 'Switch effortlessly between Light, Dark, and Bright themes while keeping true paper stock colors and 384 DPI vector print accuracy.'
        }
    ];

    const tourTabs = Array.from(document.querySelectorAll('.tour-tab'));
    const tourImgs = Array.from(document.querySelectorAll('.tour-img'));
    const tourCaptionTitle = document.getElementById('tourCaptionTitle');
    const tourCaptionText = document.getElementById('tourCaptionText');
    let currentTourIdx = 0;

    const selectTourShot = (index) => {
        const safeIdx = Math.max(0, Math.min(TOUR_FALLBACKS.length - 1, Number(index) || 0));
        currentTourIdx = safeIdx;
        tourTabs.forEach((tab, idx) => {
            const active = idx === safeIdx;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            tab.setAttribute('tabindex', active ? '0' : '-1');
        });
        tourImgs.forEach((imgEl, idx) => {
            imgEl.classList.toggle('is-active', idx === safeIdx);
        });
        const fb = TOUR_FALLBACKS[safeIdx];
        if (fb) {
            if (tourCaptionTitle) tourCaptionTitle.textContent = tr(`tour.cap${safeIdx}_t`, fb.t);
            if (tourCaptionText) tourCaptionText.textContent = tr(`tour.cap${safeIdx}_d`, fb.d);
        }
    };

    tourTabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectTourShot(idx));
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const next = tourTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tourTabs.length) % tourTabs.length];
            next.focus();
            next.click();
        });
    });

    /* ==========================================================================
       7. Language Switcher UI + Dynamic Translation Application
       ========================================================================== */
    const langBtn = document.getElementById('langBtn');
    const langCodeEl = document.getElementById('langCode');
    const langMenu = document.getElementById('langMenu');
    const langPicker = document.getElementById('langPicker');

    const setLangMenuOpen = (open) => {
        if (!langBtn || !langMenu) return;
        langMenu.hidden = !open;
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    const renderLangMenu = () => {
        if (!langMenu) return;
        langMenu.innerHTML = LOCALES.map((l) =>
            `<button class="lang-opt${l.code === currentLang ? ' is-active' : ''}" type="button" role="option" data-lang="${l.code}" aria-selected="${l.code === currentLang ? 'true' : 'false'}">` +
            `<span lang="${l.code}" dir="${l.dir}">${l.native}</span>` +
            `<span class="lang-opt-code">${l.badge}</span></button>`
        ).join('');
    };

    const applyTranslationsToDom = (code, dict) => {
        snapshotEnglishDom();
        const meta = LOCALE_MAP.get(code) || LOCALES[0];
        currentLang = meta.code;
        currentDict = dict || {};

        root.setAttribute('lang', meta.code);
        root.setAttribute('dir', meta.dir);
        ensureScriptFont(meta.code);

        if (langCodeEl) langCodeEl.textContent = meta.badge;
        if (langBtn) {
            const label = tr('ui.lang_label', 'Choose language');
            langBtn.setAttribute('aria-label', label);
            langBtn.setAttribute('title', label);
        }

        if (meta.code === 'en') {
            document.title = enSnapshot.title;
            const descMeta = document.querySelector('meta[name="description"]');
            if (descMeta) descMeta.setAttribute('content', enSnapshot.desc);
            enSnapshot.text.forEach((txt, el) => { el.textContent = txt; });
            enSnapshot.html.forEach((html, el) => { el.innerHTML = html; });
        } else {
            document.title = tr('meta.title', enSnapshot.title);
            const descMeta = document.querySelector('meta[name="description"]');
            if (descMeta) descMeta.setAttribute('content', tr('meta.description', enSnapshot.desc));
            document.querySelectorAll('[data-i18n]').forEach((el) => {
                const key = el.getAttribute('data-i18n');
                el.textContent = tr(key, enSnapshot.text.get(el) || el.textContent);
            });
            document.querySelectorAll('[data-i18n-html]').forEach((el) => {
                const key = el.getAttribute('data-i18n-html');
                el.innerHTML = tr(key, enSnapshot.html.get(el) || el.innerHTML);
            });
        }

        syncThemeAria();
        updateHeroDownloadLabel();
        selectTourShot(currentTourIdx);
        renderPanel(currentOs);
        renderLangMenu();
    };

    const setLanguage = async (rawCode, persist) => {
        const code = normalizeLocale(rawCode) || 'en';
        if (persist) {
            try { localStorage.setItem('op-lang', code); } catch (err) {}
        }
        if (code === 'en') {
            if (currentLang !== 'en') applyTranslationsToDom('en', {});
            else renderLangMenu();
            return;
        }
        try {
            let dict = localeCache[code];
            if (!dict) {
                const res = await fetch(`locales/${code}.json`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                dict = await res.json();
                localeCache[code] = dict;
            }
            applyTranslationsToDom(code, dict);
        } catch (err) {
            if (currentLang !== 'en') applyTranslationsToDom('en', {});
        }
    };

    if (langBtn && langMenu) {
        renderLangMenu();
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLangMenuOpen(langMenu.hidden);
        });
        langMenu.addEventListener('click', (e) => {
            const opt = e.target.closest('.lang-opt');
            if (!opt) return;
            setLangMenuOpen(false);
            setLanguage(opt.getAttribute('data-lang'), true);
        });
        document.addEventListener('click', (e) => {
            if (langPicker && !langPicker.contains(e.target)) setLangMenuOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setLangMenuOpen(false);
        });
    }

    const detectInitialLanguage = () => {
        try {
            const urlLang = new URLSearchParams(window.location.search).get('lang');
            if (urlLang) return normalizeLocale(urlLang) || 'en';
        } catch (err) {}
        try {
            const saved = localStorage.getItem('op-lang');
            if (saved) return normalizeLocale(saved) || 'en';
        } catch (err) {}
        const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
        for (const l of langs) {
            const raw = String(l || '').trim().toLowerCase().replace(/_/g, '-');
            if (raw === 'ko-kp') return 'en';
            const norm = normalizeLocale(raw);
            if (norm) return norm;
        }
        return 'en';
    };

    /* ==========================================================================
       8. Boot: auto-detect OS & language (Windows + English pre-rendered for 0 CLS)
       ========================================================================== */
    updateHeroDownloadLabel();

    if (platform.os === 'mac') {
        macProfile = detectMacProfileSync(true);
        renderPanel('mac');
        resolveMacProfileAsync(true, (profile) => {
            macProfile = profile;
            if (currentOs === 'mac') renderPanel('mac');
        });
    } else if (platform.os !== 'win') {
        renderPanel(platform.os);
    } else {
        setActiveTab('win');
    }

    const initialLang = detectInitialLanguage();
    if (initialLang !== 'en') {
        setLanguage(initialLang, false);
    }
});
