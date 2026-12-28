export const REPO_URL = 'https://github.com/Nitesh4546/logical-impulse';
export const UPSTREAM_URL = 'https://github.com/end-4/dots-hyprland';
export const REF_SITE_URL = 'https://ii.clsty.link/en/';

export const NAV_ITEMS = [
  { id: 'showcase', label: 'Showcase' },
  { id: 'introduction', label: 'Guide' },
  { id: 'usage', label: 'Usage' },
  { id: 'configuration', label: 'Config' },
];

export const SIDEBAR_GROUPS = [
  {
    title: 'Overview',
    items: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'showcase', label: 'Showcase' },
    ],
  },
  {
    title: 'Getting Started',
    items: [
      { id: 'install', label: 'Install' },
      { id: 'update', label: 'Update' },
      { id: 'uninstall', label: 'Uninstall' },
    ],
  },
  {
    title: 'Using logical-impulse',
    items: [
      { id: 'usage', label: 'Usage & Keybinds' },
      { id: 'configuration', label: 'Configuration' },
    ],
  },
  {
    title: 'Help',
    items: [
      { id: 'troubleshooting', label: 'Troubleshooting & FAQ', soon: true },
      { id: 'meta', label: 'Meta Q&A', soon: true },
      { id: 'credits', label: 'Credits' },
    ],
  },
];

export const PAGE_ORDER = [
  'introduction',
  'showcase',
  'install',
  'update',
  'uninstall',
  'usage',
  'configuration',
  'troubleshooting',
  'meta',
  'credits',
];

export const DYNAMIC_ISLAND_SLIDES = [
  {
    label: 'Dashboard',
    badge: true,
    src: './assets/island-dashboard.png',
    description: 'Weather, system info, network speed, calendar grid, quick meters & mini media player',
  },
  {
    label: 'Media',
    badge: true,
    src: './assets/island-media.png',
    description: 'Circular audio visualizer, full playback controls & animated Bongo Cat',
  },
  {
    label: 'Performance',
    badge: true,
    src: './assets/island-performance.png',
    description: 'Live CPU, RAM, Swap, and Disk concentric liquid gauges with warm/critical thresholds',
  },
  {
    label: 'Tasks',
    badge: true,
    src: './assets/island-tasks.png',
    description: 'Quick task creation, due dates, priority flags, filtering & Google Tasks sync',
  },
  {
    label: 'AI Usage',
    badge: true,
    src: './assets/island-ai.png',
    description: 'Live usage limits & reset timers for Claude Code, Codex, and Antigravity',
  },
];

export const CHEATSHEET_SLIDES = [
  {
    label: 'Keybinds',
    badge: true,
    src: './assets/cheatsheet-keybinds.png',
    description: 'Live hyprctl binds -j viewer with clean categories and wrapped descriptions',
  },
  {
    label: 'Commands',
    badge: true,
    src: './assets/cheatsheet-commands.png',
    description: 'Built-in & custom saved commands with search and JSON bulk import',
  },
  {
    label: 'Timetable',
    badge: true,
    src: './assets/cheatsheet-timetable.png',
    description: 'Weekly schedule view with Google Calendar events and date-based task strips',
  },
];

export const TIMETABLE_SLIDES = [
  {
    label: 'Weekly Schedule',
    badge: true,
    src: './assets/cheatsheet-timetable.png',
    description: 'Full week grid synced with Google Calendar every 5 minutes plus timed & all-day tasks',
  },
  {
    label: 'Tasks Integration',
    badge: true,
    src: './assets/island-tasks.png',
    description: 'Tasks created inside Dynamic Island automatically appear on their due dates in the timetable',
  },
  {
    label: 'Dashboard Calendar',
    badge: true,
    src: './assets/island-dashboard.png',
    description: 'Quick monthly calendar glance with highlighted event dates right from the top bar',
  },
];

export const CLOCK_VARIETIES = [
  {
    label: 'Cookie (Analog)',
    badge: true,
    src: './assets/clock-cookie.png',
    description: 'Expressive scalloped Material 3 analog clock with customizable sides, hands, dial numbers & bubble date indicator',
  },
  {
    label: 'Digital Classic (Horizontal)',
    badge: true,
    src: './assets/clock-digital-classic.png',
    description: 'Clean horizontal variable-font digital clock (Google Sans Flex) with optional date readout',
  },
  {
    label: 'Digital Classic (Vertical)',
    badge: true,
    src: './assets/clock-digital-classic-vertical.png',
    description: 'Tall vertical layout for minimalist side-edge desktop compositions',
  },
  {
    label: 'Digital Stacked',
    badge: true,
    src: './assets/clock-digital-stacked.png',
    description: 'Bold stacked hours-over-minutes digital display with adaptive accent coloring',
  },
];

export const LAUNCHER_SLIDES = [
  {
    label: 'Categorized Grid',
    badge: true,
    src: './assets/app-menu-categorized.png',
    description: 'GNOME-style category pill strip + icon grid (search.appMenuStyle: "categorized", prefix >)',
  },
  {
    label: 'Icon Grid',
    badge: true,
    src: './assets/app-menu-grid.png',
    description: 'Clean flat application icon grid for fast visual scanning (search.appMenuStyle: "grid", prefix >)',
  },
  {
    label: 'List View',
    badge: true,
    src: './assets/app-menu-list.png',
    description: 'Classic searchable list view with descriptions and letter separators (search.appMenuStyle: "list", prefix >)',
  },
  {
    label: 'Quick Actions (/)',
    badge: true,
    src: './assets/app-menu-actions.png',
    description: 'Built-in shell actions, toggles, and system utilities right from the launcher bar',
  },
  {
    label: 'Emoji Picker (:)',
    badge: true,
    src: './assets/app-menu-emojis.png',
    description: 'Instant searchable emoji picker triggered with Super + . or the : prefix',
  },
  {
    label: 'Workspace Overview',
    badge: true,
    src: './assets/app-menu-overview.png',
    description: 'Live drag-and-drop workspace switcher across all 10 workspaces (Super / Super + Tab)',
  },
];

export const LEFT_SIDEBAR_SLIDES = [
  {
    label: 'Intelligence',
    badge: true,
    src: './assets/sidebar-left-intelligence.png',
    description: 'Integrated AI chat assistant (Gemini & Ollama) with / commands and model switcher',
  },
  {
    label: 'Notes',
    badge: true,
    src: './assets/sidebar-left-notes.png',
    description: 'Built-in Markdown scratchpad notes with autosave right inside the sidebar',
  },
  {
    label: 'Translate',
    badge: true,
    src: './assets/sidebar-left-translate.png',
    description: 'Instant auto-detect language translator with copy & quick actions',
  },
];

export const RIGHT_SIDEBAR_SLIDES = [
  {
    label: 'Stopwatch',
    badge: true,
    src: './assets/sidebar-right-stopwatch.png',
    description: 'Elapsed timer with lap recording and Space/R/L keyboard shortcuts',
  },
  {
    label: 'Calendar',
    badge: true,
    src: './assets/sidebar-right-calendar.png',
    description: 'Monthly calendar view with synced event markers and quick toggles above',
  },
  {
    label: 'To Do',
    badge: true,
    src: './assets/sidebar-right-todo.png',
    description: 'Unfinished & done task lists synced with Dynamic Island and Google Tasks',
  },
  {
    label: 'Pomodoro',
    badge: true,
    src: './assets/sidebar-right-pomodoro.png',
    description: 'Focus / Pomodoro countdown timer with clean circular progress ring',
  },
];

export const TOP_10_FEATURES = [
  {
    rank: '01',
    title: 'Expandable Dynamic Island (5 Tabs)',
    description: 'A sleek pill-style top bar hub expanding into Dashboard, Media, Performance, Tasks, and AI Usage limit tracking.',
    details: 'Click the top-center capsule to smoothly expand into five live tabs with animated transitions, wheel-scroll tab switching, and configurable resource thresholds.',
    keybind: 'Click Dynamic Island',
    ipc: 'qs -c ii ipc call island tab dashboard|media|performance|tasks|ai',
    images: [
      { label: 'Dashboard', src: './assets/island-dashboard.png' },
      { label: 'Media', src: './assets/island-media.png' },
      { label: 'Performance', src: './assets/island-performance.png' },
      { label: 'Tasks', src: './assets/island-tasks.png' },
      { label: 'AI Usage', src: './assets/island-ai.png' },
    ],
  },
  {
    rank: '02',
    title: 'Native Quickshell Wallpaper Transitions',
    description: 'Smooth none, fade, wipe, zoom, and circle reveal animations with configurable duration right in Quick Settings.',
    details: 'Built directly into Background.qml with zero external daemon lag. Pick a wallpaper and watch both the transition and your Material You palette update together.',
    keybind: 'Ctrl + Super + T',
    ipc: 'qs -c ii ipc call wallpaperSelector toggle',
    images: [{ label: 'Wallpaper Selector', src: './assets/wallpaper-selector.png' }],
  },
  {
    rank: '03',
    title: 'Material You Dynamic Theming (Matugen)',
    description: 'Automatic wallpaper-driven color palettes across Hyprland, Quickshell, Kitty, Dolphin, Qt/Kvantum, and GTK apps.',
    details: 'Every wallpaper change runs Matugen templates to regenerate cohesive light and dark themes across your entire desktop.',
    keybind: 'Ctrl + Super + Shift + D',
    ipc: 'qs -c ii ipc call wallpaperSelector toggle',
    images: [
      { label: 'Desktop Theme', src: './assets/desktop.png' },
      { label: 'Wallpaper Picker', src: './assets/wallpaper-selector.png' },
    ],
  },
  {
    rank: '04',
    title: 'Live Cheatsheet (Keybinds, Commands, Timetable)',
    description: 'Press Super + / for live hyprctl keybinds, searchable commands with JSON bulk import, and a weekly timetable.',
    details: 'Keybinds load dynamically from hyprctl binds -j. Commands support custom categories and bulk JSON import. Timetable integrates Google Calendar & timed tasks.',
    keybind: 'Super + /',
    ipc: 'qs -c ii ipc call cheatsheet openTab 0|1|2',
    images: [
      { label: 'Keybinds', src: './assets/cheatsheet-keybinds.png' },
      { label: 'Commands', src: './assets/cheatsheet-commands.png' },
      { label: 'Timetable', src: './assets/cheatsheet-timetable.png' },
    ],
  },
  {
    rank: '05',
    title: 'Learning Paths Workspace',
    description: 'Import static, SPA, or dynamic .zip learning apps directly into the shell with streaks, heatmaps & local servers.',
    details: 'Manage interactive courses right inside Quickshell with a built-in progress dashboard, streaks, calendar grid, activity heatmap, and one-click server start/stop.',
    keybind: 'IPC / Launcher',
    ipc: 'qs -c ii ipc call learningPaths toggle',
    images: [{ label: 'Learning Paths', src: './assets/learning-paths.png' }],
  },
  {
    rank: '06',
    title: 'Google Calendar & Tasks Auto-Sync',
    description: 'Background 5-minute sync via gsync.py with safe OAuth credential handling and desktop error notifications.',
    details: 'Events and tasks sync seamlessly into the Cheatsheet Timetable, Dynamic Island Tasks tab, and Dashboard Calendar. Includes a local HTML setup guide.',
    keybind: 'Super + / → Timetable',
    ipc: '~/.config/quickshell/ii/scripts/google/open-guide.sh',
    images: [
      { label: 'Timetable Sync', src: './assets/cheatsheet-timetable.png' },
      { label: 'Tasks Tab', src: './assets/island-tasks.png' },
    ],
  },
  {
    rank: '07',
    title: 'Desktop & Overlay Widget Suite',
    description: 'Modular clocks (Cookie, Classic H/V, Stacked), System Monitor, Screen Time, Todo, Weather, Media & Visualizer.',
    details: 'Customize clock styles, font weight/roundness, date indicators, and widget positions in Settings → Widgets across both classic and pill bar styles.',
    keybind: 'Super + I → Widgets',
    ipc: 'qs -c ii ipc call overlay toggle',
    images: [
      { label: 'Cookie Clock', src: './assets/clock-cookie.png' },
      { label: 'Digital Stacked', src: './assets/clock-digital-stacked.png' },
      { label: 'Digital Classic (H)', src: './assets/clock-digital-classic.png' },
      { label: 'Digital Classic (V)', src: './assets/clock-digital-classic-vertical.png' },
    ],
  },
  {
    rank: '08',
    title: 'Application Menu Styles & Layout Picker',
    description: 'Switch between Categorized Grid, Flat Icon Grid, and List views plus live layout presets on the fly.',
    details: 'Configure search.appMenuStyle to categorized, grid, or list inside ~/.config/logical-impulse/config.json — plus quick actions (/) and emoji picker (:).',
    keybind: 'Super (prefix >)',
    ipc: 'qs -c ii ipc call layoutPicker toggle',
    images: [
      { label: 'Categorized Grid', src: './assets/app-menu-categorized.png' },
      { label: 'Icon Grid', src: './assets/app-menu-grid.png' },
      { label: 'List View', src: './assets/app-menu-list.png' },
      { label: 'Layout Picker', src: './assets/layout-picker.png' },
    ],
  },
  {
    rank: '09',
    title: 'Built-in Screen Tools & Wi-Fi Hotspot',
    description: 'Region snip, recording with audio, OCR, QR scanner, screen translator, color picker & one-click Wi-Fi hotspot.',
    details: 'Everything you need for daily capture, text extraction, translation, and hotspot sharing without installing extra GUI apps.',
    keybind: 'Super + Shift + S / X / T / Q / R',
    ipc: 'qs -c ii ipc call region screenshot|ocr|qr|record',
    images: [{ label: 'Right Sidebar & Quick Tools', src: './assets/sidebar-right.png' }],
  },
  {
    rank: '10',
    title: 'AI Sidebars & Frosted Session Menu',
    description: 'Left sidebar (AI chat, Translator, Notes), right sidebar (Quick toggles, Notifications), and blurred power menu.',
    details: 'Instant access to Gemini/Ollama chat, inline translation, quick toggles, notifications, and frosted lock/suspend/reboot/power actions.',
    keybind: 'Super + A / Super + N / Ctrl + Alt + Del',
    ipc: 'qs -c ii ipc call sidebarLeft toggle',
    images: [
      { label: 'Left — Intelligence', src: './assets/sidebar-left-intelligence.png' },
      { label: 'Left — Notes', src: './assets/sidebar-left-notes.png' },
      { label: 'Left — Translate', src: './assets/sidebar-left-translate.png' },
      { label: 'Right — Stopwatch', src: './assets/sidebar-right-stopwatch.png' },
      { label: 'Right — Calendar', src: './assets/sidebar-right-calendar.png' },
      { label: 'Right — To Do', src: './assets/sidebar-right-todo.png' },
      { label: 'Right — Pomodoro', src: './assets/sidebar-right-pomodoro.png' },
      { label: 'Session Menu', src: './assets/session-menu.png' },
    ],
  },
];

export const DESKTOP_WIDGETS = [
  { name: 'Clock', desc: 'Cookie (analog), Digital Classic (horizontal & vertical), and Digital Stacked styles with customizable font & date.' },
  { name: 'System Monitor', desc: 'Live CPU, memory, and system resource readout directly on the wallpaper layer.' },
  { name: 'App Usage (Screen Time)', desc: 'Daily application usage tracker with top apps and activity breakdown.' },
  { name: 'Todo', desc: 'Desktop task card synced with the Dynamic Island Tasks tab and Google Tasks.' },
  { name: 'Media Player', desc: 'Compact desktop playback card with track metadata, cover art & controls.' },
  { name: 'Weather', desc: 'Current conditions and forecast widget styled with Material You colors.' },
  { name: 'Audio Visualizer', desc: 'Reactive Cava-powered desktop visualizer bars synced to playing audio.' },
  { name: 'Custom Image', desc: 'Pin any graphic, mascot, or reference image directly onto the wallpaper layer.' },
];

export const OVERLAY_WIDGETS = [
  { name: 'Notes', desc: 'Quick floating scratchpad notes without leaving your current workspace.' },
  { name: 'Resources', desc: 'Live CPU, RAM, Swap, and system telemetry card above active windows.' },
  { name: 'Volume Mixer', desc: 'Per-application audio volume and mute sliders.' },
  { name: 'Recorder', desc: 'Instant screen recording quick controls.' },
  { name: 'Floating Image', desc: 'Pin a reference image above tiled or floating windows.' },
  { name: 'Crosshair & FPS Limiter', desc: 'Configurable gaming crosshair and quick FPS limiter overlays.' },
];
