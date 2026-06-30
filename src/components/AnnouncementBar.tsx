'use client';

import { useEffect, useState } from 'react';

export function AnnouncementBar() {
  const [time, setTime] = useState('14:00:00');

  useEffect(() => {
    let remaining = 14 * 3600;
    const hours = 14;

    function tick() {
      const h = Math.floor(remaining / 3600)
        .toString()
        .padStart(2, '0');
      const m = Math.floor((remaining % 3600) / 60)
        .toString()
        .padStart(2, '0');
      const s = Math.floor(remaining % 60)
        .toString()
        .padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
      remaining = remaining > 0 ? remaining - 1 : hours * 3600;
    }

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="annbar">
      <svg className="icon" style={{ width: '13px', height: '13px' }}>
        <use href="#i-zap" />
      </svg>
      <span>SUMMER SURGE — UP TO 40% OFF SITEWIDE</span>
      <span className="sep">·</span>
      <span className="clock">{time}</span>
      <span className="sep">·</span>
      <span>FREE SHIPPING $75+</span>
    </div>
  );
}
