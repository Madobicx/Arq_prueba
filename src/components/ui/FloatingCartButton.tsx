"use client";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/cartContext";
import { useState } from "react";
import CartModal from "./CartModal";

export default function FloatingCartButton() {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          fixed right-6 top-1/2 -translate-y-1/2 
          z-50 bg-black text-white p-4 rounded-full 
          shadow-lg hover:bg-gray-800 
          transition-transform hover:scale-105
        "
      >
        <ShoppingCart size={28} />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {count}
          </span>
        )}
      </button>

      {open && <CartModal onClose={() => setOpen(false)} />}
    </>
  );
}
