// components/CatalogSection.tsx
import React, { useState } from 'react';
import { useRouter } from "next/navigation"
import Image from 'next/image';
import QuoteModal from './ModalCotiza';

interface Props {
  lastSectionInfo: any;
  landingInfo: any;
  bg: string;
}

const CatalogSection = ({ bg = "bg-transparent", lastSectionInfo, landingInfo }: Props) => {
  const router = useRouter();
  const selectedSections = lastSectionInfo?.[0]?.catalog_selected_sections?.split(',').map(Number);
  const [isOpen, setIsOpen] = useState(false);

  const collections = landingInfo?.filter((item: any) => selectedSections?.includes(item.id));

const positionClasses = [
  " xl:right-0  xl:-bottom-[22rem]",
  "xl:right-40  xl:-bottom-[26rem]",
  " xl:right-80  xl:-bottom-[30rem]"
];

  const handleQuoteSubmit = (formData: FormData) => {
    // Aquí puedes manejar el envío del formulario
    console.log('Cotización enviada:', {
      nombre: formData.get('nombre'),
      correo: formData.get('correo'),
      telefono: formData.get('telefono'),
      detalles: formData.get('detalles')
    });
    
    // Aquí puedes hacer una petición API, etc.
  };

  return (
    <section
      className={`absolute w-full min-h-screen -top-48 md:top-0 z-30 flex flex-col xl:grid xl:grid-cols-7 items-center justify-center mt-40 gap-5 ${bg}`}
    >

    <div className="relative flex flex-col xl:col-span-3 justify-center xl:items-start w-full mb-20 xl:mb-0">
      {/* Fondo glass con blur */}

      {/* Contenido */}
      <div className="relative z-10 p-8 sm:p-10 md:p-12 lg:p-14 xl:p-16">
        {/* Título con efecto glow */}
        <div className="relative group mb-10">
          <div className="absolute -inset-2 bg-gradient-to-r from-white/15 via-white/8 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <h1 className="relative text-4xl md:text-5xl font-bold text-center xl:text-left xl:font-semibold tracking-tight text-white/95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
            {lastSectionInfo?.[0].catalog_title}
          </h1>
        </div>
        
        {/* Descripción con glass card interna */}
        <div className="relative group mb-8">
          {/* Fondo glass interno */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/15 shadow-[0_4px_24px_rgba(0,0,0,0.2)]"></div>
          
          {/* Borde glow en hover */}
          <div className="absolute -inset-[1px] bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
          
          {/* <p className="relative z-10 text-xs sm:text-md md:text-[1.5vw]/8 text-justify text-gray-500/50 font-medium p-6 sm:p-7 md:p-8 drop-shadow-xl/50">
            {lastSectionInfo?.[0].catalog_description}
          </p> */}

          <p
      className="relative z-10 text-sm md:text-[2.7vw]/8 lg:text-[1.5vw]/8 leading-relaxed text-black/40
                p-6 sm:p-7 md:p-8 text-justify [text-justify:inter-word]
                break-words [hyphens:auto] text-pretty drop-shadow-xl/50"
      lang="en"
    >
      {lastSectionInfo?.[0].catalog_description }
    </p>
        </div>
        
        {/* Botón Liquid Glass */}
        <div className="flex items-center justify-center w-full">
          <button
            onClick={() => setIsOpen(true)}
            className="group relative px-10 py-4 sm:px-12 sm:py-5 md:px-[2vw] md:py-2 text-xl sm:text-2xl font-semibold rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95
            bg-white/15 backdrop-blur-2xl border border-white/30 hover:bg-white/25 hover:border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_12px_48px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.3)] text-white"
          >
            {/* Capa de brillo animado */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></span>
            
            {/* Brillo superior */}
            <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70"></span>
            
            {/* Línea animada inferior (underline) */}
            <span className="absolute bottom-2 left-1/2 h-[2px] w-0 bg-white/80 transition-all duration-300 transform -translate-x-1/2 group-hover:w-3/4 shadow-[0_0_8px_rgba(255,255,255,0.6)]"></span>
            
            <span className="relative z-10 drop-shadow-lg">Start Your Design Experience</span>
          </button>
        </div>
      </div>
    </div>

      {/* MODAL REUTILIZABLE */}
      <QuoteModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        onSubmit={handleQuoteSubmit}
      />

      {/* Tus imágenes */}
      <div className="xl:relative flex flex-row xl:flex-row xl:col-span-4 gap-4 landscape:gap-10 sm:gap-10 xl:gap-20 xl:-mt-10 w-full max-w-8xl justify-center items-center landscape:scale-90">
        {collections?.map((collection: any, index: number) => (
          <div
            key={collection.title}
            className={`relative xl:absolute ${positionClasses[index]} hover:scale-150 hover:z-30 xl:hover:z-30 xl:hover:scale-110
        transition duration-700 ease-in-out rounded-r-lg xl:rounded-xl overflow-hidden xl:border-0 -rotate-3 skew-y-3 xl:skew-y-0 xl:rotate-0
        shadow-[-35px_35px_35px_rgba(0,0,0,0.25)]
        max-lg:landscape:max-h-[120vh] max-lg:landscape:w-auto`}
          >
            <Image
              src={collection.imageUrl}
              alt={collection.title}
              height={900}
              width={500}
              className="w-[26vw] h-[17vh] sm:w-[18vh] sm:h-[23vh] max-lg:landscape:h-[300px] max-lg:landscape:w-[30vw] lg:w-[24vw] lg:h-[40vh] xl:w-[30vw] xl:h-[90vh] object-cover object-center"
            />

            <div className="absolute inset-0 flex flex-col justify-end items-center text-white text-center p-1 landscape:p-2 md:p-6 bg-black/40 rounded-r-lg xl:rounded-xl">
              <div className='flex flex-col justify-center font-italiana items-end w-full'>
                <p className="md:mb-4 text-right text-[10px] max-sm:landscape:text-xs md:text-[2vw] xl:text-3xl text-white/80 w-full md:max-w-[80%]">
                  {collection.subtitle}
                </p>
                <h2 className="text-lg max-sm:landscape:text-xl md:text-[4vw] text-right xl:text-7xl font-semibold drop-shadow-lg">
                  {collection.title}
                </h2>
                <p className="md:mt-4 text-right text-[8px] max-sm:landscape:text-[10px] md:text-[1vw] xl:text-2xl text-white/80 w-full md:max-w-[80%]">
                  {collection.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CatalogSection;