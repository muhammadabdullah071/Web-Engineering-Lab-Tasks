import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);
const CART_KEY = 'northstar-cart';
const ORDERS_KEY = 'northstar-orders';

function readStoredValue(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredValue(CART_KEY, []));
  const [orders, setOrders] = useState(() => readStoredValue(ORDERS_KEY, []));

  function saveItems(nextItems) {
    window.localStorage.setItem(CART_KEY, JSON.stringify(nextItems));
    setItems(nextItems);
  }

  function addToCart(product) {
    const existing = items.find((item) => item.id === product.id);
    const nextItems = existing
      ? items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...items, { ...product, quantity: 1 }];
    saveItems(nextItems);
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      saveItems(items.filter((item) => item.id !== productId));
      return;
    }
    saveItems(
      items.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  }

  function removeFromCart(productId) {
    saveItems(items.filter((item) => item.id !== productId));
  }

  function placeOrder() {
    if (items.length === 0) throw new Error('Your cart is empty.');
    const subtotal = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
    const order = {
      id: `NS-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      shipping: subtotal >= 100 ? 0 : 8.95,
      total: subtotal + (subtotal >= 100 ? 0 : 8.95),
      status: 'Confirmed',
    };
    const nextOrders = [order, ...orders];
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders));
    setOrders(nextOrders);
    saveItems([]);
    return order;
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(
    () => ({
      items,
      orders,
      itemCount,
      addToCart,
      updateQuantity,
      removeFromCart,
      placeOrder,
    }),
    [items, orders, itemCount],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider.');
  return context;
}
