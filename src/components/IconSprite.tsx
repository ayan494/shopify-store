'use client';

import React from 'react';
import { useEffect } from 'react';

export function IconSprite() {
  useEffect(() => {
    // Build stars-row symbol dynamically
    const svg = document.getElementById('icon-sprite');
    if (!svg) return;

    const defs = svg.querySelector('defs');
    if (!defs) return;

    const existingStarsRow = defs.querySelector('#stars-row');
    if (existingStarsRow) return;

    const sym = document.createElementNS('http://www.w3.org/2000/svg', 'symbol');
    sym.setAttribute('id', 'stars-row');
    sym.setAttribute('viewBox', '0 0 120 24');

    let paths = '';
    for (let i = 0; i < 5; i++) {
      const cx = 12 + i * 24;
      paths += `<path transform="translate(${cx - 12},0)" d="m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z"/>`;
    }
    sym.innerHTML = paths;
    defs.appendChild(sym);
  }, []);

  return (
    <svg id="icon-sprite" style={{ display: 'none' }} aria-hidden="true">
      <defs>
        <symbol id="i-bolt" viewBox="0 0 24 24">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" className="icon-filled" />
        </symbol>
        <symbol id="i-truck" viewBox="0 0 24 24">
          <path d="M1 5h12v10H1z" />
          <path d="M13 9h4l3 3v3h-7z" />
          <circle cx="5.5" cy="18" r="1.8" />
          <circle cx="17" cy="18" r="1.8" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </symbol>
        <symbol id="i-return" viewBox="0 0 24 24">
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v4h4" />
        </symbol>
        <symbol id="i-medal" viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="6" />
          <path d="m9 14-2 7 5-3 5 3-2-7" />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path
            d="m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z"
            className="icon-filled"
          />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </symbol>
        <symbol id="i-cart" viewBox="0 0 24 24">
          <circle cx="9" cy="20" r="1.4" className="icon-filled" />
          <circle cx="18" cy="20" r="1.4" className="icon-filled" />
          <path d="M2 3h2l2.6 12.6A2 2 0 0 0 8.6 17H19a2 2 0 0 0 2-1.6L22.5 8H6" />
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <path d="M5 5l14 14M19 5 5 19" />
        </symbol>
        <symbol id="i-chevron-down" viewBox="0 0 24 24">
          <path d="m6 9 6 6 6-6" />
        </symbol>
        <symbol id="i-chevron-left" viewBox="0 0 24 24">
          <path d="m15 6-6 6 6 6" />
        </symbol>
        <symbol id="i-chevron-right" viewBox="0 0 24 24">
          <path d="m9 6 6 6-6 6" />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </symbol>
        <symbol id="i-minus" viewBox="0 0 24 24">
          <path d="M5 12h14" />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="m4 12 5 5L20 6" />
        </symbol>
        <symbol id="i-zap" viewBox="0 0 24 24">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
        </symbol>
        <symbol id="i-eye" viewBox="0 0 24 24">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </symbol>
        <symbol id="i-box" viewBox="0 0 24 24">
          <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
          <path d="M3 8l9 5 9-5M12 13v8" />
        </symbol>
        <symbol id="i-fire" viewBox="0 0 24 24">
          <path d="M12 2c1 4-3 5-3 9a4 4 0 1 0 8 0c0-2-1-3-1-3 1.5 1 3 3 3 6a6 6 0 1 1-12 0c0-5 4-7 5-12Z" />
        </symbol>

        {/* Product icons */}
        <symbol id="p-earbuds" viewBox="0 0 64 64">
          <rect x="6" y="20" width="22" height="34" rx="11" />
          <circle cx="17" cy="20" r="7" />
          <rect x="36" y="20" width="22" height="34" rx="11" />
          <circle cx="47" cy="20" r="7" />
        </symbol>
        <symbol id="p-watch" viewBox="0 0 64 64">
          <rect x="18" y="16" width="28" height="32" rx="8" />
          <path d="M24 16v-6h16v6M24 48v6h16v-6" />
          <path d="M32 26v6l4 3" />
        </symbol>
        <symbol id="p-gun" viewBox="0 0 64 64">
          <circle cx="44" cy="22" r="12" />
          <rect x="14" y="30" width="14" height="26" rx="6" transform="rotate(-28 21 43)" />
        </symbol>
        <symbol id="p-hoodie" viewBox="0 0 64 64">
          <path d="M32 6c-8 0-10 6-10 6L8 18v14h8v24h32V32h8V18l-14-6s-2-6-10-6Z" />
          <path d="M24 12c2 4 4 6 8 6s6-2 8-6" />
        </symbol>
        <symbol id="p-leggings" viewBox="0 0 64 64">
          <path d="M20 6h24l2 24-6 28h-6l-2-26-2 26h-6l-6-28z" />
        </symbol>
        <symbol id="p-tee" viewBox="0 0 64 64">
          <path d="M22 8 8 16l4 10 8-4v32h24V22l8 4 4-10-14-8s-2 4-10 4-10-4-10-4Z" />
        </symbol>
        <symbol id="p-gloves" viewBox="0 0 64 64">
          <path d="M22 30V12a4 4 0 1 1 8 0v14M30 26V10a4 4 0 1 1 8 0v16M38 28V12a4 4 0 1 1 8 0v18M46 32v-8a4 4 0 1 1 8 0v14c0 10-8 18-18 18H26a14 14 0 0 1-14-14v-6l6-4" />
        </symbol>
        <symbol id="p-bottle" viewBox="0 0 64 64">
          <rect x="22" y="4" width="10" height="8" rx="2" />
          <path d="M20 12h14l4 8v32a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V20z" />
          <path d="M16 30h22" />
        </symbol>
      </defs>
    </svg>
  );
}
