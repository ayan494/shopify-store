'use client';

import { createContext, useContext, ReactNode, useState, useCallback } from 'react';
import { CartItem, Product } from '@/types';
import { PRODUCTS } from '@/data';

interface AppContextType {
  cart: CartItem[];
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  changeQty: (id: string, delta: number) => void;
  getProduct: (id: string) => Product | undefined;
  cartCount: () => number;
  cartSubtotal: () => number;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  quickViewProductId: string | null;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;

  isExitIntentShown: boolean;
  showExitIntent: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [isExitIntentShown, setIsExitIntentShown] = useState(false);

  const getProduct = useCallback((id: string) => {
    return PRODUCTS.find((p) => p.id === id);
  }, []);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((prevCart) => {
      const line = prevCart.find((l) => l.id === id);
      if (line) {
        return prevCart.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
      } else {
        return [...prevCart, { id, qty }];
      }
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prevCart) => prevCart.filter((l) => l.id !== id));
  }, []);

  const changeQty = useCallback((id: string, delta: number) => {
    setCart((prevCart) => {
      const updated = prevCart.map((l) =>
        l.id === id ? { ...l, qty: l.qty + delta } : l
      );
      return updated.filter((l) => l.qty > 0);
    });
  }, []);

  const cartCount = useCallback(() => {
    return cart.reduce((n, l) => n + l.qty, 0);
  }, [cart]);

  const cartSubtotal = useCallback(() => {
    return cart.reduce((sum, l) => {
      const product = getProduct(l.id);
      return sum + (product?.price || 0) * l.qty;
    }, 0);
  }, [cart, getProduct]);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        changeQty,
        getProduct,
        cartCount,
        cartSubtotal,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        quickViewProductId,
        openQuickView: (id: string) => setQuickViewProductId(id),
        closeQuickView: () => setQuickViewProductId(null),
        isExitIntentShown,
        showExitIntent: () => setIsExitIntentShown(true),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
