/**
 * Open Publisher V5 - Apple-Standard Interactive Logic
 * Segmented OS Switcher (All Packages as Prominent Buttons), 72 Client Features Catalog Filter, & Ribbon Tour
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. OS Download Panel Data & Dynamic Multi-Button Renderer (Local Icons)
       ========================================================================== */
    const osData = {
        win: {
            title: 'Open Publisher V5 for Windows',
            sub: 'Complete standalone desktop publishing suite for Windows 10 &amp; 11 (64-bit) &bull; Main NW.js application with optional Gecko speed alternative',
            badge: 'Official Release',
            arch: '64-bit amd64',
            buttons: [
                {
                    title: 'Download Windows Installer (.exe)',
                    desc: 'Main NW.js setup &bull; Start Menu shortcuts, Explorer .opub associations',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows.exe',
                    isPrimary: true,
                    icon: '<img src="images/icon_windows_installer.png" alt="Windows Installer" class="btn-pkg-img" width="128" height="128">'
                },
                {
                    title: 'Download Standalone Portable (.exe)',
                    desc: 'Zero installation &bull; Run from USB or any directory without admin rights',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-windows-portable.exe',
                    isPrimary: false,
                    icon: '<img src="images/icon_windows_portable.png" alt="Windows Portable" class="btn-pkg-img" width="128" height="128">'
                },
                {
                    title: 'Gecko Edition (.exe) <span class="coming-soon-pill">Paused</span>',
                    desc: 'Temporarily paused during AV clearance &bull; Tuned Mozilla Gecko core (79 MB)',
                    disabled: true,
                    icon: '<img src="images/icon_windows_installer.png" alt="Windows Gecko Edition" class="btn-pkg-img" width="128" height="128">'
                },
                {
                    title: 'Gecko Portable Edition <span class="coming-soon-pill">Paused</span>',
                    desc: 'Temporarily paused during AV clearance &bull; Standalone Mozilla Gecko portable package',
                    disabled: true,
                    icon: '<img src="images/icon_windows_portable.png" alt="Gecko Portable Edition" class="btn-pkg-img" width="128" height="128">'
                },
                {
                    title: 'Download Windows XP Edition (.exe)',
                    desc: 'Legacy x86 standalone &bull; Chromeless Gecko engine tuned for Windows XP SP3',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.8.0/OpenPublisher5-i386-windowsXP.exe',
                    isPrimary: false,
                    icon: '<img src="images/icon_windows_portable.png" alt="Windows XP Edition" class="btn-pkg-img" width="128" height="128">'
                }
            ],
            notesHtml: `
                <div class="note-box">
                    <strong>Windows Integration &amp; Speed Alternative:</strong> Main NW.js builds auto-discover local Windows fonts, support Always-on-Top pushpin, and DWM window shadow styling. For users wanting faster canvas zoom speeds and a 79 MB installer, the experimental <strong>Gecko Edition</strong> (Mozilla Gecko core, zero zoom lag, better system tray, branded toasts, and OTA updates) is offered alongside as an optional performance alternative.
                </div>
                <div class="note-box-warning">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                    <span><strong>Gecko Edition Only (Third-Party AV Notice):</strong> While Microsoft cleared the Gecko build, delays during initial clearance caused dozens of third-party antivirus vendors to copy each other's flags. Standard V5 Installer &amp; Portable builds above are completely unaffected.</span>
                </div>
                <div class="note-box-warning">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                    <span><strong>XP Compatibility Note:</strong> Running the legacy XP app on modern Windows (10/11) will result in being unable to drag the app around or close the app due to specific Windows XP tuning. Please use the 64-bit build above on modern systems.</span>
                </div>
            `
        },
        mac: {
            title: 'Open Publisher V5 for macOS',
            sub: 'Complete standalone desktop publishing suite for macOS 10.15 Catalina through macOS 26 Tahoe+ &bull; Native Apple Silicon &amp; Intel builds',
            badge: '3 macOS Builds · Apple Silicon & Intel',
            arch: 'arm64 & x86_64',
            buttons: [
                {
                    title: 'Download Apple Silicon (.dmg) <span class="rollout-pill">M1+ &bull; 205 MB</span>',
                    desc: 'Native arm64 for M1/M2/M3/M4+ (macOS 13+) &bull; Zero Rosetta 2, Chromium 159 &amp; Liquid Glass',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_arm64-macos.dmg',
                    isPrimary: true,
                    icon: '<img src="images/icon_macos_dmg.png" alt="macOS Apple Silicon DMG" class="btn-pkg-img" width="256" height="256">'
                },
                {
                    title: 'Download Intel Tahoe+ (.dmg) <span class="rollout-pill">Liquid Glass &bull; 229 MB</span>',
                    desc: 'Intel x86_64 for macOS 26 Tahoe+ (also 13 - 15) &bull; Chromium 159 &amp; refreshed 9-menu bar',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_amd64-macos-tahoe.dmg',
                    isPrimary: false,
                    icon: '<img src="images/icon_macos_dmg.png" alt="macOS Intel Modern DMG" class="btn-pkg-img" width="256" height="256">'
                },
                {
                    title: 'Download Intel Legacy (.dmg) <span class="coming-soon-pill">Catalina - Sequoia &bull; 222 MB</span>',
                    desc: 'Pinned 5.1.4 build for Intel Macs on macOS 10.15 Catalina through 15 Sequoia',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-macos.dmg',
                    isPrimary: false,
                    icon: '<img src="images/icon_macos_dmg.png" alt="macOS Legacy DMG" class="btn-pkg-img" width="256" height="256">'
                }
            ],
            notesHtml: `
                <div class="note-box">
                    <strong>Detected &amp; Architecture Guide:</strong> Choose Apple Silicon (M1+) for modern ARM Macs, Intel Tahoe+ for Liquid Glass on Intel, or Legacy for macOS 10.15 Catalina - 15 Sequoia. Modern builds run on Chromium 159 with the 20px Liquid Glass border removed, rebuilt 1-click Maximize/Restore, monochrome tray icon, 9-menu bar, and ~345 MB leaner size.
                </div>
                <div class="note-box-warning">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                    <div>
                        <strong>macOS First-Launch Note (Unsigned Freeware):</strong>
                        <ul class="mac-launch-list">
                            <li><strong>Apple Silicon (arm64):</strong> Drag <code>OpenPublisher.app</code> to <code>/Applications</code>, then run <code>xattr -cr /Applications/OpenPublisher.app</code> once in Terminal (macOS labels ad-hoc signed <code>arm64</code> downloads as "damaged").</li>
                            <li><strong>Intel Macs:</strong> If blocked on first launch, open <strong>System Settings -&gt; Privacy &amp; Security</strong> and click <strong>Open Anyway</strong>.</li>
                            <li><strong>School / Work Macs (no Terminal):</strong> Open <code>openpublisher.app</code> in Safari and choose <strong>File -&gt; Add to Dock</strong> (or <strong>Install App</strong> in Chrome/Edge). Click <strong>Don't Allow</strong> once if prompted for Microphone.</li>
                        </ul>
                    </div>
                </div>
            `
        },
        lin: {
            title: 'Open Publisher V5 for Linux',
            sub: 'Complete standalone desktop publishing suite for all modern Linux distros (GLIBC 2.28+) &bull; Wayland &amp; X11 native integration',
            badge: '5 Package Formats',
            arch: '64-bit amd64',
            buttons: [
                {
                    title: 'Download Portable (.AppImage)',
                    desc: 'Universal portable binary &bull; Runs on all modern Linux distributions',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.23.2/openpublisher5_amd64-linux.AppImage',
                    isPrimary: true,
                    icon: '<img src="images/icon_linux_appimage.png" alt="Linux AppImage" class="btn-pkg-img" width="211" height="256">'
                },
                {
                    title: 'Download Debian / Ubuntu (.deb)',
                    desc: 'For Debian, Ubuntu, Linux Mint, Pop!_OS, Zorin OS',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.deb',
                    isPrimary: false,
                    icon: '<img src="images/icon_linux_deb.png" alt="Debian DEB" class="btn-pkg-img" width="211" height="256">'
                },
                {
                    title: 'Download Red Hat / Fedora (.rpm)',
                    desc: 'For Fedora, RHEL, openSUSE, CentOS, Rocky Linux',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.rpm',
                    isPrimary: false,
                    icon: '<img src="images/icon_linux_rpm.png" alt="Red Hat RPM" class="btn-pkg-img" width="256" height="311">'
                },
                {
                    title: 'Download Flatpak (.flatpak)',
                    desc: 'Sandboxed package &bull; Ideal for SteamOS, Arch, Silverblue',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.flatpak',
                    isPrimary: false,
                    icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2.06 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z"/></svg>'
                },
                {
                    title: 'Download Universal .RUN Installer',
                    desc: 'Self-extracting POSIX shell bundle with system desktop registration',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-linux.run',
                    isPrimary: false,
                    icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20 19V7H4V19H20M20 3C21.1 3 22 3.9 22 5V19C22 20.1 21.1 21 20 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3H20M13 13.5L8.5 9L9.9 7.6L14.4 12.1L13 13.5M16 17H11V15H16V17Z"/></svg>'
                }
            ],
            notesHtml: `
                <div class="note-box">
                    <strong>Linux Desktop Integration:</strong> Bundled with Noto Color Emoji font (prevents missing-glyph tofu boxes) and registers MIME type <code>application/x-openpublisher</code> in the XDG desktop database.
                </div>
            `
        },
        bsd: {
            title: 'Open Publisher V5 for FreeBSD',
            sub: 'Complete native desktop publishing package for FreeBSD 13, 14 &amp; 15 (amd64) &bull; 60 FPS vector canvas &amp; zero Linuxulator overhead',
            badge: 'Native Port',
            arch: 'amd64 native',
            buttons: [
                {
                    title: 'Download FreeBSD Package (.pkg)',
                    desc: 'Native FreeBSD Electron bridge &bull; 60 FPS vector canvas',
                    url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-freebsd.pkg',
                    isPrimary: true,
                    icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>'
                }
            ],
            notesHtml: `
                <div class="note-box terminal-note">
                    <span class="note-title">Installation via terminal:</span>
                    <code class="cmd-pill">pkg install ./openpublisher5_amd64-freebsd.pkg</code>
                    <p class="sub-note">Tested on FreeBSD 15-CURRENT / 15; backward compatible with FreeBSD 14 and 13. Bypasses Linuxulator for native X11/Wayland vector rendering.</p>
                </div>
            `
        }
    };

    const macBuilds = {
        arm64: {
            key: 'arm64',
            baseTitle: 'Download Apple Silicon (.dmg)',
            pillDefault: 'M1+ &bull; 205 MB',
            sizeLabel: '205 MB',
            desc: 'Native arm64 for M1/M2/M3/M4+ (macOS 13+) &bull; Zero Rosetta 2, Chromium 159 &amp; Liquid Glass',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_arm64-macos.dmg',
            icon: '<img src="images/icon_macos_dmg.png" alt="macOS Apple Silicon DMG" class="btn-pkg-img" width="256" height="256">'
        },
        'intel-modern': {
            key: 'intel-modern',
            baseTitle: 'Download Intel Tahoe+ (.dmg)',
            pillDefault: 'Liquid Glass &bull; 229 MB',
            sizeLabel: '229 MB',
            desc: 'Intel x86_64 for macOS 26 Tahoe+ (also 13 - 15) &bull; Chromium 159 &amp; refreshed 9-menu bar',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.30.13/openpublisher5_amd64-macos-tahoe.dmg',
            icon: '<img src="images/icon_macos_dmg.png" alt="macOS Intel Modern DMG" class="btn-pkg-img" width="256" height="256">'
        },
        'intel-legacy': {
            key: 'intel-legacy',
            baseTitle: 'Download Intel Legacy (.dmg)',
            pillDefault: 'Catalina - Sequoia &bull; 222 MB',
            sizeLabel: '222 MB',
            desc: 'Pinned 5.1.4 build for Intel Macs on macOS 10.15 Catalina through 15 Sequoia',
            url: 'https://github.com/rmellis/open-publisher/releases/download/5.1.4/openpublisher5_amd64-macos.dmg',
            icon: '<img src="images/icon_macos_dmg.png" alt="macOS Legacy DMG" class="btn-pkg-img" width="256" height="256">'
        }
    };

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
                badge: '3 macOS Builds · Apple Silicon & Intel',
                arch: 'arm64 & x86_64',
                detectedText: 'Choose Apple Silicon (M1+) for modern ARM Macs, Intel Tahoe+ for Liquid Glass on Intel, or Legacy for macOS 10.15 Catalina - 15 Sequoia.'
            };
        }
        if (arch === 'arm') {
            return {
                onMac: true,
                recommended: 'arm64',
                badge: 'Recommended for Your Mac · Apple Silicon',
                arch: 'Apple Silicon (arm64)',
                detectedText: 'Detected Apple Silicon Mac. The native arm64 build runs with zero Rosetta 2 on macOS 13 Ventura through macOS 26 Tahoe+.'
            };
        }
        if (arch === 'x86' && osMajor !== null && osMajor >= 16) {
            return {
                onMac: true,
                recommended: 'intel-modern',
                badge: 'Recommended for Your Mac · Intel Tahoe+',
                arch: 'Intel x86_64 · macOS 26+ (Liquid Glass)',
                detectedText: 'Detected Intel Mac on macOS Tahoe+ (Liquid Glass). Recommending the Modern Intel build on Chromium 159.'
            };
        }
        if (arch === 'x86') {
            return {
                onMac: true,
                recommended: 'intel-legacy',
                badge: 'Recommended for Your Mac · Catalina - Sequoia',
                arch: 'Intel x86_64 · macOS 10.15 - 15',
                detectedText: 'Detected Intel Mac (macOS Catalina - Sequoia). Recommending our pinned 5.1.4 build, with the Modern Tahoe+ Intel build also available.'
            };
        }
        return {
            onMac: true,
            recommended: 'arm64',
            badge: '3 macOS Builds · Apple Silicon & Intel',
            arch: 'arm64 & x86_64',
            detectedText: 'Choose Apple Silicon (M1+) for modern ARM Macs, Intel Tahoe+ for Liquid Glass on Intel, or Legacy for macOS 10.15 Catalina - 15 Sequoia.'
        };
    };

    const detectMacProfileSync = (onMac) => {
        if (!onMac) return buildMacProfile(null, null, false);
        const ua = navigator.userAgent || '';
        let arch = null;
        if (/arm64|aarch64/i.test(ua)) {
            arch = 'arm';
        } else {
            const renderer = detectWebGLRenderer();
            if (/Apple M\d|Apple GPU/i.test(renderer)) {
                arch = 'arm';
            } else if (/Intel|AMD|Radeon|NVIDIA/i.test(renderer)) {
                arch = 'x86';
            }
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
        osData.mac.buttons = order.map((key, idx) => {
            const item = macBuilds[key];
            const isPrimary = idx === 0;
            const pillText = isPrimary && profile.onMac ? `Recommended &bull; ${item.sizeLabel}` : item.pillDefault;
            const pillClass = !isPrimary && key === 'intel-legacy' ? 'coming-soon-pill' : 'rollout-pill';
            return {
                title: `${item.baseTitle} <span class="${pillClass}">${pillText}</span>`,
                desc: item.desc,
                url: item.url,
                isPrimary: isPrimary,
                icon: item.icon
            };
        });
        osData.mac.notesHtml = `
            <div class="note-box">
                <strong>Detected &amp; Architecture Guide:</strong> ${profile.detectedText} Modern builds run on Chromium 159 with the 20px Liquid Glass border removed, rebuilt 1-click Maximize/Restore, monochrome tray icon, 9-menu bar, and ~345 MB leaner size.
            </div>
            <div class="note-box-warning">
                <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                <div>
                    <strong>macOS First-Launch Note (Unsigned Freeware):</strong>
                    <ul class="mac-launch-list">
                        <li><strong>Apple Silicon (arm64):</strong> Drag <code>OpenPublisher.app</code> to <code>/Applications</code>, then run <code>xattr -cr /Applications/OpenPublisher.app</code> once in Terminal (macOS labels ad-hoc signed <code>arm64</code> downloads as "damaged").</li>
                        <li><strong>Intel Macs:</strong> If blocked on first launch, open <strong>System Settings -&gt; Privacy &amp; Security</strong> and click <strong>Open Anyway</strong>.</li>
                        <li><strong>School / Work Macs (no Terminal):</strong> Open <code>openpublisher.app</code> in Safari and choose <strong>File -&gt; Add to Dock</strong> (or <strong>Install App</strong> in Chrome/Edge). Click <strong>Don't Allow</strong> once if prompted for Microphone.</li>
                    </ul>
                </div>
            </div>
        `;

        const macCardActions = document.getElementById('mac-card-actions');
        if (macCardActions && profile.onMac) {
            const classByIndex = ['btn-platform', 'btn-platform-outline', 'btn-platform-subtle'];
            order.forEach((key, idx) => {
                const el = macCardActions.querySelector(`[data-mac-build="${key}"]`);
                if (el) {
                    el.className = classByIndex[idx] || 'btn-platform-subtle';
                    macCardActions.appendChild(el);
                }
            });
        }
    };

    const detectPlatform = () => {
        const ua = navigator.userAgent || navigator.platform || '';
        const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';

        if (/FreeBSD/i.test(ua) || /FreeBSD/i.test(platform)) {
            return 'bsd';
        }
        if (/Mac|iPhone|iPad|iPod/i.test(ua) || /Mac/i.test(platform)) {
            return 'mac';
        }
        if (/Linux|X11/i.test(ua) || /Linux/i.test(platform)) {
            return 'lin';
        }
        return 'win';
    };

    const panelTitle = document.getElementById('panel-title');
    const panelSub = document.getElementById('panel-sub');
    const panelBadge = document.getElementById('panel-badge');
    const panelArch = document.getElementById('panel-arch');
    const panelButtonsArea = document.getElementById('panel-buttons-area');
    const panelNotesArea = document.getElementById('panel-notes-area');
    const segmentButtons = document.querySelectorAll('.segment-btn');
    let currentOsKey = 'win';

    const updateHeroDownloadPanel = (osKey) => {
        currentOsKey = osKey;
        const data = osData[osKey] || osData.win;

        if (panelTitle) panelTitle.textContent = data.title;
        if (panelSub) panelSub.innerHTML = data.sub;
        if (panelBadge) panelBadge.textContent = data.badge;
        if (panelArch) panelArch.textContent = data.arch;

        // Render all buttons for this OS prominently with local icons
        if (panelButtonsArea) {
            let btnsHtml = '';
            data.buttons.forEach(btn => {
                if (btn.comingSoon || btn.disabled) {
                    btnsHtml += `
                        <div class="btn-panel-option btn-panel-disabled" aria-disabled="true">
                            <div class="btn-icon-wrap">${btn.icon}</div>
                            <div class="btn-text-wrap">
                                <span class="btn-main-title">${btn.title}</span>
                                <span class="btn-sub-label">${btn.desc}</span>
                            </div>
                        </div>
                    `;
                } else {
                    const btnClass = btn.isPrimary ? 'btn-panel-primary' : 'btn-panel-option';
                    btnsHtml += `
                        <a href="${btn.url}" class="${btnClass}">
                            <div class="btn-icon-wrap">${btn.icon}</div>
                            <div class="btn-text-wrap">
                                <span class="btn-main-title">${btn.title}</span>
                                <span class="btn-sub-label">${btn.desc}</span>
                            </div>
                        </a>
                    `;
                }
            });
            panelButtonsArea.innerHTML = btnsHtml;
        }

        if (panelNotesArea) {
            panelNotesArea.innerHTML = data.notesHtml || '';
        }

        segmentButtons.forEach(btn => {
            const isActive = btn.getAttribute('data-os') === osKey;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
    };

    segmentButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const osKey = btn.getAttribute('data-os');
            updateHeroDownloadPanel(osKey);
        });
    });

    // Auto-detect and set initial platform (plus smart macOS arch/OS recommendation)
    const userOS = detectPlatform();
    applyMacProfile(detectMacProfileSync(userOS === 'mac'));
    const hasPrerenderedWin = Boolean(
        panelButtonsArea &&
        panelButtonsArea.getAttribute('data-prerendered-os') === 'win' &&
        panelButtonsArea.children.length > 0
    );
    if (userOS !== 'win' || !hasPrerenderedWin) {
        updateHeroDownloadPanel(userOS);
    }
    resolveMacProfileAsync(userOS === 'mac', (asyncProfile) => {
        applyMacProfile(asyncProfile);
        if (currentOsKey === 'mac') {
            updateHeroDownloadPanel('mac');
        }
    });

    /* ==========================================================================
       2. Showcase Window Viewport Switcher (All 7 Ribbon Tabs + Overview)
       ========================================================================== */
    const showcaseData = {
        overview: {
            title: 'Open Publisher V5 (Desktop_Window.opub)',
            dpi: 'Hardware Accelerated',
            unit: 'Full Workspace',
            img: 'images/hero_window_mockup.webp',
            tagIcon: '🖥️',
            tagTitle: 'Open Publisher V5 Desktop Workspace',
            tagDesc: 'Familiar, distraction-free publishing environment with responsive vector canvas, ribbon toolbars, and multi-monitor support.'
        },
        home: {
            title: 'Open Publisher V5 (Home_Ribbon.opub)',
            dpi: 'Vector Text Engine',
            unit: 'Contextual Formatting',
            img: 'images/tab_home_editing_ribbon.png',
            tagIcon: '✏️',
            tagTitle: 'Core Editing & Unified Clipboard',
            tagDesc: 'Full typography controls, font discovery from system registry, marquee multiselect, and 100% clipboard parity.'
        },
        insert: {
            title: 'Open Publisher V5 (Insert_Elements.opub)',
            dpi: 'Vector Shapes',
            unit: 'Smart Connectors',
            img: 'images/tab_insert_elements.png',
            tagIcon: '🧩',
            tagTitle: 'Rich Element Insertion',
            tagDesc: 'Vector shapes, callouts, text frames, tables, QR codes, and dynamic smart connectors.'
        },
        wordart: {
            title: 'Open Publisher V5 (WordArt_Gallery.opub)',
            dpi: '200 Typography Presets',
            unit: 'SVG Bezier Deformation',
            img: 'images/tab_wordart_gallery.webp',
            tagIcon: '🎨',
            tagTitle: 'WordArt Headline Gallery',
            tagDesc: 'Instant access to 200 pre-styled headline graphical effects with full arch, wave, slant, and 3D gradient customization.'
        },
        picture: {
            title: 'Open Publisher V5 (Picture_Tools.opub)',
            dpi: 'Lossless Resampling',
            unit: 'Aspect Ratio Lock',
            img: 'images/tab_picture_tools_clipart.png',
            tagIcon: '🖼️',
            tagTitle: 'Contextual Picture Tools',
            tagDesc: 'Non-destructive image cropping, brightness/contrast adjustments, border styling, and drag past edge mirroring.'
        },
        pagedesign: {
            title: 'Open Publisher V5 (Page_Setup.opub)',
            dpi: '300 DPI Zero-Spillage',
            unit: 'Units: Centimeters (cm)',
            img: 'images/tab_page_design_dimensions.png',
            tagIcon: '📐',
            tagTitle: 'Physical Measurement Subsystem & 300 DPI Rulers',
            tagDesc: 'Real-world Centimeters, Millimeters, and Inches with mathematical elimination of multi-sheet slicing and blank trailing pages.'
        },
        templates: {
            title: 'Open Publisher V5 (New_Document_Wizard.opub)',
            dpi: 'Ready-to-Print Layouts',
            unit: 'Multi-Page Grid',
            img: 'images/tab_templates_wizard.png',
            tagIcon: '📄',
            tagTitle: 'Document Wizard & Multi-Page Layouts',
            tagDesc: 'Rapidly launch newsletters, trifold brochures, flyers, business cards, greeting cards, and multi-page booklets.'
        },
        dashboard: {
            title: 'Open Publisher V5 (The_Dashboard.opub)',
            dpi: '250 Premium Templates',
            unit: '95% Draggable Window',
            img: 'images/tab_the_dashboard.webp',
            tagIcon: '🚀',
            tagTitle: 'The Startup Dashboard & Template Library',
            tagDesc: 'Instant startup access to 250 premium templates across 9 categories, 12 featured flagship layouts, page size badges (A4, Letter, Square), draggable spatial context, and Skip / Open Editor blank canvas creation.'
        },
        safety: {
            title: 'Open Publisher V5 (AppData_Safety.opub)',
            dpi: '4-Step Atomic Pipeline',
            unit: '50 Shadow Snapshots',
            img: 'images/tab_file_safety_backups.png',
            tagIcon: '🛡️',
            tagTitle: '4-Step Atomic Saves & AppData Recovery Manager',
            tagDesc: 'Writes to temporary storage, verifies byte integrity, atomically replaces destination, and silently archives historical snapshots.'
        },
        gecko: {
            title: 'Open Publisher V5 (Gecko_Edition_Alt.opub)',
            dpi: 'Mozilla Gecko ESR',
            unit: '79 MB · Speed Alternative',
            img: 'https://github.com/user-attachments/assets/60ebf7bd-170b-4910-96c1-20baacb6f4a0',
            tagIcon: '⚡',
            tagTitle: 'Gecko Desktop Engine (Speed Alternative)',
            tagDesc: 'Optional side alternative alongside the main NW.js app for faster zoom speeds (79 MB vs 161 MB). Cleared by Microsoft, though cascading third-party antivirus flags remain.'
        },
        xp: {
            title: 'Open Publisher V5 (Windows_XP_Gecko.opub)',
            dpi: 'Chromeless Gecko 78',
            unit: 'Windows XP SP3',
            img: 'images/windows_xp_interface.png',
            tagIcon: '🪟',
            tagTitle: 'Windows XP Dedicated Client Port',
            tagDesc: 'Chromeless Gecko engine based on MyPal 68 / Firefox 78 ESR. Features zero-height XUL collapsing, embedded modern SVG window controls, desktop web app bridge, and standalone x86 portable distribution.'
        }
    };

    const showcaseTabs = document.querySelectorAll('.showcase-tab');
    const showcaseImg = document.getElementById('showcaseImg');
    const showcaseTitle = document.getElementById('showcaseWindowTitle');
    const showcaseDpi = document.getElementById('showcaseDpiBadge');
    const showcaseUnit = document.getElementById('showcaseUnitBadge');
    const showcaseTag = document.getElementById('showcaseTag');
    const showcaseTagTitle = document.getElementById('showcaseTagTitle');
    const showcaseTagDesc = document.getElementById('showcaseTagDesc');

    showcaseTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const viewKey = tab.getAttribute('data-view');
            const data = showcaseData[viewKey];
            if (!data) return;

            showcaseTabs.forEach(t => t.classList.toggle('active', t === tab));

            if (showcaseImg) {
                showcaseImg.style.opacity = '0.3';
                setTimeout(() => {
                    showcaseImg.src = data.img;
                    showcaseImg.style.opacity = '1';
                }, 150);
            }

            if (showcaseTitle) showcaseTitle.textContent = data.title;
            if (showcaseDpi) showcaseDpi.textContent = data.dpi;
            if (showcaseUnit) showcaseUnit.textContent = data.unit;
            if (showcaseTagTitle) showcaseTagTitle.textContent = data.tagTitle;
            if (showcaseTagDesc) showcaseTagDesc.textContent = data.tagDesc;
            if (showcaseTag) {
                const iconEl = showcaseTag.querySelector('.tag-icon');
                if (iconEl) iconEl.textContent = data.tagIcon;
            }
        });
    });

    /* ==========================================================================
       3. Real-Time 72 Client Features Catalog, Stream Autoscroll & Category Tabs
       ========================================================================== */
    const featureSearchInput = document.getElementById('featureSearchInput');
    const searchCounter = document.getElementById('searchCounter');
    const catPills = document.querySelectorAll('.cat-pill');
    const featureCards = document.querySelectorAll('.feature-item-card');
    const track = document.getElementById('featuresCatalogTrack');
    const streamPrevBtn = document.getElementById('streamPrevBtn');
    const streamNextBtn = document.getElementById('streamNextBtn');
    const streamPlayPauseBtn = document.getElementById('streamPlayPauseBtn');
    const streamPlayText = document.getElementById('streamPlayText');
    const streamPlayIcon = document.getElementById('streamPlayIcon');
    const carouselModeLabel = document.getElementById('carouselModeLabel');
    const viewModeStream = document.getElementById('viewModeStream');
    const viewModeGrid = document.getElementById('viewModeGrid');

    let currentCategory = 'all';
    let currentQuery = '';
    let isPaused = false;
    let isHovered = false;
    let isTouching = false;
    let isGridMode = false;
    let subpixelAccumulator = 0;
    const scrollSpeed = 0.6; // Subpixel speed per frame for gentle, readable movement

    const pauseSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    const playSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

    // Autoscroll Animation Loop
    const stepAutoscroll = () => {
        if (!isPaused && !isHovered && !isTouching && !isGridMode && track) {
            subpixelAccumulator += scrollSpeed;
            if (subpixelAccumulator >= 1) {
                const px = Math.floor(subpixelAccumulator);
                subpixelAccumulator -= px;
                track.scrollLeft += px;

                // When reaching the right edge, smoothly wrap back to start
                const maxScroll = track.scrollWidth - track.clientWidth;
                if (track.scrollLeft >= maxScroll - 2) {
                    track.scrollLeft = 0;
                }
            }
        }
        requestAnimationFrame(stepAutoscroll);
    };
    requestAnimationFrame(stepAutoscroll);

    // Hover & Touch listeners to pause autoscroll during inspection
    if (track) {
        track.addEventListener('mouseenter', () => { isHovered = true; });
        track.addEventListener('mouseleave', () => { isHovered = false; });
        track.addEventListener('touchstart', () => { isTouching = true; }, { passive: true });
        track.addEventListener('touchend', () => { isTouching = false; }, { passive: true });
    }

    // Play/Pause button
    if (streamPlayPauseBtn) {
        streamPlayPauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            if (isPaused) {
                if (streamPlayText) streamPlayText.textContent = 'Auto';
                if (streamPlayIcon) streamPlayIcon.innerHTML = playSvg;
                streamPlayPauseBtn.classList.add('paused');
                if (carouselModeLabel) carouselModeLabel.textContent = 'Stream Paused';
            } else {
                if (streamPlayText) streamPlayText.textContent = 'Pause';
                if (streamPlayIcon) streamPlayIcon.innerHTML = pauseSvg;
                streamPlayPauseBtn.classList.remove('paused');
                if (carouselModeLabel) carouselModeLabel.textContent = 'Auto-Scrolling Stream';
            }
        });
    }

    // Manual navigation buttons (Previous / Next)
    if (streamPrevBtn) {
        streamPrevBtn.addEventListener('click', () => {
            if (track) track.scrollBy({ left: -366, behavior: 'smooth' });
        });
    }
    if (streamNextBtn) {
        streamNextBtn.addEventListener('click', () => {
            if (track) track.scrollBy({ left: 366, behavior: 'smooth' });
        });
    }

    // Stream vs Grid view mode toggles
    if (viewModeStream && viewModeGrid) {
        viewModeStream.addEventListener('click', () => {
            isGridMode = false;
            if (track) track.classList.remove('mode-grid');
            viewModeStream.classList.add('active');
            viewModeGrid.classList.remove('active');
            if (carouselModeLabel) carouselModeLabel.textContent = isPaused ? 'Stream Paused' : 'Auto-Scrolling Stream';
        });

        viewModeGrid.addEventListener('click', () => {
            isGridMode = true;
            if (track) track.classList.add('mode-grid');
            viewModeGrid.classList.add('active');
            viewModeStream.classList.remove('active');
            if (carouselModeLabel) carouselModeLabel.textContent = 'Full Grid View (72 Features)';
        });
    }

    // Filter Features (Category + Query)
    const filterFeatures = () => {
        let visibleCount = 0;
        const total = featureCards.length;

        featureCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
            const title = (card.querySelector('.feature-item-title')?.textContent || '').toLowerCase();

            const matchesCategory = (currentCategory === 'all' || cardCat === currentCategory);
            const matchesQuery = (currentQuery === '' || keywords.includes(currentQuery) || title.includes(currentQuery));

            if (matchesCategory && matchesQuery) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (searchCounter) {
            searchCounter.textContent = `${visibleCount} of ${total} Client Features`;
        }

        // Reset scroll position on filter so results start from beginning
        if (track) {
            track.scrollLeft = 0;
            subpixelAccumulator = 0;
        }
    };

    if (featureSearchInput) {
        featureSearchInput.addEventListener('input', (e) => {
            currentQuery = e.target.value.trim().toLowerCase();
            filterFeatures();
        });
    }

    catPills.forEach(pill => {
        pill.addEventListener('click', () => {
            catPills.forEach(p => p.classList.toggle('active', p === pill));
            currentCategory = pill.getAttribute('data-cat') || 'all';
            filterFeatures();
        });
    });

    /* ==========================================================================
       4. Keyboard Shortcuts Live Search
       ========================================================================== */
    const shortcutSearchInput = document.getElementById('shortcutSearchInput');
    const shortcutRows = document.querySelectorAll('#shortcutTable tbody tr');

    if (shortcutSearchInput) {
        shortcutSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            shortcutRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }

    /* ==========================================================================
       5. Back to Top Button
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
