"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface Product {
  text: string;
  price: string;
  img: string;
  quantity: number;
}

interface CartContextType {
  cart: Product[];
  addToCart: (product: Product) => void;
  updateQuantity: (text: string, amount: number) => void;
  removeFromCart: (text: string) => void; // 👈 nueva función
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.text === product.text);
      if (existing) {
        return prev.map(item =>
          item.text === product.text ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (text: string, amount: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.text === text) {
            const newQuantity = item.quantity + amount;

            if (newQuantity <= 0) return null;

            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter(Boolean) as Product[];
    });
  };

  const removeFromCart = (text: string) => {
    setCart(prev => prev.filter(item => item.text !== text));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
