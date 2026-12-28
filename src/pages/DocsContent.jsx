import React, { useState, useEffect } from 'react';
import { X, Eye, Terminal, Keyboard, ChevronLeft, ChevronRight } from 'lucide-react';
import { Slideshow } from '../components/Slideshow';
import { CodeBlock } from '../components/CodeBlock';
import { Callout } from '../components/Callout';
import {
  REPO_URL,
  UPSTREAM_URL,
  REF_SITE_URL,
  DYNAMIC_ISLAND_SLIDES,
  CHEATSHEET_SLIDES,
  TIMETABLE_SLIDES,
  CLOCK_VARIETIES,
  LAUNCHER_SLIDES,
  LEFT_SIDEBAR_SLIDES,
  RIGHT_SIDEBAR_SLIDES,
  TOP_10_FEATURES,
  DESKTOP_WIDGETS,
  OVERLAY_WIDGETS,
} from '../data/siteData';

export function DocsContent({ page }) {
  switch (page) {
    case 'introduction':
      return <IntroductionPage />;
    case 'showcase':
      return <ShowcasePage />;
    case 'install':
      return <InstallPage />;
    case 'update':
      return <UpdatePage />;
    case 'uninstall':
      return <UninstallPage />;
    case 'usage':
      return <UsagePage />;
    case 'configuration':
      return <ConfigurationPage />;
    case 'troubleshooting':
      return (
        <>
          <h1>Troubleshooting &amp; FAQ</h1>
          <p className="docs-lead">Common questions and fixes for logical-impulse.</p>
          <div className="placeholder-card">
            <h3 style={{ marginTop: 0 }}>Section coming soon</h3>
            <p style={{ marginBottom: 0 }}>
              This section is intentionally left as a placeholder for now. If you hit an issue, run{' '}
              <code>./diagnose</code> inside the repository root and check{' '}
              <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
                GitHub Issues
              </a>
              .
            </p>
          </div>
        </>
      );
    case 'meta':
      return (
        <>
          <h1>Meta Q&amp;A</h1>
          <p className="docs-lead">Questions about the project, design philosophy, and maintenance.</p>
          <div className="placeholder-card">
            <h3 style={{ marginTop: 0 }}>Section coming soon</h3>
            <p style={{ marginBottom: 0 }}>
              This section is intentionally left as a placeholder for now.
            </p>
          </div>
        </>
      );
    case 'credits':
      return <CreditsPage />;
    default:
      return <IntroductionPage />;
  }
}

function IntroductionPage() {
  return (
    <>
      <h1>Introduction</h1>
      <p className="docs-lead">
        <strong>logical-impulse</strong> is a usability-first, Material 3 Expressive desktop
        environment built around <strong>Hyprland (Lua)</strong> and <strong>Quickshell (ii)</strong>.
      </p>

      <Callout type="info" title="Upstream Inspiration">
        This configuration is forked and heavily customized from{' '}
        <a href={UPSTREAM_URL} target="_blank" rel="noreferrer">
          end-4/dots-hyprland
        </a>{' '}
        (documented at{' '}
        <a href={REF_SITE_URL} target="_blank" rel="noreferrer">
          ii.clsty.link
        </a>
        ). All core ideals — smooth animations, dynamic wallpaper-based theming, keyboard-first
        workflows, and approachable GUI settings — carry over with custom additions.
      </Callout>

      <h2>What makes logical-impulse different?</h2>
      <ul>
        <li>
          <strong>Dynamic Island (5 Tabs):</strong> An expandable pill-style top bar hub combining
          Dashboard, Media (with circular visualizer &amp; Bongo Cat), Performance gauges, Tasks, and
          an <strong>AI Usage</strong> tracker for Claude Code, Codex, and Antigravity.
        </li>
        <li>
          <strong>Native Wallpaper Transitions:</strong> Smooth <code>none</code>, <code>fade</code>,{' '}
          <code>wipe</code>, <code>zoom</code>, and <code>circle</code> reveal animations directly
          inside Quickshell.
        </li>
        <li>
          <strong>Cheatsheet Suite (<code>Super + /</code>):</strong> Live{' '}
          <code>hyprctl binds -j</code> keybinds viewer, searchable Commands manager with JSON bulk
          import, and a full weekly Timetable.
        </li>
        <li>
          <strong>Learning Paths Workspace:</strong> Import static, SPA, or dynamic <code>.zip</code>{' '}
          learning apps with streaks, heatmaps, progress tracking, and per-path local servers.
        </li>
        <li>
          <strong>Google Calendar &amp; Tasks Sync:</strong> Automatic 5-minute background sync
          via <code>gsync.py</code> with safe credential handling and desktop error notifications.
        </li>
        <li>
          <strong>Clean User Overrides:</strong> Hyprland customizations live under{' '}
          <code>~/.config/hypr/custom/*.lua</code>, keeping updates conflict-free.
        </li>
      </ul>

      <h2>Core Stack</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Technology</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compositor</td>
              <td><strong>Hyprland (Lua)</strong></td>
              <td>Dynamic tiling Wayland compositor &amp; animations</td>
            </tr>
            <tr>
              <td>Desktop Shell</td>
              <td><strong>Quickshell (ii)</strong></td>
              <td>QtQuick-based bar, Dynamic Island, widgets, sidebars &amp; cheatsheet</td>
            </tr>
            <tr>
              <td>Dynamic Theming</td>
              <td><strong>Matugen</strong></td>
              <td>Material You palette generation across shell, Kitty, Qt &amp; GTK</td>
            </tr>
            <tr>
              <td>Terminal</td>
              <td><strong>Kitty</strong></td>
              <td>GPU-accelerated terminal tuned with Ctrl+Backspace word deletion</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Credits</h2>
      <CreditsList />
    </>
  );
}

function CreditsList() {
  return (
    <ul>
      <li>
        <strong>Upstream base:</strong>{' '}
        <a href={UPSTREAM_URL} target="_blank" rel="noreferrer">
          end-4/dots-hyprland
        </a>
      </li>
      <li>
        <strong>Inspiration &amp; features adapted from:</strong>
        <ul>
          <li>
            <a href="https://github.com/duxlabs-dev/dux-shell" target="_blank" rel="noreferrer">
              duxlabs-dev/dux-shell
            </a>
          </li>
          <li>
            <a href="https://github.com/XephyLon/immaterial-impulse" target="_blank" rel="noreferrer">
              XephyLon/immaterial-impulse
            </a>
          </li>
          <li>
            <a href="https://github.com/pctrade/end4-pC" target="_blank" rel="noreferrer">
              pctrade/end4-pC
            </a>
          </li>
        </ul>
      </li>
      <li>
        <strong>Compositor:</strong>{' '}
        <a href="https://hyprland.org/" target="_blank" rel="noreferrer">
          Hyprland
        </a>
      </li>
      <li>
        <strong>Shell framework:</strong>{' '}
        <a href="https://quickshell.outfoxxed.me/" target="_blank" rel="noreferrer">
          Quickshell
        </a>
      </li>
      <li>
        <strong>Theming:</strong>{' '}
        <a href="https://github.com/InioX/matugen" target="_blank" rel="noreferrer">
          Matugen
        </a>
      </li>
      <li>
        <strong>Showcase video music:</strong> Japanese (Royalty Free Music) - &ldquo;WINDING TIDES&rdquo; by Kuukiko
      </li>
    </ul>
  );
}

function CreditsPage() {
  return (
    <>
      <h1>Credits</h1>
      <p className="docs-lead">
        <strong>logical-impulse</strong> is built on top of open-source projects and community
        creations. Huge thanks to everyone below:
      </p>
      <CreditsList />
    </>
  );
}

function ShowcasePage() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [modalImgIdx, setModalImgIdx] = useState(0);

  useEffect(() => {
    if (!selectedFeature) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedFeature(null);
      if (e.key === 'ArrowRight' && selectedFeature.images?.length > 1) {
        setModalImgIdx((i) => (i + 1) % selectedFeature.images.length);
      }
      if (e.key === 'ArrowLeft' && selectedFeature.images?.length > 1) {
        setModalImgIdx((i) => (i - 1 + selectedFeature.images.length) % selectedFeature.images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedFeature]);

  const openFeature = (feature) => {
    setModalImgIdx(0);
    setSelectedFeature(feature);
  };

  return (
    <>
      <h1>Showcase</h1>
      <p className="docs-lead">
        A visual tour of <strong>logical-impulse</strong> — every screenshot was captured cleanly on
        workspace 8. Slideshows cycle automatically with smooth sliding transitions (hover to pause,
        click any image for fullscreen).
      </p>

      {/* Dynamic Island Slideshow */}
      <h2 id="dynamic-island">Dynamic Island</h2>
      <p>
        Click the top bar island to smoothly expand into five interactive tabs:{' '}
        <strong>Dashboard</strong>, <strong>Media</strong>, <strong>Performance</strong>,{' '}
        <strong>Tasks</strong>, and <strong>AI Usage</strong>.
      </p>
      <Slideshow
        title="Dynamic Island — All 5 Tabs"
        subtitle="Auto-cycling smoothly through every tab"
        slides={DYNAMIC_ISLAND_SLIDES}
        intervalMs={4600}
      />

      {/* Cheatsheet Slideshow */}
      <h2 id="cheatsheet">Cheatsheet</h2>
      <p>
        Press <kbd>Super</kbd> + <kbd>/</kbd> to open the live Cheatsheet with three built-in tabs:
        live Hyprland keybinds, customizable commands with JSON bulk import, and your weekly
        timetable.
      </p>
      <Slideshow
        title="Cheatsheet — Keybinds, Commands & Timetable"
        subtitle="Auto-cycling through each cheatsheet tab"
        slides={CHEATSHEET_SLIDES}
        intervalMs={4800}
      />

      {/* Timetable Slideshow */}
      <h2 id="timetable">Timetable &amp; Scheduling</h2>
      <p>
        Your weekly schedule stays in sync with Google Calendar every 5 minutes and merges timed or
        all-day tasks directly from the Dynamic Island Tasks tab.
      </p>
      <Slideshow
        title="Timetable & Calendar Views"
        subtitle="Seamless sync between Weekly Timetable, Tasks, and Dashboard Calendar"
        slides={TIMETABLE_SLIDES}
        intervalMs={5000}
      />

      {/* Application Menu Options */}
      <h2 id="app-launcher">Application Menu &amp; Launcher Options</h2>
      <p>
        Press <kbd>Super</kbd> and type <code>&gt;</code> to browse apps in three selectable styles —{' '}
        <strong>Categorized Grid</strong>, <strong>Icon Grid</strong>, or <strong>List View</strong>{' '}
        (<code>search.appMenuStyle</code>) — plus quick actions (<code>/</code>), emojis (
        <code>:</code>), and the live workspace overview.
      </p>
      <Slideshow
        title="Application Menu Styles & Modes"
        subtitle="Categorized Grid, Icon Grid, List View, Quick Actions, Emoji Picker & Workspace Overview"
        slides={LAUNCHER_SLIDES}
        intervalMs={4800}
      />

      {/* Widgets */}
      <h2 id="widgets">Widgets</h2>
      <p>
        <code>logical-impulse</code> ships with modular desktop (background) widgets and on-demand
        overlay widgets that work seamlessly across both <strong>Classic</strong> and{' '}
        <strong>Pill</strong> bar styles.
      </p>

      <h3 id="clock-varieties">Clock Varieties</h3>
      <p>
        Every clock style supported by <code>ClockWidget.qml</code> — switch between{' '}
        <strong>Cookie (analog)</strong>, <strong>Digital Classic (Horizontal)</strong>,{' '}
        <strong>Digital Classic (Vertical)</strong>, and <strong>Digital Stacked</strong> right in
        Settings → Widgets.
      </p>
      <Slideshow
        title="Desktop Clock — Every Variety"
        subtitle="Cookie Analog, Digital Classic (Horizontal & Vertical), and Digital Stacked"
        slides={CLOCK_VARIETIES}
        intervalMs={4400}
      />

      <div className="media-grid-2">
        {CLOCK_VARIETIES.map((clock) => (
          <div key={clock.label} className="media-card">
            <img src={clock.src} alt={clock.label} loading="lazy" />
            <div className="media-card-body">
              <h4>{clock.label}</h4>
              <p>{clock.description}</p>
            </div>
          </div>
        ))}
      </div>

      <h3>Desktop (Background) Widgets</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Widget</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {DESKTOP_WIDGETS.map((w) => (
              <tr key={w.name}>
                <td>
                  <strong>{w.name}</strong>
                </td>
                <td>{w.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Overlay Widgets (<code>Super + G</code>)</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Widget</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {OVERLAY_WIDGETS.map((w) => (
              <tr key={w.name}>
                <td>
                  <strong>{w.name}</strong>
                </td>
                <td>{w.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Left & Right Sidebars */}
      <h2 id="sidebars">Left &amp; Right Sidebars</h2>
      <p>
        Slide in the <strong>Left Sidebar</strong> (<kbd>Super</kbd> + <kbd>A</kbd>) for{' '}
        <strong>Intelligence</strong>, <strong>Notes</strong>, and <strong>Translate</strong>, or
        the <strong>Right Sidebar</strong> (<kbd>Super</kbd> + <kbd>N</kbd>) for quick toggles,
        notifications, <strong>Stopwatch</strong>, <strong>Calendar</strong>, <strong>To Do</strong>,
        and <strong>Pomodoro</strong>.
      </p>

      <Slideshow
        title="Left Sidebar — All 3 Tabs"
        subtitle="Intelligence (AI Chat), Notes (Markdown scratchpad) & Translate"
        slides={LEFT_SIDEBAR_SLIDES}
        intervalMs={4600}
      />

      <Slideshow
        title="Right Sidebar — All 4 Tools"
        subtitle="Stopwatch, Calendar, To Do & Pomodoro"
        slides={RIGHT_SIDEBAR_SLIDES}
        intervalMs={4600}
      />

      {/* Extra Highlights Gallery */}
      <h2 id="more-previews">Wallpaper, Learning Paths, Layouts &amp; Session Menu</h2>
      <div className="media-grid-2">
        <div className="media-card">
          <img src="./assets/wallpaper-selector.png" alt="Wallpaper Selector" loading="lazy" />
          <div className="media-card-body">
            <h4>Wallpaper Selector (Ctrl + Super + T)</h4>
            <p>Live wallpaper picker with native Quickshell reveal transitions &amp; Matugen theming.</p>
          </div>
        </div>
        <div className="media-card">
          <img src="./assets/learning-paths.png" alt="Learning Paths" loading="lazy" />
          <div className="media-card-body">
            <h4>Learning Paths Workspace</h4>
            <p>Import static, SPA, or dynamic .zip learning apps with streaks &amp; heatmaps.</p>
          </div>
        </div>
        <div className="media-card">
          <img src="./assets/layout-picker.png" alt="Layout Picker" loading="lazy" />
          <div className="media-card-body">
            <h4>Layout Picker</h4>
            <p>Quickly switch window layouts and desktop presets on the fly.</p>
          </div>
        </div>
        <div className="media-card">
          <img src="./assets/session-menu.png" alt="Session Menu" loading="lazy" />
          <div className="media-card-body">
            <h4>Frosted Session Menu (Ctrl + Alt + Delete)</h4>
            <p>Blurred lock, suspend, logout, hibernate, reboot, and power actions.</p>
          </div>
        </div>
      </div>

      {/* Top 10 Wow Features */}
      <h2 id="top-10">Top 10 Standout Features</h2>
      <p>
        Click any feature card below to preview its live screenshot(s), details, keybind, and IPC
        command:
      </p>
      <div className="top10-grid">
        {TOP_10_FEATURES.map((item) => (
          <button
            key={item.rank}
            type="button"
            className="top10-card top10-interactive"
            onClick={() => openFeature(item)}
          >
            <div className="top10-rank">{item.rank}</div>
            <div className="top10-body">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <span className="top10-cta">
                <Eye size={13} /> Click to preview
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedFeature && (
        <div className="lightbox-overlay" onClick={() => setSelectedFeature(null)}>
          <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="feature-modal-close"
              onClick={() => setSelectedFeature(null)}
              aria-label="Close feature preview"
            >
              <X size={18} />
            </button>

            <div className="feature-modal-header">
              <div className="top10-rank">{selectedFeature.rank}</div>
              <div>
                <h3>{selectedFeature.title}</h3>
                <p>{selectedFeature.details || selectedFeature.description}</p>
              </div>
            </div>

            {selectedFeature.images?.length > 0 && (
              <div className="feature-modal-media">
                <img
                  src={selectedFeature.images[modalImgIdx].src}
                  alt={selectedFeature.images[modalImgIdx].label}
                />
                {selectedFeature.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="slide-arrow left"
                      style={{ opacity: 1 }}
                      onClick={() =>
                        setModalImgIdx(
                          (i) => (i - 1 + selectedFeature.images.length) % selectedFeature.images.length
                        )
                      }
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      className="slide-arrow right"
                      style={{ opacity: 1 }}
                      onClick={() =>
                        setModalImgIdx((i) => (i + 1) % selectedFeature.images.length)
                      }
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>
                    <div className="feature-modal-thumbs">
                      {selectedFeature.images.map((img, i) => (
                        <button
                          key={img.label}
                          type="button"
                          className={`slideshow-tab ${i === modalImgIdx ? 'active' : ''}`}
                          onClick={() => setModalImgIdx(i)}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="feature-modal-meta">
              {selectedFeature.keybind && (
                <div className="meta-pill">
                  <Keyboard size={14} />
                  <span>{selectedFeature.keybind}</span>
                </div>
              )}
              {selectedFeature.ipc && (
                <div className="meta-pill mono">
                  <Terminal size={14} />
                  <code>{selectedFeature.ipc}</code>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InstallPage() {
  return (
    <>
      <h1>Install</h1>
      <p className="docs-lead">
        Installation is handled by the idempotent <code>./setup</code> script in the{' '}
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          Nitesh4546/logical-impulse
        </a>{' '}
        repository.
      </p>

      <Callout type="warning" title="Do not run as root">
        <code>./setup</code> enforces <code>prevent_sudo_or_root</code>. Run it as your regular user
        — it will prompt for <code>sudo</code> automatically only where needed.
      </Callout>

      <h2>Quick Install</h2>
      <CodeBlock
        title="Clone and install"
        code={`git clone https://github.com/Nitesh4546/logical-impulse.git
cd logical-impulse
./setup install`}
      />

      <h2>What <code>./setup install</code> Runs</h2>
      <ol>
        <li>
          <strong>Step 0 — Greeting (<code>sdata/subcmd-install/0.greeting.sh</code>):</strong>{' '}
          Detects your distribution (Arch, Fedora, Gentoo, or Nix) and prints install details.
        </li>
        <li>
          <strong>Step 1 — Dependencies (<code>1.deps-router.sh</code>):</strong> Installs required
          system packages via your distro handler under <code>sdata/dist-*/</code>.
        </li>
        <li>
          <strong>Step 2 — System Setups (<code>2.setups.sh</code>):</strong> Configures user
          groups, services, and permissions.
        </li>
        <li>
          <strong>Step 3 — Dotfiles (<code>3.files.sh</code>):</strong> Copies configs from{' '}
          <code>dots/.config/</code> (Hyprland, Quickshell, Kitty, Matugen, Fish, etc.) and{' '}
          <code>dots/.local/bin/wifi-hotspot</code> into your home directory.
        </li>
        <li>
          <strong>Step 4 — Hyprland Plugins (<code>4.plugins.sh</code>):</strong> Installs
          optional Hyprland plugins.
        </li>
      </ol>

      <h2>Individual Install Subcommands</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>./setup install</code>
              </td>
              <td>Full (re)install: dependencies, system setups, config files, and plugins</td>
            </tr>
            <tr>
              <td>
                <code>./setup install-deps</code>
              </td>
              <td>Run step 1 only — install system dependencies</td>
            </tr>
            <tr>
              <td>
                <code>./setup install-setups</code>
              </td>
              <td>Run step 2 only — configure permissions and services</td>
            </tr>
            <tr>
              <td>
                <code>./setup install-files</code>
              </td>
              <td>Run step 3 only — copy dotfiles into <code>~/.config</code> and <code>~/.local</code></td>
            </tr>
            <tr>
              <td>
                <code>./setup install-plugins</code>
              </td>
              <td>Run step 4 only — install Hyprland plugins</td>
            </tr>
            <tr>
              <td>
                <code>./setup resetfirstrun</code>
              </td>
              <td>Reset the first-run welcome state</td>
            </tr>
            <tr>
              <td>
                <code>./setup checkdeps</code>
              </td>
              <td><em>(Dev)</em> Verify package availability in Arch/AUR repos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Supported Distributions</h2>
      <p>
        Dependency scripts are included under <code>sdata/</code> for <strong>Arch Linux</strong>{' '}
        (primary), <strong>Fedora</strong>, <strong>Gentoo</strong>, and <strong>Nix</strong>.
      </p>

      <Callout type="info" title="Config & Virtual Environment Paths">
        Configuration is stored at <code>~/.config/logical-impulse/config.json</code>. The Python
        virtual environment is referenced via <code>$LOGICAL_IMPULSE_VIRTUAL_ENV</code> (defaulting
        to <code>~/.local/state/quickshell/.venv</code>).
      </Callout>
    </>
  );
}

function UpdatePage() {
  return (
    <>
      <h1>Update</h1>
      <p className="docs-lead">
        Pull the latest commits from <code>Nitesh4546/logical-impulse</code> and apply changes
        without losing your personal overrides.
      </p>

      <h2>Recommended Update Method</h2>
      <p>
        Because personal Hyprland settings belong in <code>~/.config/hypr/custom/</code>, updating
        is straightforward:
      </p>
      <CodeBlock
        title="Standard update"
        code={`cd logical-impulse
git stash && git pull && ./setup install`}
      />

      <h2>Files-Only Update</h2>
      <p>If dependencies haven&apos;t changed and you only want updated configs:</p>
      <CodeBlock
        title="Update config files only"
        code={`cd logical-impulse
git pull && ./setup install-files`}
      />

      <h2>Experimental Update &amp; Merge Subcommands</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>./setup exp-update</code>
              </td>
              <td>
                Pulls latest commits, checks for PKGBUILD changes, handles file conflicts
                interactively, and respects <code>.updateignore</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>./setup exp-merge</code>
              </td>
              <td>
                <em>(Experimental)</em> Merges upstream changes with local configs using{' '}
                <code>git rebase</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>./diagnose</code>
              </td>
              <td>Collects environment and dependency diagnostics if something misbehaves.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

function UninstallPage() {
  return (
    <>
      <h1>Uninstall</h1>
      <p className="docs-lead">
        Revert files and changes installed by <code>./setup install</code>.
      </p>

      <Callout type="warning" title="Caution">
        As noted in <code>sdata/subcmd-uninstall/0.run.sh</code>, the uninstaller interactively
        asks before removing every target listed in the installed manifest. Always review the list
        before confirming deletion.
      </Callout>

      <h2>Run the Uninstaller</h2>
      <CodeBlock
        title="Uninstall logical-impulse"
        code={`cd logical-impulse
./setup uninstall`}
      />

      <h2>Interactive Prompts</h2>
      <p>During uninstallation, you will be presented with these choices for the file list and empty directories:</p>
      <ul>
        <li>
          <code>v</code> — View the full list of files scheduled for deletion
        </li>
        <li>
          <code>e</code> — Edit the list in your editor (<code>$EDITOR</code>, nano, vim, nvim, vi)
        </li>
        <li>
          <code>y</code> — Perform deletion of the listed targets
        </li>
        <li>
          <code>q</code> — Quit without deleting
        </li>
      </ul>
    </>
  );
}

function UsagePage() {
  return (
    <>
      <h1>Usage &amp; Keybinds</h1>
      <p className="docs-lead">
        Essential shortcuts and workflows for navigating <strong>logical-impulse</strong>. Press{' '}
        <kbd>Super</kbd> + <kbd>/</kbd> at any time to open the live on-screen Cheatsheet.
      </p>

      <h2>Shell &amp; Overlays</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Keybind</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><kbd>Super</kbd></td><td>Toggle app launcher / search</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Tab</kbd></td><td>Toggle workspace overview</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>,</kbd></td><td>Toggle full workspace overview</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>A</kbd> / <kbd>Super</kbd> + <kbd>N</kbd></td><td>Toggle left sidebar (AI, Translator, Notes) / right sidebar (Quick toggles, Hotspot, Notifications)</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>/</kbd></td><td>Toggle Cheatsheet (Keybinds / Commands / Timetable)</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>J</kbd></td><td>Toggle bar</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>G</kbd></td><td>Toggle floating widget overlay</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>M</kbd></td><td>Toggle media controls</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>K</kbd></td><td>Toggle on-screen keyboard</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>I</kbd></td><td>Open graphical Settings panel</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Delete</kbd></td><td>Toggle frosted session menu</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Super</kbd> + <kbd>T</kbd></td><td>Open wallpaper selector (with native transitions)</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd></td><td>Random wallpaper</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd></td><td>Toggle light / dark mode</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Super</kbd> + <kbd>R</kbd></td><td>Restart Quickshell widgets</td></tr>
            <tr><td><kbd>Ctrl</kbd> + <kbd>Super</kbd> + <kbd>P</kbd></td><td>Cycle panel family</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Windows, Workspaces &amp; Apps</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Keybind</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><kbd>Super</kbd> + <kbd>Return</kbd> / <kbd>T</kbd></td><td>Open terminal (Kitty)</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>E</kbd> / <kbd>W</kbd> / <kbd>C</kbd></td><td>File manager / Browser / Code editor</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Q</kbd></td><td>Close focused window</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>D</kbd> / <kbd>F</kbd></td><td>Maximize / Fullscreen</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Space</kbd></td><td>Toggle float / tile</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>P</kbd></td><td>Pin window</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>1–0</kbd></td><td>Focus workspace 1–10</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>1–0</kbd></td><td>Move window to workspace 1–10</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>S</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>S</kbd></td><td>Toggle scratchpad / send window to scratchpad</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>L</kbd> / <kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd></td><td>Lock screen / Suspend</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Screen Tools &amp; Utilities</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Keybind</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><kbd>Super</kbd> + <kbd>V</kbd></td><td>Clipboard history (with pinned items)</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>.</kbd></td><td>Emoji picker</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd></td><td>Region screenshot (snip)</td></tr>
            <tr><td><kbd>Print</kbd> / <kbd>Ctrl</kbd> + <kbd>Print</kbd></td><td>Fullscreen screenshot (clipboard / clipboard + file)</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd> / <kbd>Alt</kbd> + <kbd>R</kbd></td><td>Record region / fullscreen with sound</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd> / <kbd>T</kbd> / <kbd>Q</kbd></td><td>OCR to clipboard / Translate screen / Scan QR code</td></tr>
            <tr><td><kbd>Super</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd></td><td>Color picker (<code>#RRGGBB</code> → clipboard)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Additional Features in logical-impulse</h2>
      <ul>
        <li>
          <strong>Dynamic Island IPC:</strong> Control the island directly with{' '}
          <code>qs -c ii ipc call island tab dashboard|media|performance|tasks|ai</code> or{' '}
          <code>toggle</code> / <code>close</code>.
        </li>
        <li>
          <strong>Cheatsheet IPC:</strong> Jump directly to a tab with{' '}
          <code>qs -c ii ipc call cheatsheet openTab 0|1|2</code> (Keybinds, Commands, Timetable).
        </li>
        <li>
          <strong>Learning Paths:</strong> Open via IPC (<code>qs -c ii ipc call learningPaths toggle</code>)
          to import <code>.zip</code> web apps, track streaks, and manage local servers.
        </li>
        <li>
          <strong>Wi-Fi Hotspot:</strong> Toggle a one-click hotspot directly from the Right
          Sidebar, backed by <code>~/.local/bin/wifi-hotspot</code>.
        </li>
      </ul>
    </>
  );
}

function ConfigurationPage() {
  return (
    <>
      <h1>Configuration</h1>
      <p className="docs-lead">
        Configure everything either graphically through Settings (<kbd>Super</kbd> + <kbd>I</kbd>)
        or directly in the config files below.
      </p>

      <h2>Quickshell Configuration</h2>
      <p>
        All shell preferences are stored in <code>~/.config/logical-impulse/config.json</code>. The
        built-in Settings app includes dedicated pages for:
      </p>
      <ul>
        <li><code>QuickConfig</code> — Wallpaper, transitions, light/dark mode, and quick toggles</li>
        <li><code>GeneralConfig</code> — Core behavior, time format, and animations</li>
        <li><code>BarConfig</code> &amp; <code>BarPillsConfig</code> — Classic vs. Pill bar style, Dynamic Island tabs, and thresholds</li>
        <li><code>WidgetsConfig</code> — Clock varieties (Cookie, Classic H/V, Stacked), System Monitor, Todo, Usage, Weather, Visualizer</li>
        <li><code>InterfaceConfig</code> — Panel layout, overview, and visual tuning</li>
        <li><code>ServicesConfig</code>, <code>UsageConfig</code>, <code>WeatherConfigSection</code>, <code>AdvancedConfig</code>, and <code>About</code></li>
      </ul>

      <CodeBlock
        lang="json"
        title="Example clock & island snippet (~/.config/logical-impulse/config.json)"
        code={`{
  "bar": {
    "style": "pills",
    "island": {
      "enable": true,
      "defaultTab": "dashboard",
      "rememberLastTab": true,
      "tabs": {
        "dashboard": true,
        "media": true,
        "performance": true,
        "tasks": true,
        "aiUsage": true
      }
    }
  },
  "background": {
    "widgets": {
      "clock": {
        "enable": true,
        "style": "digital",
        "styleLocked": "cookie",
        "digital": {
          "style": "stacked",
          "vertical": true,
          "showDate": true
        }
      }
    }
  }
}`}
      />

      <h2>Hyprland Lua Overrides</h2>
      <p>
        Keep personal tweaks in <code>~/.config/hypr/custom/</code> so updates never overwrite your
        settings:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>env.lua</code></td><td>Environment variables</td></tr>
            <tr><td><code>execs.lua</code></td><td>Startup commands</td></tr>
            <tr><td><code>general.lua</code></td><td>General layout, gaps, and input tweaks</td></tr>
            <tr><td><code>keybinds.lua</code></td><td>Personal keybindings</td></tr>
            <tr><td><code>rules.lua</code></td><td>Window and layer rules</td></tr>
            <tr><td><code>variables.lua</code></td><td>Custom variables</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Google Calendar &amp; Tasks Sync (Optional)</h2>
      <p>
        <code>logical-impulse</code> includes a local HTML setup guide that walks you through OAuth
        setup. Your <code>credentials.json</code> is safely copied to{' '}
        <code>~/.local/state/google/credentials.json</code> (never committed to git).
      </p>
      <CodeBlock
        title="Open the local Google Sync setup guide"
        code={`~/.config/quickshell/ii/scripts/google/open-guide.sh`}
      />
    </>
  );
}
