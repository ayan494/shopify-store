'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { starsSVG, money } from '@/lib/utils';

export function QuickViewModal() {
  const { quickViewProductId, closeQuickView, getProduct, addToCart, openCart } = useApp();
  const [qvQty, setQvQty] = useState(1);

  const product = quickViewProductId ? getProduct(quickViewProductId) : null;
  const off = product && product.was ? Math.round((1 - product.price / product.was) * 100) : null;

  useEffect(() => {
    setQvQty(1);
  }, [quickViewProductId]);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product.id, qvQty);
    closeQuickView();
    openCart();
  };

  return (
    <div className={`modal-overlay ${quickViewProductId ? 'open' : ''}`} id="qv-overlay">
      <div className="modal-box" id="qv-box">
        <button className="modal-close" id="qv-close" onClick={closeQuickView}>
          <svg className="icon">
            <use href="#i-x" />
          </svg>
        </button>
        <div className="qv-grid" id="qv-content">
          <div className="qv-media">
            <svg className="icon">
              <use href={`#${product.icon}`} />
            </svg>
          </div>
          <div className="qv-info">
            <span className="pcard-cat">{product.cat}</span>
            <h3>{product.name}</h3>
            <div className="pcard-rating">
              <div dangerouslySetInnerHTML={{ __html: starsSVG(product.rating) }} />
              <span>
                {product.rating} ({product.reviews.toLocaleString()})
              </span>
            </div>
            <div className="pcard-price-row">
              <span className="price-now mono" style={{ fontSize: '22px' }}>
                {money(product.price)}
              </span>
              {product.was && (
                <>
                  <span className="price-was mono">{money(product.was)}</span>
                  <span className="price-off">-{off}%</span>
                </>
              )}
            </div>
            <p className="desc">
              {product.desc || 'Premium Orenza craftsmanship — luxury redefined for the discerning.'}
            </p>
            <div className="qv-qty">
              <button onClick={() => setQvQty(Math.max(1, qvQty - 1))}>
                <svg className="icon">
                  <use href="#i-minus" />
                </svg>
              </button>
              <span className="mono" id="qv-qty-val">
                {qvQty}
              </span>
              <button onClick={() => setQvQty(qvQty + 1)}>
                <svg className="icon">
                  <use href="#i-plus" />
                </svg>
              </button>
            </div>
            <button className="btn btn-primary btn-block" id="qv-add" onClick={handleAdd}>
              <svg className="icon">
                <use href="#i-cart" />
              </svg>
              Add to Cart
            </button>
            <div className="secure-line" style={{ marginTop: '14px' }}>
              <svg className="icon">
                <use href="#i-shield" />
              </svg>
              Secure checkout · 30-day returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
