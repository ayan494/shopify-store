'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const shownInSessionRef = useRef(false);

  useEffect(() => {
    const shown = sessionStorage.getItem('orenzaExitShown');
    if (shown) {
      shownInSessionRef.current = true;
      return;
    }

    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget && !shownInSessionRef.current) {
        setIsOpen(true);
        sessionStorage.setItem('orenzaExitShown', '1');
        shownInSessionRef.current = true;
      }
    };

    const isTouchDevice = window.matchMedia('(pointer:coarse)').matches;
    if (isTouchDevice && !shownInSessionRef.current) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('orenzaExitShown', '1');
        shownInSessionRef.current = true;
      }, 45000);
      return () => clearTimeout(timer);
    }

    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, []);

  const handleClose = () => setIsOpen(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleClose();
    showToastMessage('You\'re in! Check your inbox for code ORENZA15.');
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} id="exit-overlay">
      <div className="modal-box" style={{ maxWidth: '420px' }}>
        <button className="modal-close" id="exit-close" onClick={handleClose}>
          <svg className="icon">
            <use href="#i-x" />
          </svg>
        </button>
        <div className="exit-box">
          <div className="eicon">
            <svg className="icon">
              <use href="#i-bolt" />
            </svg>
          </div>
          <h3>{'Wait - do not go empty-handed'}</h3>
          <p>Take 15% off your first order. One-time code, expires when you close this.</p>
          <div className="exit-code">ORENZA15</div>
          <form className="exit-form" id="exit-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="you@email.com"
              aria-label="Email address"
            />
            <button type="submit" className="btn btn-primary btn-block">
              Claim 15% Off
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function showToastMessage(msg: string) {
  const host = document.getElementById('toast-host');
  if (!host) return;

  const el = document.createElement('div');
  el.className = 'purchase-toast';
  el.innerHTML = `<div class="pt-icon"><svg class="icon"><use href="#i-check"/></svg></div><div class="pt-text">${msg}</div>`;
  host.appendChild(el);

  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 4200);
}
