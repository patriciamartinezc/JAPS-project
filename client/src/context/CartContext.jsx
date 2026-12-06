// client/src/context/CartContext.jsx
// The shopping cart of Practice 1 (public/js/japs-cart.js), now as React state.
// It is still kept in localStorage, so it survives a reload. Prices are stored
// in cents (integers) to avoid floating-point errors, like before.
import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "japs-cart";
const MAX_QUANTITY = 10;

const CartContext = createContext(null);

function readCart() {
  try {
    const items = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart); // the function runs only once
  const [message, setMessage] = useState("");   // the toast text ("... added to your cart")

  // useEffect: every time the items change, save them.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* the cart still works for as long as the tab is open */
    }
  }, [items]);

  // The toast disappears by itself after a short pause.
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2600);
    return () => window.clearTimeout(timer); // cleanup: a new message restarts the timer
  }, [message]);

  function addItem(garment) {
    const existing = items.find((item) => item.name === garment.name);
    if (existing && existing.quantity >= MAX_QUANTITY) {
      setMessage(`You can add at most ${MAX_QUANTITY} of the same item.`);
      return;
    }
    setItems(
      existing
        ? items.map((item) => (item.name === garment.name ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { name: garment.name, price: Math.round(garment.price * 100), image: garment.image || "", quantity: 1 }]
    );
    setMessage(`${garment.name} added to your cart.`);
  }

  function changeQuantity(name, step) {
    const item = items.find((i) => i.name === name);
    if (!item) return;
    if (step > 0 && item.quantity >= MAX_QUANTITY) {
      setMessage(`You can add at most ${MAX_QUANTITY} of the same item.`);
      return;
    }
    const quantity = item.quantity + step;
    // stepping below one removes the garment instead of leaving a zero row
    setItems(
      quantity < 1
        ? items.filter((i) => i.name !== name)
        : items.map((i) => (i.name === name ? { ...i, quantity } : i))
    );
  }

  function removeItem(name) {
    setItems(items.filter((item) => item.name !== name));
    setMessage(`${name} removed from your cart.`);
  }

  function emptyCart() {
    setItems([]);
    setMessage("Your cart is empty.");
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCents = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = { items, count, totalCents, message, setMessage, addItem, changeQuantity, removeItem, emptyCart };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

// 12000 cents -> "120 €" ; 9850 -> "98,50 €" (a non-breaking space before the euro sign)
export function formatPrice(cents) {
  const euros = cents / 100;
  const text = euros.toLocaleString("es-ES", {
    minimumFractionDigits: euros % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${text} €`;
}
