/* eslint-disable react-refresh/only-export-components -- provider + hook memang satu berkas */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '../lib/data';

export interface CartItem {
  product: Product;
  qty: number;
}

export interface LastOrder {
  orderNumber: string;
  total: number;
  method: 'antar' | 'ambil';
  createdAt: string;
  items: Array<{ name: string; qty: number }>;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  toast: string | null;
  lastOrder: LastOrder | null;
  addItem: (product: Product, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  showToast: (message: string, options?: { silent?: boolean }) => void;
  saveOrder: (order: LastOrder, options?: { keepCart?: boolean }) => void;
}

const CART_STORAGE_KEY = 'kirana-cart-v1';
const ORDER_STORAGE_KEY = 'kirana-last-order-v1';

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item?.product?.id && typeof item.qty === 'number' && item.qty > 0);
  } catch {
    return [];
  }
}

function readLastOrder(): LastOrder | null {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LastOrder) : null;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Lazy init supaya keranjang pulih setelah reload / pindah app di ponsel.
  const [items, setItems] = useState<CartItem[]>(() => readCart());
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(() => readLastOrder());

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage penuh / mode privat — abaikan, keranjang tetap jalan di sesi ini
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (message: string, options?: { silent?: boolean }) => {
      setToast(message);
      if (!options?.silent) setIsOpen(true);
    },
    [],
  );

  const addItem = useCallback(
    (product: Product, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id ? { ...item, qty: item.qty + qty } : item,
          );
        }
        return [...prev, { product, qty }];
      });
      showToast(`${product.name} ditambahkan ke keranjang`);
    },
    [showToast],
  );

  const updateQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((item) => item.product.id !== id)
        : prev.map((item) => (item.product.id === id ? { ...item, qty } : item)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const saveOrder = useCallback((order: LastOrder, options?: { keepCart?: boolean }) => {
    setLastOrder(order);
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // abaikan
    }
    if (!options?.keepCart) setItems([]);
  }, []);

  const count = useMemo(() => items.reduce((total, item) => total + item.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.qty * item.product.price, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      subtotal,
      isOpen,
      toast,
      lastOrder,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      showToast,
      saveOrder,
    }),
    [
      items,
      count,
      subtotal,
      isOpen,
      toast,
      lastOrder,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      showToast,
      saveOrder,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart harus digunakan di dalam CartProvider');
  }
  return context;
}
