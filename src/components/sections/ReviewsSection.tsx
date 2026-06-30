'use client';

import { useEffect, useRef, useState } from 'react';
import { REVIEWS } from '@/data';
import { starsSVG } from '@/lib/utils';

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reviewsRailRef = useRef<HTMLDivElement>(null);

  const avatarColors = ['#2f6bff', '#5ed1ff', '#37d99b', '#ffb24f', '#ff4f70', '#9a7bff'];

  const handleNext = () => {
    if (reviewsRailRef.current) {
      reviewsRailRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (reviewsRailRef.current) {
      reviewsRailRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>
            <span className="dot"></span> Customer Reviews
          </span>
          <h2>12,400+ athletes can't be wrong</h2>
        </div>
        <div className="reviews-rail" ref={reviewsRailRef} id="reviews-rail">
          {REVIEWS.map((r, i) => (
            <div key={i} className="review-card glass">
              <div className="review-top">
                <div
                  className="avatar"
                  style={{ background: avatarColors[i % avatarColors.length] }}
                >
                  {r.name
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </div>
                <div>
                  <div className="review-name">
                    {r.name}{' '}
                    <span className="badge badge-verified" style={{ marginLeft: '4px' }}>
                      <svg className="icon" style={{ width: '9px', height: '9px' }}>
                        <use href="#i-check" />
                      </svg>
                      Verified
                    </span>
                  </div>
                  <div className="review-loc">{r.loc}</div>
                </div>
              </div>
              <div className="review-stars">
                <div dangerouslySetInnerHTML={{ __html: starsSVG(r.rating) }} />
              </div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-product">Purchased: {r.product}</div>
            </div>
          ))}
        </div>
        <div className="review-controls">
          <button className="rc-btn" id="rev-prev" aria-label="Previous reviews" onClick={handlePrev}>
            <svg className="icon">
              <use href="#i-chevron-left" />
            </svg>
          </button>
          <button className="rc-btn" id="rev-next" aria-label="Next reviews" onClick={handleNext}>
            <svg className="icon">
              <use href="#i-chevron-right" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
