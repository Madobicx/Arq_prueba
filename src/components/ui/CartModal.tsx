"use client";
import { useCart } from "@/context/cartContext";
import { X, Plus, Minus, Trash2 } from "lucide-react";

export default function CartModal({ onClose }: { onClose: () => void }) {
  const { cart, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center sm:justify-end z-50 p-4">
      <div
        className="
          bg-white 
          w-full max-w-sm sm:w-[400px]
          rounded-2xl sm:rounded-none
          max-h-[90vh] sm:h-full
          flex flex-col relative shadow-2xl
          overflow-hidden
        "
      >
        {/* Header */}
        <div className="p-6 border-b relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-semibold text-center sm:text-left">
            Tu carrito
          </h2>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center">El carrito está vacío.</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.text}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-medium">{item.text}</p>
                    <p className="text-sm text-gray-600">{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.text, -1)}
                      className="p-1 border rounded hover:bg-gray-200"
                    >
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.text, 1)}
                      className="p-1 border rounded hover:bg-gray-200"
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.text)}
                      className="p-1 border rounded hover:bg-gray-200"
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer fijo */}
        {cart.length > 0 && (
          <div className="p-6 border-t bg-white">
            <button
              className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
              onClick={onClose}
            >
              Continuar al pago
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
