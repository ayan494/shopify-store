'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItem {
  target: number;
  decimal?: number;
  unit: string;
  label: string;
}

const stats: StatItem[] = [
  { target: 482000, unit: '+', label: 'Orders shipped' },
  { target: 128400, unit: '+', label: 'Happy athletes' },
  { target: 4.9, decimal: 1, unit: '/5', label: 'Average rating' },
  { target: 34, unit: '+', label: 'Countries shipped to' },
];

function CountUpNumber({ target, decimal = 0 }: { target: number; decimal?: number }) {
  const [value, setValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    const element = document.querySelector('[data-observe]');
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;

          const divisor = decimal ? Math.pow(10, decimal) : 1;
          const finalVal = target / divisor;
          const dur = 1600;
          const start = performance.now();

          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = finalVal * eased;
            setValue(
              decimal
                ? Math.round(val * Math.pow(10, decimal)) / Math.pow(10, decimal)
                : Math.floor(val)
            );
            if (p < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, decimal]);

  return <span>{decimal ? value.toFixed(decimal) : value.toLocaleString()}</span>;
}

export function StatsSection() {
  return (
    <section className="stats-band section">
      <div className="container">
        <div className="stats-grid reveal-stagger" data-observe>
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="stat-num">
                <CountUpNumber target={stat.target} decimal={stat.decimal} />
                <span className="unit">{stat.unit}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
