'use client';

import { useEffect, useState } from 'react';

export function Loader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div id="loader" aria-hidden="true">
      <div className="mark">
        <img src="/logo-icon.svg" alt="Orenza" style={{ width: '28px', height: '28px' }} />
        <span style={{ marginLeft: '8px', fontWeight: 600, fontSize: '18px' }}>Orenza</span>
      </div>
      <svg viewBox="0 0 200 30" preserveAspectRatio="none">
        <polyline
          className="line"
          points="0,15 30,15 40,4 50,26 60,15 90,15 100,8 110,22 120,15 200,15"
          fill="none"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
