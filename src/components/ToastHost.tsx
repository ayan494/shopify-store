'use client';

import { useEffect, useState } from 'react';
import { PURCHASE_FEED } from '@/data';

export function ToastHost() {
  const [toasts, setToasts] = useState<Array<{ id: number; name: string; city: string; product: string; mins: number }>>([]);

  useEffect(() => {
    const showPurchaseToast = () => {
      const item = PURCHASE_FEED[Math.floor(Math.random() * PURCHASE_FEED.length)];
      const mins = Math.floor(Math.random() * 9) + 1;
      const id = Date.now();

      setToasts((prev) => {
        const newToasts = [
          ...prev,
          { id, name: item.name, city: item.city, product: item.product, mins },
        ].slice(-1);
        return newToasts;
      });

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5200);
    };

    const firstTimer = setTimeout(showPurchaseToast, 4000);
    const interval = setInterval(showPurchaseToast, 11000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div id="toast-host">
      {toasts.map((toast) => (
        <div key={toast.id} className="purchase-toast show">
          <div className="pt-icon">
            <svg className="icon">
              <use href="#i-box" />
            </svg>
          </div>
          <div className="pt-text">
            <strong>
              {toast.name} from {toast.city}
            </strong>{' '}
            just bought {toast.product}
            <div className="pt-time">
              {toast.mins} minute{toast.mins > 1 ? 's' : ''} ago · Verified order
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
