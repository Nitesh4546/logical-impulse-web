import React, { useState, useEffect } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { HomePage } from './pages/HomePage';
import { DocsContent } from './pages/DocsContent';
import {
  NAV_ITEMS,
  SIDEBAR_GROUPS,
  PAGE_ORDER,
  REPO_URL,
} from './data/siteData';

const PAGE_TITLES = {
  introduction: 'Introduction',
  showcase: 'Showcase',
  install: 'Install',
  update: 'Update',
  uninstall: 'Uninstall',
  usage: 'Usage & Keybinds',
  configuration: 'Configuration',
  troubleshooting: 'Troubleshooting & FAQ',
  meta: 'Meta Q&A',
  credits: 'Credits',
};

export default function App() {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash || 'home';
  });
  const [dark, setDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      setRoute(hash || 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (id) => {
    window.location.hash = id === 'home' ? '' : `#/${id}`;
    setRoute(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const isHome = route === 'home';
  const orderIdx = PAGE_ORDER.indexOf(route);
  const prevPage = orderIdx > 0 ? PAGE_ORDER[orderIdx - 1] : null;
  const nextPage = orderIdx >= 0 && orderIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[orderIdx + 1] : null;

  return (
    <>
      {/* Top Navbar */}
      <header className="navbar">
        <div className="nav-left">
          {!isHome && (
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
          <a
            href="#/"
            className="brand-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
          >
            <img src="./assets/logo.svg" alt="" className="brand-logo" />
            <span>logical-impulse</span>
            <span className="brand-badge">ii-qs</span>
          </a>
        </div>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${route === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub Repository"
            title="GitHub"
          >
            <Github size={17} />
          </a>
        </div>
      </header>

      {/* Main Content */}
      {isHome ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <div className="docs-layout">
          <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.title} className="sidebar-group">
                <div className="sidebar-group-title">{group.title}</div>
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`sidebar-item ${route === item.id ? 'active' : ''}`}
                    onClick={() => navigate(item.id)}
                  >
                    <span>{item.label}</span>
                    {item.soon && <span className="sidebar-soon">Soon</span>}
                  </button>
                ))}
              </div>
            ))}
          </aside>

          <main className="docs-main">
            <article className="docs-article">
              <DocsContent page={route} />

              <div className="doc-pager">
                {prevPage ? (
                  <button
                    type="button"
                    className="pager-btn"
                    onClick={() => navigate(prevPage)}
                  >
                    <span className="pager-label">Previous</span>
                    <span className="pager-title">{PAGE_TITLES[prevPage]}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextPage ? (
                  <button
                    type="button"
                    className="pager-btn next"
                    onClick={() => navigate(nextPage)}
                  >
                    <span className="pager-label">Next</span>
                    <span className="pager-title">{PAGE_TITLES[nextPage]}</span>
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </article>
          </main>
        </div>
      )}

      <footer className="site-footer">
        <strong>logical-impulse</strong> — Built on{' '}
        <a href="https://github.com/end-4/dots-hyprland" target="_blank" rel="noreferrer">
          end-4/dots-hyprland
        </a>{' '}
        •{' '}
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          Nitesh4546/logical-impulse
        </a>{' '}
        •{' '}
        <a
          href="#/credits"
          onClick={(e) => {
            e.preventDefault();
            navigate('credits');
          }}
        >
          Credits
        </a>{' '}
        • GPL-3.0 License
      </footer>
    </>
  );
}
