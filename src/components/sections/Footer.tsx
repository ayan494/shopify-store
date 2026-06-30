'use client';

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" className="logo">
              <img src="/logo-full.svg" alt="Orenza" className="brand-logo brand-logo-footer" />
            </a>
            <p>
              Luxury performance tech and lifestyle essentials engineered for those who demand excellence.
            </p>
            <div className="footer-social">
              <a href="#" className="social-circle" aria-label="Instagram">
                IG
              </a>
              <a href="#" className="social-circle" aria-label="X / Twitter">
                X
              </a>
              <a href="#" className="social-circle" aria-label="TikTok">
                TT
              </a>
              <a href="#" className="social-circle" aria-label="YouTube">
                YT
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <a href="#">Audio</a>
            <a href="#">Wearables</a>
            <a href="#">Recovery</a>
            <a href="#">Apparel</a>
            <a href="#">New Arrivals</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Track Order</a>
            <a href="#">Shipping & Returns</a>
            <a href="#faq">FAQ</a>
            <a href="#">Size Guide</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Orenza</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Sustainability</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyright 2026 Orenza Luxury. All rights reserved.</p>
          <div className="secure-line">
            <svg className="icon">
              <use href="#i-shield" />
            </svg>
            256-bit SSL secured checkout
          </div>
          <div className="pay-icons">
            <span className="pay-icon">VISA</span>
            <span className="pay-icon">MC</span>
            <span className="pay-icon">AMEX</span>
            <span className="pay-icon">PAYPAL</span>
            <span className="pay-icon">PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
