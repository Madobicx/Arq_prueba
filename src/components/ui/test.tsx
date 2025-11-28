'use client';

import React, { useState } from "react";
import QuoteModal from './ModalCotiza';

interface Props {
  lastSectionInfo?: any;
}

export default function Cotizacion({ lastSectionInfo }: Props) {   
  const [isModalOpen, setIsModalOpen] = useState(false);
  const selectedSections = lastSectionInfo?.[0]?.catalog_selected_sections?.split(',').map(Number);

  const handleQuoteSubmit = (formData: FormData) => {
    console.log('Cotización enviada:', {
      nombre: formData.get('nombre'),
      correo: formData.get('correo'),
      telefono: formData.get('telefono'),
      detalles: formData.get('detalles')
    });
    
    // Aquí puedes agregar lógica adicional como:
    // - Enviar a una API
    // - Mostrar notificación de éxito
    // - Redirigir a otra página
  };

  return (
    <>
      <div className="absolute top-0 w-full flex flex-col gap-10 justify-center items-center p-8">
        <h1 className="text-6xl text-black text-center">
          {lastSectionInfo?.[0]?.catalog_title || "Título del Catálogo"}
        </h1>
        
        <p className="text-2xl text-black text-center max-w-4xl">
          {lastSectionInfo?.[0]?.catalog_description || "Esta es una descripción de prueba del catálogo para probar el manager cambiando estas secciones automáticamente como debería ser."}
        </p>

        {/* Botón principal */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-6 px-8 py-4 bg-black text-white text-xl font-semibold rounded-lg hover:bg-gray-800 transition duration-300 ease-in-out transform hover:scale-105"
        >
          Solicitar Cotización
        </button>

        {/* Botón alternativo con efecto underline */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-black text-2xl relative before:absolute before:bottom-0 before:left-1/2 before:h-[2px] before:w-0 before:bg-black before:transition-all before:duration-300 before:transform before:-translate-x-1/2 hover:before:w-full"
        >
          Cotizar Ahora
        </button>
      </div>

      {/* Modal Reutilizable */}
      <QuoteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleQuoteSubmit}
      />
    </>
  );
}