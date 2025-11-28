'use client';

import React, { useEffect, useState } from 'react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: FormData) => void;
}

export default function QuoteModal({ isOpen, onClose, onSubmit }: QuoteModalProps) {
  const [isLandscape, setIsLandscape] = useState(false);

  // Detectar orientación landscape
  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    };
    
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    return () => window.removeEventListener('resize', checkOrientation);
  }, []);

  // Bloquear scroll cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (onSubmit) {
      onSubmit(formData);
    } else {
      // Comportamiento por defecto
      console.log({
        nombre: formData.get('nombre'),
        correo: formData.get('correo'),
        telefono: formData.get('telefono'),
        detalles: formData.get('detalles')
      });
      alert('Cotización enviada correctamente');
    }
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-[9999] bg-black bg-opacity-50 p-4"
      onClick={onClose}
    >
      <div 
        className={`bg-white text-black rounded-lg shadow-lg w-[90%] md:w-[40%] max-w-2xl relative animate-fadeIn
          ${isLandscape 
            ? 'landscape:w-[85%] landscape:max-h-[85vh] landscape:overflow-y-auto landscape:p-4' 
            : 'p-8'
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className={`absolute top-3 right-3 text-black hover:text-gray-700 text-2xl font-bold transition z-10
            ${isLandscape ? 'landscape:text-xl landscape:top-2 landscape:right-2' : ''}`}
          aria-label="Cerrar modal"
          type="button"
        >
          ✕
        </button>
        
        <h2 className={`text-2xl font-semibold mb-6
          ${isLandscape ? 'landscape:text-xl landscape:mb-3' : ''}`}>
          Solicitar Cotización
        </h2>
        
        <form onSubmit={handleSubmit} className={`flex flex-col gap-4
          ${isLandscape ? 'landscape:gap-2' : ''}`}>
          
          {/* Grid en landscape para campos más compactos */}
          <div className={isLandscape ? 'landscape:grid landscape:grid-cols-2 landscape:gap-2' : 'flex flex-col gap-4'}>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              className={`border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400
                ${isLandscape ? 'landscape:py-2 landscape:px-3 landscape:text-sm' : ''}`}
              required
            />
            <input
              type="email"
              name="correo"
              placeholder="Correo electrónico"
              className={`border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400
                ${isLandscape ? 'landscape:py-2 landscape:px-3 landscape:text-sm' : ''}`}
              required
            />
          </div>

          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            className={`border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400
              ${isLandscape ? 'landscape:py-2 landscape:px-3 landscape:text-sm' : ''}`}
          />
          
          <textarea
            name="detalles"
            placeholder="Detalles de tu solicitud"
            className={`border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none
              ${isLandscape ? 'landscape:py-2 landscape:px-3 landscape:text-sm landscape:rows-2' : ''}`}
            rows={isLandscape ? 2 : 4}
          />
          
          <button
            type="submit"
            className={`bg-gray-800 text-white px-4 py-3 rounded-md hover:bg-black transition duration-300 ease-in-out font-semibold
              ${isLandscape ? 'landscape:py-2 landscape:text-sm landscape:mt-1' : ''}`}
          >
            Enviar Solicitud
          </button>
        </form>
      </div>
    </div>
  );
}