'use client';

import { useApp } from '@/context/AppContext';

export function Hero() {
  const { openQuickView } = useApp();

  return (
    <section id="hero">
      <div className="hero-glow"></div>
      <div className="hero-glow two"></div>
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <span className="eyebrow">
            <span className="dot"></span> ORENZA COLLECTION 01 — LAUNCHING SOON
          </span>
          <h1>
            REFINE
            <br />
            <span className="accent">YOUR ESSENCE.</span>
          </h1>
          <p className="sub">
            Luxury performance essentials and refined lifestyle tech for the discerning. Meticulously curated and engineered for excellence. Launched by 500+ luxury connoisseurs in early access.
          </p>
          <div className="hero-cta">
            <a href="#featured" className="btn btn-primary">
              Explore Collection{' '}
              <svg className="icon" style={{ width: '15px', height: '15px' }}>
                <use href="#i-chevron-right" />
              </svg>
            </a>
            <button
              className="btn btn-ghost"
              id="watch-film-btn"
              onClick={() => alert('Experience the Orenza story')}
            >
              Discover More{' '}
              <svg className="icon" style={{ width: '13px', height: '13px' }}>
                <use href="#i-chevron-right" />
              </svg>
            </button>
          </div>
          <div className="trust-row">
            <div className="trust-item">
              <svg className="icon">
                <use href="#i-truck" />
              </svg>{' '}
              <strong>Free shipping</strong>&nbsp;$75+
            </div>
            <div className="trust-item">
              <svg className="icon">
                <use href="#i-return" />
              </svg>{' '}
              <strong>30-day</strong>&nbsp;returns
            </div>
            <div className="trust-item">
              <svg className="icon">
                <use href="#i-lock" />
              </svg>{' '}
              <strong>256-bit</strong>&nbsp;secure checkout
            </div>
            <div className="trust-item">
              <svg className="icon">
                <use href="#i-star" />
              </svg>{' '}
              <strong>4.9/5</strong>&nbsp;· 12,400+ athletes
            </div>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="orbit o2"></div>
          <div className="orbit o1"></div>
          <div className="hero-product">
            <img
              src="/hero-smartwatch-placeholder.svg"
              alt="Orenza premium smartwatch"
              className="hero-product-img"
            />
          </div>
          <div className="hero-floating-badge fb1 glass">
            <svg
              className="icon"
              style={{ width: '14px', height: '14px', color: 'var(--success)' }}
            >
              <use href="#i-check" />
            </svg>{' '}
            IP67 sweatproof
          </div>
          <div className="hero-floating-badge fb2 glass">
            <svg className="icon" style={{ width: '14px', height: '14px', color: 'var(--cyan)' }}>
              <use href="#i-bolt" />
            </svg>{' '}
            38hr battery
          </div>
        </div>
      </div>
    </section>
  );
}
