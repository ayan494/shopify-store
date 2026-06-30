'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { money } from '@/lib/utils';

export function StickyAddToCart() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { addToCart, openCart } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      if (isDismissed) return;

      const heroSection = document.getElementById('hero');
      const footer = document.querySelector('footer');

      if (!heroSection || !footer) return;

      const heroBottom = heroSection.getBoundingClientRect().bottom;
      const footerTop = footer.getBoundingClientRect().top;
      const shouldShow = heroBottom < 0 && footerTop > window.innerHeight;

      setIsVisible(shouldShow);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleAdd = () => {
    addToCart('earbuds', 1);
    openCart();
  };

  const handleClose = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <div id="sticky-atc" className={isVisible ? 'show' : ''}>
      <div className="container sticky-inner">
        <div className="sticky-thumb">
          <svg className="icon">
            <use href="#p-earbuds" />
          </svg>
        </div>
        <div className="sticky-info">
          <div className="name">Orenza Aria Earbuds Pro</div>
          <div className="price">
            $179.00{' '}
            <span style={{ color: 'var(--slate-dim)', textDecoration: 'line-through', fontSize: '11px' }}>
              $219
            </span>
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleAdd}>
          Add to Cart
        </button>
        <button
          className="sticky-close"
          id="sticky-close-btn"
          aria-label="Dismiss"
          onClick={handleClose}
        >
          <svg className="icon" style={{ width: '16px', height: '16px' }}>
            <use href="#i-x" />
          </svg>
        </button>
      </div>
    </div>
  );
}
