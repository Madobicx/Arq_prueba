"use client";

import { CartProvider } from "@/context/cartContext";
import { ToastContainer } from "react-toastify";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ToastContainer />
      {children}
    </CartProvider>
  );
}