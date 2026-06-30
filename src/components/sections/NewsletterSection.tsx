'use client';

import { FormEvent, useState } from 'react';

export function NewsletterSection() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowSuccess(true);
    e.currentTarget.reset();
  };

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="newsletter-card reveal">
          <span className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>
            <span className="dot"></span> Join the list
          </span>
          <h2>Get 10% off your first order</h2>
          <p>Early access to drops, athlete-only restocks, and zero spam. Unsubscribe anytime.</p>
          <form className="newsletter-form" id="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="you@email.com"
              aria-label="Email address"
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
          <p className="newsletter-fine">
            By subscribing you agree to receive curated updates and exclusive offers from Orenza.
          </p>
          {showSuccess && (
            <p className="newsletter-success" id="newsletter-success">
              <svg className="icon" style={{ width: '14px', height: '14px', display: 'inline', verticalAlign: '-2px' }}>
                <use href="#i-check" />
              </svg>{' '}
              You're in — check your inbox for your code.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
