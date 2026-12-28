# logical-impulse — Documentation & Showcase Website

Official documentation and interactive showcase website for [**Nitesh4546/logical-impulse**](https://github.com/Nitesh4546/logical-impulse) — a customized **Hyprland (Lua) + Quickshell (`ii`)** dotfiles setup built on [**end-4/dots-hyprland**](https://github.com/end-4/dots-hyprland).

Inspired by the layout and documentation style of [ii.clsty.link/en/](https://ii.clsty.link/en/).

---

## Features & Sections

- **Homepage** — Hero banner with the `logical-impulse` logo, quick links (`Showcase`, `Install Guide`, `GitHub`), desktop preview, and feature highlight cards.
- **Showcase** — Interactive, auto-cycling slideshows (smooth horizontal sliding transitions, pause on hover, arrow/dot navigation, and fullscreen lightbox) covering:
  - **Dynamic Island (5 tabs):** Dashboard, Media, Performance, Tasks, and AI Usage
  - **Cheatsheet (3 tabs):** Keybinds, Commands, and Timetable
  - **Timetable & Scheduling:** Weekly schedule, Tasks integration, and Dashboard calendar
  - **Application Menu & Launcher Options:** Categorized Grid, Icon Grid, List View, Quick Actions (`/`), Emoji Picker (`:`), and Workspace Overview
  - **Desktop Widgets & Clock Varieties:** Cookie (analog), Digital Classic (horizontal & vertical), and Digital Stacked, plus desktop & overlay widget tables
  - **Left Sidebar (3 tabs):** Intelligence, Notes, and Translate
  - **Right Sidebar (4 tools):** Stopwatch, Calendar, To Do, and Pomodoro
  - **Additional Previews:** Wallpaper Selector, Learning Paths, Layout Picker, and Frosted Session Menu
  - **Top 10 Standout Features:** Interactive cards — click any feature to open a preview modal with live screenshot(s), description, keybind, and IPC command
- **Documentation Pages**
  - **Introduction** — Project overview, core stack, and differences from upstream
  - **Install / Update / Uninstall** — Documented directly from `./setup` and `sdata/` scripts (`install`, `install-deps`, `install-setups`, `install-files`, `install-plugins`, `exp-update`, `exp-merge`, `resetfirstrun`, `uninstall`, `checkdeps`, `diagnose`)
  - **Usage & Keybinds** — Shortcuts for shell overlays, windows/workspaces, screen tools, and custom IPC hooks
  - **Configuration** — `~/.config/logical-impulse/config.json`, `~/.config/hypr/custom/*.lua`, Settings pages, and optional Google Sync setup
  - **Troubleshooting & FAQ / Meta Q&A** — Placeholder sections (*Coming soon*)
  - **Credits** — Full attribution for upstream, inspirations, frameworks, and music
- **Dark / Light Theme Toggle** — Material 3–inspired dark and light modes with responsive mobile sidebar navigation.

---

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Lucide Icons](https://lucide.dev/)
- Plain CSS with CSS custom properties (no runtime CSS framework overhead)

---

## Project Structure

```text
logical-impulse-web/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── assets/                 # Logo SVG & clean workspace 8 screenshots
└── src/
    ├── main.jsx                # Entry point
    ├── App.jsx                 # Navbar, sidebar layout, routing, theme toggle & footer
    ├── components/
    │   ├── Slideshow.jsx       # Auto-cycling horizontal slideshow with lightbox
    │   ├── CodeBlock.jsx       # Copyable code block
    │   └── Callout.jsx         # Info / tip / warning alert boxes
    ├── data/
    │   └── siteData.js         # Navigation, slides, widgets, Top 10 features & links
    ├── pages/
    │   ├── HomePage.jsx        # Landing page hero & feature cards
    │   └── DocsContent.jsx     # All documentation pages & interactive Top 10 modal
    └── styles/
        └── index.css           # Dark/light theme variables & responsive styles
```

---

## Local Development

### Prerequisites
- Node.js 18+
- `npm`

### Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Credits

- **Upstream base:** [end-4/dots-hyprland](https://github.com/end-4/dots-hyprland)
- **Inspiration & features adapted from:**
  - [duxlabs-dev/dux-shell](https://github.com/duxlabs-dev/dux-shell)
  - [XephyLon/immaterial-impulse](https://github.com/XephyLon/immaterial-impulse)
  - [pctrade/end4-pC](https://github.com/pctrade/end4-pC)
- **Compositor:** [Hyprland](https://hyprland.org/)
- **Shell framework:** [Quickshell](https://quickshell.outfoxxed.me/)
- **Theming:** [Matugen](https://github.com/InioX/matugen)
- **Showcase video music:** Japanese (Royalty Free Music) - "WINDING TIDES" by Kuukiko

---

## License

Licensed under the **GPL-3.0 License**.
