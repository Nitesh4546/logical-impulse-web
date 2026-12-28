import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2, X } from 'lucide-react';

export function Slideshow({
  slides,
  intervalMs = 4500,
  title,
  subtitle,
  aspect = '16 / 9',
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const timerRef = useRef(null);

  const count = slides.length;

  useEffect(() => {
    if (paused || lightbox || count <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [paused, lightbox, count, intervalMs]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setIndex((p) => (p + 1) % count);
      if (e.key === 'ArrowLeft') setIndex((p) => (p - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, count]);

  const goTo = (i) => setIndex((i + count) % count);
  const active = slides[index];

  return (
    <div
      className="slideshow-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {(title || subtitle) && (
        <div className="slideshow-header">
          <div>
            {title && <h3 className="slideshow-title">{title}</h3>}
            {subtitle && <p className="slideshow-subtitle">{subtitle}</p>}
          </div>
          <div className="slideshow-controls-top">
            <span className="slideshow-counter">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              title={paused ? 'Resume' : 'Pause'}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setLightbox(true)}
              aria-label="Fullscreen preview"
              title="Fullscreen"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Pill Tab Switcher */}
      <div className="slideshow-tabs" role="tablist">
        {slides.map((s, i) => (
          <button
            key={s.label + i}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`slideshow-tab ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
          >
            {s.badge && <span className="tab-dot" />}
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* Sliding Track */}
      <div className="slideshow-viewport" style={{ aspectRatio: aspect }}>
        <div
          className="slideshow-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {slides.map((s, i) => (
            <div key={s.src + i} className="slideshow-slide">
              <img
                src={s.src}
                alt={s.alt || s.label}
                loading={i === 0 ? 'eager' : 'lazy'}
                onClick={() => setLightbox(true)}
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="slide-arrow left"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="slide-arrow right"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Smooth Progress Indicator */}
        {!paused && !lightbox && count > 1 && (
          <div className="slideshow-progress-track">
            <div
              key={`${index}-${paused}`}
              className="slideshow-progress-bar"
              style={{ animationDuration: `${intervalMs}ms` }}
            />
          </div>
        )}
      </div>

      {/* Caption Bar */}
      <div className="slideshow-footer">
        <div className="slideshow-caption">
          <strong>{active.label}</strong>
          {active.description && <span> — {active.description}</span>}
        </div>
        <div className="slideshow-dots">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              className={`slideshow-dot ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.label}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(false)}
              aria-label="Close fullscreen"
            >
              <X size={20} />
            </button>
            <img src={active.src} alt={active.alt || active.label} />
            <div className="lightbox-bar">
              <div>
                <strong>{active.label}</strong>
                {active.description && <span> — {active.description}</span>}
              </div>
              <div className="lightbox-nav">
                <button type="button" className="icon-btn" onClick={() => goTo(index - 1)}>
                  <ChevronLeft size={18} />
                </button>
                <span>
                  {index + 1} / {count}
                </span>
                <button type="button" className="icon-btn" onClick={() => goTo(index + 1)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
