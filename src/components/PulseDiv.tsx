'use client';

import React from 'react';

export function PulseDiv() {
  return (
    <div className="pulse-divider" aria-hidden="true">
      <svg viewBox="0 0 400 48" preserveAspectRatio="none">
        <polyline
          points="0,24 40,24 55,6 70,42 85,24 160,24 175,10 190,38 205,24 280,24 295,6 310,42 325,24 400,24"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export default PulseDiv;
