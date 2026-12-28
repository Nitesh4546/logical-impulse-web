import React from 'react';
import {
  Sparkles,
  BookOpen,
  Github,
  Layers,
  Clock,
  Terminal,
  Calendar,
  Palette,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { REPO_URL, UPSTREAM_URL } from '../data/siteData';

export function HomePage({ onNavigate }) {
  const features = [
    {
      icon: Layers,
      title: 'Expandable Dynamic Island',
      desc: 'Five sleek tabs — Dashboard, Media, Performance, Tasks, and AI Usage — tucked into a pill-style top bar.',
      page: 'showcase',
    },
    {
      icon: Clock,
      title: 'Customizable Clock & Widgets',
      desc: 'Cookie analog, Digital Classic (horizontal & vertical), and Digital Stacked clocks plus System Monitor, Screen Time, Todo & Visualizer.',
      page: 'showcase',
    },
    {
      icon: Calendar,
      title: 'Cheatsheet & Timetable',
      desc: 'Live Hyprland keybinds, searchable commands with JSON bulk import, and a weekly timetable synced with Google Calendar.',
      page: 'showcase',
    },
    {
      icon: Palette,
      title: 'Material You & Transitions',
      desc: 'Matugen dynamic palettes paired with native Quickshell wallpaper transitions (fade, wipe, zoom, circle).',
      page: 'configuration',
    },
    {
      icon: Terminal,
      title: 'Clean Automated Setup',
      desc: 'Idempotent ./setup install, exp-update, and uninstall scripts supporting Arch, Fedora, Gentoo, and Nix.',
      page: 'install',
    },
    {
      icon: Zap,
      title: 'Hyprland Lua + Quickshell',
      desc: 'Built on end-4/dots-hyprland with clean per-user overrides under ~/.config/hypr/custom/ so updates stay painless.',
      page: 'introduction',
    },
  ];

  return (
    <div className="home-container">
      <div className="hero-glow" aria-hidden="true" />

      <section className="hero">
        <div className="hero-text">
          <div className="hero-pill">
            <Sparkles size={14} />
            <span>Hyprland (Lua) + Quickshell (ii)</span>
          </div>
          <h1 className="hero-title">logical-impulse</h1>
          <h2 className="hero-subtitle">A sleek, usability-first Hyprland desktop.</h2>
          <p className="hero-tagline">
            Customized dotfiles built on{' '}
            <a href={UPSTREAM_URL} target="_blank" rel="noreferrer">
              end-4/dots-hyprland
            </a>{' '}
            — featuring a 5-tab Dynamic Island, auto-cycling Cheatsheet &amp; Timetable, native wallpaper transitions, Learning Paths, and Google Calendar &amp; Tasks sync.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('showcase')}
            >
              <Sparkles size={17} />
              Showcase
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('install')}
            >
              <BookOpen size={17} />
              Install Guide
            </button>
            <a
              className="btn btn-secondary"
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-card">
            <div className="hero-logo-inner">
              <img src="./assets/logo.svg" alt="logical-impulse logo" />
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-soft)' }}>
                v2 • Material 3 Expressive
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-preview-banner">
        <div className="preview-frame">
          <img
            src="./assets/desktop.png"
            alt="logical-impulse desktop preview captured on workspace 8"
          />
        </div>
      </section>

      <section className="home-features">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="feature-card"
              onClick={() => onNavigate(f.page)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onNavigate(f.page);
              }}
            >
              <div className="feature-icon">
                <Icon size={20} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <div
                style={{
                  marginTop: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--accent)',
                }}
              >
                Explore <ArrowRight size={13} />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
