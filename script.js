/**
 * OpenPublisher Get Portal - interactive logic
 * Theme toggle, mobile menu, OS auto-detection, segmented download switcher
 * and the smart macOS architecture recommender.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Light / Dark theme toggle (Light is the default, preference persists)
       ========================================================================== */
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#041010' : '#f4f6f5');
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
            themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        }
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
        navBurger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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
       3. Download packages (all pinned release URLs live here)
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

    const osData = {
        win: {
            title: 'OpenPublisher for Windows',
            sub: 'Windows 10 &amp; 11 (64-bit) installers, plus a dedicated 32-bit build for legacy Windows XP.',
            badge: '3 Windows Builds',
            arch: '64-bit amd64 \u00b7 32-bit x86',
            packages: [
                {
                    title: 'Windows Installer (.exe)',
                    desc: '64-bit &middot; Start Menu shortcuts and .opub file associations',
                    pill: '158 MB &middot; SmartScreen Cleared',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows.exe',
                    primary: true,
                    icon: ICON_WIN_INSTALLER
                },
                {
                    title: 'Standalone Portable (.exe)',
                    desc: '64-bit &middot; Run from a USB drive, no admin rights needed',
                    pill: 'Zero Install',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows-portable.exe',
                    primary: false,
                    icon: ICON_WIN_PORTABLE
                },
                {
                    title: 'Windows XP Edition (.exe)',
                    desc: 'Legacy 32-bit x86 &middot; Standalone build tuned for Windows XP SP3',
                    pill: 'Legacy &middot; 32-bit',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.8.0/OpenPublisher5-i386-windowsXP.exe',
                    primary: false,
                    icon: ICON_WIN_PORTABLE
                }
            ],
            notesHtml:
                `<div class="note">${INFO_SVG}<p><strong>Why Windows 5.1.4?</strong> The Windows installer stays pinned to version 5.1.4 to preserve its Microsoft Defender SmartScreen trust. The desktop wrapper loads the latest live web engine on every launch, so you still get every new feature immediately.</p></div>` +
                `<div class="note note-warn">${WARN_SVG}<p><strong>Windows XP legacy warning:</strong> Running the legacy XP app on modern Windows (10/11) will result in being unable to drag the app around or close it, due to specific Windows XP tuning. Please use the 64-bit builds on modern systems.</p></div>`
        },
        mac: {
            title: 'OpenPublisher for macOS',
            sub: 'macOS 10.15 Catalina through macOS 26 Tahoe+ &bull; Native Apple Silicon &amp; Intel builds.',
            badge: '3 macOS Builds \u00b7 Apple Silicon & Intel',
            arch: 'arm64 & x86_64',
            packages: [],
            notesHtml: ''
        },
        lin: {
            title: 'OpenPublisher for Linux',
            sub: 'All modern distributions (GLIBC 2.28+) &bull; Native Wayland &amp; X11 integration.',
            badge: '5 Package Formats',
            arch: '64-bit amd64',
            packages: [
                {
                    title: 'Portable AppImage (.AppImage)',
                    desc: 'Universal portable binary &middot; Runs on all modern distributions',
                    pill: 'Universal',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.23.2/openpublisher5_amd64-linux.AppImage',
                    primary: true,
                    icon: ICON_APPIMAGE
                },
                {
                    title: 'Debian / Ubuntu (.deb)',
                    desc: 'Debian, Ubuntu, Linux Mint, Pop!_OS, Zorin OS',
                    pill: 'APT',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.deb',
                    primary: false,
                    icon: ICON_DEB
                },
                {
                    title: 'Fedora / RHEL (.rpm)',
                    desc: 'Fedora, RHEL, openSUSE, CentOS, Rocky Linux',
                    pill: 'RPM',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.rpm',
                    primary: false,
                    icon: ICON_RPM
                },
                {
                    title: 'Flatpak Bundle (.flatpak)',
                    desc: 'Sandboxed package &middot; Ideal for SteamOS, Arch, Silverblue',
                    pill: 'Sandboxed',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.flatpak',
                    primary: false,
                    icon: ICON_FLATPAK
                },
                {
                    title: 'Universal Installer (.run)',
                    desc: 'Self-extracting POSIX shell bundle with desktop registration',
                    pill: 'POSIX Shell',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.run',
                    primary: false,
                    icon: ICON_RUN
                }
            ],
            notesHtml:
                `<div class="note">${INFO_SVG}<p><strong>Linux desktop integration:</strong> Bundled with the Noto Color Emoji font (prevents missing-glyph tofu boxes) and registers the MIME type <code>application/x-openpublisher</code> in the XDG desktop database.</p></div>`
        },
        bsd: {
            title: 'OpenPublisher for FreeBSD',
            sub: 'Native package for FreeBSD 13, 14 &amp; 15 (amd64) &bull; Zero Linuxulator overhead.',
            badge: 'Native Port',
            arch: 'amd64 native',
            packages: [
                {
                    title: 'FreeBSD Package (.pkg)',
                    desc: 'Native FreeBSD Electron bridge &middot; Smooth 60 FPS vector canvas',
                    pill: 'Native .pkg',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-freebsd.pkg',
                    primary: true,
                    icon: ICON_PKG
                }
            ],
            notesHtml:
                `<div class="note">${INFO_SVG}<div><strong>Install from the terminal:</strong><code class="cmd">pkg install ./openpublisher5_amd64-freebsd.pkg</code><p style="margin-top:10px">Tested on FreeBSD 15-CURRENT / 15, and backward compatible with FreeBSD 14 and 13. Bypasses the Linuxulator for native X11 and Wayland vector rendering.</p></div></div>`
        }
    };

    /* ==========================================================================
       4. Smart macOS architecture detection (Apple Silicon vs Intel Tahoe+ vs Legacy)
       ========================================================================== */
    const macBuilds = {
        arm64: {
            baseTitle: 'Apple Silicon (.dmg)',
            pillDefault: '205 MB &middot; Apple Silicon M1+',
            sizeLabel: '205 MB',
            desc: 'Native arm64 for M1/M2/M3/M4+ (macOS 13+) &middot; Zero Rosetta 2, Liquid Glass',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_arm64-macos.dmg'
        },
        'intel-modern': {
            baseTitle: 'Intel Tahoe+ (.dmg)',
            pillDefault: '229 MB &middot; Intel Tahoe+',
            sizeLabel: '229 MB',
            desc: 'Intel x86_64 for macOS 26 Tahoe+ (also 13 - 15) &middot; Liquid Glass',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_amd64-macos-tahoe.dmg'
        },
        'intel-legacy': {
            baseTitle: 'Intel Legacy (.dmg)',
            pillDefault: '222 MB &middot; Catalina - Sequoia',
            sizeLabel: '222 MB',
            desc: 'Pinned 5.1.4 build for Intel Macs on macOS 10.15 Catalina through 15 Sequoia',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-macos.dmg'
        }
    };

    const GENERIC_MAC_TEXT = 'Choose Apple Silicon (M1+) for modern ARM Macs, Intel Tahoe+ for Liquid Glass on Intel, or Legacy for macOS 10.15 Catalina - 15 Sequoia.';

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
            return { onMac: false, recommended: 'arm64', badge: '3 macOS Builds \u00b7 Apple Silicon & Intel', arch: 'arm64 & x86_64', detectedText: GENERIC_MAC_TEXT };
        }
        if (arch === 'arm') {
            return {
                onMac: true,
                recommended: 'arm64',
                badge: 'Recommended for Your Mac \u00b7 Apple Silicon',
                arch: 'Apple Silicon (arm64)',
                detectedText: 'Detected an Apple Silicon Mac. The native arm64 build runs with zero Rosetta 2 on macOS 13 Ventura through macOS 26 Tahoe+.'
            };
        }
        if (arch === 'x86' && osMajor !== null && osMajor >= 16) {
            return {
                onMac: true,
                recommended: 'intel-modern',
                badge: 'Recommended for Your Mac \u00b7 Intel Tahoe+',
                arch: 'Intel x86_64 \u00b7 macOS 26+',
                detectedText: 'Detected an Intel Mac on macOS Tahoe+ (Liquid Glass). Recommending the modern Intel build.'
            };
        }
        if (arch === 'x86') {
            return {
                onMac: true,
                recommended: 'intel-legacy',
                badge: 'Recommended for Your Mac \u00b7 Catalina - Sequoia',
                arch: 'Intel x86_64 \u00b7 macOS 10.15 - 15',
                detectedText: 'Detected an Intel Mac (macOS Catalina - Sequoia). Recommending the pinned 5.1.4 build, with the modern Tahoe+ Intel build also available.'
            };
        }
        return { onMac: true, recommended: 'arm64', badge: '3 macOS Builds \u00b7 Apple Silicon & Intel', arch: 'arm64 & x86_64', detectedText: GENERIC_MAC_TEXT };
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

    const applyMacProfile = (profile) => {
        const orderMap = {
            arm64: ['arm64', 'intel-modern', 'intel-legacy'],
            'intel-modern': ['intel-modern', 'intel-legacy', 'arm64'],
            'intel-legacy': ['intel-legacy', 'intel-modern', 'arm64']
        };
        const order = orderMap[profile.recommended] || orderMap.arm64;

        osData.mac.badge = profile.badge;
        osData.mac.arch = profile.arch;
        osData.mac.packages = order.map((key, idx) => {
            const item = macBuilds[key];
            const isPrimary = idx === 0;
            return {
                title: item.baseTitle,
                desc: item.desc,
                pill: isPrimary && profile.onMac ? `Recommended &middot; ${item.sizeLabel}` : item.pillDefault,
                url: item.url,
                primary: isPrimary,
                icon: ICON_MAC
            };
        });
        osData.mac.notesHtml =
            `<div class="note">${INFO_SVG}<p><strong>Architecture guide:</strong> ${profile.detectedText} Modern builds run on Chromium 159 with Liquid Glass styling and a refreshed menu bar.</p></div>` +
            `<div class="note note-warn">${WARN_SVG}<div><details class="note-details" open><summary>macOS first-launch note (unsigned freeware)</summary><ul>` +
            '<li><strong>Apple Silicon (arm64):</strong> Drag <code>OpenPublisher.app</code> to <code>/Applications</code>, then run <code>xattr -cr /Applications/OpenPublisher.app</code> once in Terminal (macOS labels ad-hoc signed <code>arm64</code> downloads as "damaged").</li>' +
            '<li><strong>Intel Macs:</strong> If blocked on first launch, open <strong>System Settings -&gt; Privacy &amp; Security</strong> and click <strong>Open Anyway</strong>.</li>' +
            '<li><strong>School / work Macs (no Terminal):</strong> Open <code>openpublisher.app</code> in Safari and choose <strong>File -&gt; Add to Dock</strong> (or <strong>Install App</strong> in Chrome or Edge).</li>' +
            '</ul></details></div></div>';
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
        if (osKey === 'mac') applyMacProfile(macProfile);
        const data = osData[osKey] || osData.win;

        if (panelTitle) panelTitle.textContent = data.title;
        if (panelSub) panelSub.innerHTML = data.sub;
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
    const TOUR_CAPTIONS = [
        {
            title: 'Start Dashboard & 280+ Templates',
            text: 'Launch straight into blank page sizes, ready-made flyers, brochures, and newsletters, or reopen local Recent Files with live Page 1 thumbnails.'
        },
        {
            title: 'Microsoft Publisher (.pub) Import',
            text: 'Bring legacy .pub publications into OpenPublisher as editable text boxes, shapes, arrows, images, and tables.'
        },
        {
            title: 'Wrap Text Contours & Multi-Column Layouts',
            text: 'Flow newsletters and bulletins cleanly around artwork with linked text boxes and custom Edit Wrap Points.'
        },
        {
            title: '11 Offline Creative & Puzzle Studios',
            text: 'Generate pure-vector word searches, crosswords, mazes, sudoku, calcudoku, tournament brackets, coloring pages, mandalas, and 3D paper nets.'
        },
        {
            title: '30 Built-In Languages & Full RTL Mirroring',
            text: 'Switch instantly between 30 native UI languages including full Arabic right-to-left workspace mirroring, Khmer, Korean, Japanese, and Chinese.'
        },
        {
            title: 'Dark Mode & Crisp Print Workflow',
            text: 'Switch effortlessly between Light, Dark, and Bright themes while keeping true paper stock colors and 384 DPI vector print accuracy.'
        }
    ];

    const tourTabs = Array.from(document.querySelectorAll('.tour-tab'));
    const tourImgs = Array.from(document.querySelectorAll('.tour-img'));
    const tourCaptionTitle = document.getElementById('tourCaptionTitle');
    const tourCaptionText = document.getElementById('tourCaptionText');

    const selectTourShot = (index) => {
        const safeIdx = Math.max(0, Math.min(TOUR_CAPTIONS.length - 1, Number(index) || 0));
        tourTabs.forEach((tab, idx) => {
            const active = idx === safeIdx;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            tab.setAttribute('tabindex', active ? '0' : '-1');
        });
        tourImgs.forEach((imgEl, idx) => {
            imgEl.classList.toggle('is-active', idx === safeIdx);
        });
        const cap = TOUR_CAPTIONS[safeIdx];
        if (cap) {
            if (tourCaptionTitle) tourCaptionTitle.textContent = cap.title;
            if (tourCaptionText) tourCaptionText.textContent = cap.text;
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
       7. Boot: auto-detect OS (Windows is pre-rendered in HTML for 0 CLS)
       ========================================================================== */
    const platform = detectPlatform();

    if (heroDownloadLabel) {
        heroDownloadLabel.textContent = platform.mobile ? 'Download Desktop App' : `Download for ${OS_LABELS[platform.os]}`;
    }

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
        // Windows visitors keep the pre-rendered HTML untouched
        setActiveTab('win');
    }
});
