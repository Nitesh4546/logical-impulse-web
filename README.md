# logical-impulse-web

Documentation and showcase site for [Nitesh4546/logical-impulse](https://github.com/Nitesh4546/logical-impulse), built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/).

Live site: https://nitesh4546.github.io/logical-impulse-web/

## Structure

```text
├── astro.config.mjs            # site, base (/logical-impulse-web), Starlight nav & fonts
├── .github/workflows/deploy.yml# GitHub Pages build and deploy workflow
├── public/assets/              # Desktop screenshots (captured on workspace 8) & logo.svg
└── src/
    ├── content.config.ts       # Starlight docs content collection
    ├── styles/custom.css       # Palette from desktop screenshots, Figtree & JetBrains Mono
    ├── components/
    │   ├── Gallery.astro       # Tabbed screenshot viewer + click-to-zoom dialog
    │   ├── Screenshot.astro    # Bordered screenshot card with caption
    │   └── Footer.astro        # Footer override with upstream and repo links
    └── content/docs/
        ├── index.mdx           # Homepage (hero, 4 main features, compact list, credits)
        ├── showcase.mdx        # Dynamic Island, Cheatsheet, app menu, clocks, sidebars
        ├── installation.mdx    # Install, update (with git stash / pop), uninstall
        ├── keybinds.mdx        # Shortcuts, launcher prefixes, IPC commands
        ├── customization.mdx   # config.json, Hyprland Lua overrides, Google Sync
        └── troubleshooting.mdx # ./diagnose, ./setup checkdeps, recovery steps
```

## Local development

```bash
npm install
npm run dev      # http://localhost:4321/logical-impulse-web/
npm run build    # outputs to dist/
npm run preview
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` and publish `dist/` to GitHub Pages.

## Credits

- Upstream base: [end-4/dots-hyprland](https://github.com/end-4/dots-hyprland)
- Inspiration and adapted features: [duxlabs-dev/dux-shell](https://github.com/duxlabs-dev/dux-shell), [XephyLon/immaterial-impulse](https://github.com/XephyLon/immaterial-impulse), [pctrade/end4-pC](https://github.com/pctrade/end4-pC)
- Stack: [Hyprland](https://hyprland.org/), [Quickshell](https://quickshell.outfoxxed.me/), [Matugen](https://github.com/InioX/matugen)
- Showcase video music: Japanese (Royalty Free Music) - "WINDING TIDES" by Kuukiko

Licensed under GPL-3.0.
