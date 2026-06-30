'use client';

import { Product } from '@/types';
import { BADGE_META } from '@/data';
import { starsSVG, money } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import { useEffect, useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product: p }: ProductCardProps) {
  const { addToCart, openQuickView, openCart } = useApp();
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : null;
  const lowStock = p.stock <= 10;
  const [isAdded, setIsAdded] = useState(false);

  const handleAddCart = () => {
    addToCart(p.id, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
    openCart();
  };

  return (
    <article className="pcard" data-id={p.id} data-cat={p.cat}>
      <div className="pcard-media">
        <svg className="icon">
          <use href={`#${p.icon}`} />
        </svg>
        <div className="pcard-badges">
          {p.badges.map((b) => (
            <span key={b} className={`badge ${BADGE_META[b].cls}`}>
              {BADGE_META[b].label}
            </span>
          ))}
        </div>
        <div className="pcard-quick">
          <button className="qv-btn" onClick={() => openQuickView(p.id)}>
            <svg className="icon">
              <use href="#i-eye" />
            </svg>
            Quick View
          </button>
        </div>
      </div>
      <div className="pcard-body">
        <span className="pcard-cat">{p.cat}</span>
        <h3 className="pcard-name">{p.name}</h3>
        <div className="pcard-rating">
          <div dangerouslySetInnerHTML={{ __html: starsSVG(p.rating) }} />
          <span>
            {p.rating} ({p.reviews.toLocaleString()})
          </span>
        </div>
        <div className="pcard-price-row">
          <span className="price-now mono">{money(p.price)}</span>
          {p.was && (
            <>
              <span className="price-was mono">{money(p.was)}</span>
              <span className="price-off">-{off}%</span>
            </>
          )}
        </div>
        {lowStock && (
          <div className="stock-line">
            <svg className="icon">
              <use href="#i-fire" />
            </svg>
            Only {p.stock} left in stock
          </div>
        )}
        <div className="pcard-actions">
          <button
            className={`add-cart-btn ${isAdded ? 'added' : ''}`}
            onClick={handleAddCart}
          >
            <svg className="icon">
              <use href={isAdded ? '#i-check' : '#i-cart'} />
            </svg>
            {isAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
