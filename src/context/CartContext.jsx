import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(
      (item) => item.id === product.id && item.selectedFormat === product.selectedFormat
    );
    if (!existing) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (productId, format) => {
    setCart(cart.filter(
      (item) => !(item.id === productId && item.selectedFormat === format)
    ));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);