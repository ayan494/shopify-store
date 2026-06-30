'use client';

import { FREE_SHIP_THRESHOLD } from '@/data';
import { useApp } from '@/context/AppContext';
import { money } from '@/lib/utils';

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    changeQty,
    getProduct,
    cartSubtotal,
    isCartOpen,
    closeCart,
  } = useApp();

  const subtotal = cartSubtotal();
  const shippingRemaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
  const shippingPct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);

  return (
    <>
      <div
        id="cart-overlay"
        className={isCartOpen ? 'open' : ''}
        onClick={closeCart}
      />
      <aside
        id="cart-drawer"
        className={isCartOpen ? 'open' : ''}
        aria-label="Shopping cart"
      >
        <div className="cart-head">
          <h3>
            <svg className="icon">
              <use href="#i-cart" />
            </svg>
            Your Cart
          </h3>
          <button
            className="icon-btn"
            id="cart-close-btn"
            aria-label="Close cart"
            onClick={closeCart}
          >
            <svg className="icon">
              <use href="#i-x" />
            </svg>
          </button>
        </div>
        <div className="shipping-progress-wrap">
          <div className="shipping-msg" id="shipping-msg">
            {subtotal >= FREE_SHIP_THRESHOLD ? (
              <>
                <svg className="icon">
                  <use href="#i-check" />
                </svg>
                {'You have unlocked free shipping!'}
              </>
            ) : (
              <>
                <svg className="icon">
                  <use href="#i-truck" />
                </svg>
                Add {money(shippingRemaining)} more for free shipping
              </>
            )}
          </div>
          <div className="shipping-track">
            <div
              className="shipping-fill"
              id="shipping-fill"
              style={{ width: `${shippingPct}%` }}
            />
          </div>
        </div>
        <div className="cart-items" id="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <svg className="icon">
                <use href="#i-cart" />
              </svg>
              <p>
                Your cart is empty.
                <br />
                Time to fix that.
              </p>
            </div>
          ) : (
            cart.map((line) => {
              const product = getProduct(line.id);
              if (!product) return null;

              return (
                <div key={product.id} className="cart-line" data-id={product.id}>
                  <div className="thumb">
                    <svg className="icon">
                      <use href={`#${product.icon}`} />
                    </svg>
                  </div>
                  <div className="cart-line-info">
                    <span className="name">{product.name}</span>
                    <span className="price mono">{money(product.price)}</span>
                    <div className="qty-row">
                      <button
                        className="qty-btn"
                        onClick={() => changeQty(product.id, -1)}
                      >
                        <svg className="icon">
                          <use href="#i-minus" />
                        </svg>
                      </button>
                      <span className="qty-val mono">{line.qty}</span>
                      <button
                        className="qty-btn"
                        onClick={() => changeQty(product.id, 1)}
                      >
                        <svg className="icon">
                          <use href="#i-plus" />
                        </svg>
                      </button>
                      <button
                        className="remove-line"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="cart-foot">
          <div className="cart-subtotal">
            <span>Subtotal</span>
            <span className="val mono" id="cart-subtotal">
              {money(subtotal)}
            </span>
          </div>
          <button
            className="btn btn-primary btn-block"
            id="checkout-btn"
            onClick={() => alert('This is a demo store - checkout is not wired to a real payment processor.')}
          >
            Secure Checkout{' '}
            <svg className="icon" style={{ width: '14px', height: '14px' }}>
              <use href="#i-lock" />
            </svg>
          </button>
          <div className="secure-line" style={{ justifyContent: 'center' }}>
            <svg className="icon">
              <use href="#i-shield" />
            </svg>
            256-bit encrypted - 30-day returns
          </div>
        </div>
      </aside>
    </>
  );
}
