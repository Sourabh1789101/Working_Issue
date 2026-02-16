import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface CartItem {
  _id: string;
  name: string;
  sku: string;
  code?: string;
  price: number;
  description?: string;
  category: string;
  quantity: number;
  material?: string;
  size?: string;
  customization?: string;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = sessionStorage.getItem('store_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const addToCart = useCallback((product: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => 
        item._id === product._id && 
        item.material === product.material && 
        item.size === product.size
      );
      let newItems: CartItem[];
      
      if (existing) {
        newItems = prev.map((item) =>
          item._id === product._id && 
          item.material === product.material && 
          item.size === product.size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...prev, { ...product, quantity }];
      }
      
      sessionStorage.setItem('store_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => {
      const newItems = prev.filter((item) => item._id !== productId);
      sessionStorage.setItem('store_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) return;
    setItems((prev) => {
      const newItems = prev.map((item) =>
        item._id === productId ? { ...item, quantity } : item
      );
      sessionStorage.setItem('store_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    sessionStorage.removeItem('store_cart');
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value: CartContextValue = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
