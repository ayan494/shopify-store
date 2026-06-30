'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { isCartOpen, openCart, closeCart, cartCount } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header id="site-header" className={isScrolled ? 'scrolled' : ''}>
        <div className="container nav-row">
          <a href="#hero" className="logo" aria-label="Orenza home">
            <img src="/logo-full.svg" alt="Orenza" className="brand-logo brand-logo-header" />
          </a>
          <nav className="nav-links">
            <a href="#featured">Shop</a>
            <a href="#bestsellers">Best Sellers</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">
              <svg className="icon">
                <use href="#i-search" />
              </svg>
            </button>
            <button
              className="icon-btn"
              aria-label="Open cart"
              id="cart-open-btn"
              onClick={openCart}
            >
              <svg className="icon">
                <use href="#i-cart" />
              </svg>
              <span className="cart-count mono" id="cart-count">
                {cartCount()}
              </span>
            </button>
            <button
              className="icon-btn hamburger"
              aria-label="Open menu"
              id="menu-open-btn"
              onClick={() => setMobileNavOpen(true)}
            >
              <svg className="icon">
                <use href="#i-menu" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <div
        id="mobile-nav"
        className={mobileNavOpen ? 'open' : ''}
        role="dialog"
        aria-label="Mobile navigation"
      >
        <div
          className="scrim"
          id="mobile-scrim"
          onClick={() => setMobileNavOpen(false)}
        />
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
            <button
              className="icon-btn"
              id="menu-close-btn"
              aria-label="Close menu"
              onClick={() => setMobileNavOpen(false)}
            >
              <svg className="icon">
                <use href="#i-x" />
              </svg>
            </button>
          </div>
          <a
            href="#featured"
            className="mnav-link"
            onClick={() => setMobileNavOpen(false)}
          >
            Shop
          </a>
          <a
            href="#bestsellers"
            className="mnav-link"
            onClick={() => setMobileNavOpen(false)}
          >
            Best Sellers
          </a>
          <a
            href="#reviews"
            className="mnav-link"
            onClick={() => setMobileNavOpen(false)}
          >
            Reviews
          </a>
          <a
            href="#faq"
            className="mnav-link"
            onClick={() => setMobileNavOpen(false)}
          >
            FAQ
          </a>
          <a
            href="#"
            className="mnav-link"
            style={{ borderBottom: 'none' }}
            onClick={() => setMobileNavOpen(false)}
          >
            Account
          </a>
        </div>
      </div>
    </>
  );
}
