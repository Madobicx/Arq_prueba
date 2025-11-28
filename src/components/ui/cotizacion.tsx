"use client"

import type React from "react"
import { useState } from "react"
import QuoteModal from "./ModalCotiza"
import { useEffect } from "react"

interface Props {
  lastSectionInfo?: any
}

export default function Cotizacion({ lastSectionInfo }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLandscape, setIsLandscape] = useState(false)

  const selectedSections = lastSectionInfo?.[0]?.catalog_selected_sections?.split(",").map(Number)

  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024)
    }

    checkOrientation()
    window.addEventListener("resize", checkOrientation)
    return () => window.removeEventListener("resize", checkOrientation)
  }, [])

  // console.log("Component rendered")
  // console.log("selectedSections:", selectedSections)
  // console.log("Modal state:", isModalOpen)

  const handleQuoteSubmit = (formData: FormData) => {
    console.log("Cotización enviada:", {
      nombre: formData.get("nombre"),
      correo: formData.get("correo"),
      telefono: formData.get("telefono"),
      detalles: formData.get("detalles"),
    })
  }

  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    console.log("Click detectado - Intentando abrir modal")
    console.log("Estado actual:", isModalOpen)
    setIsModalOpen(true)
    console.log("Después de setIsModalOpen(true)")
  }

  const handleCloseModal = () => {
    console.log("Cerrando modal")
    setIsModalOpen(false)
  }

  return (
    <>
      <div
        className={`relative w-full flex flex-col gap-4 sm:gap-6 md:gap-8 lg:gap-10 justify-center items-center p-4 sm:p-6 md:p-8 lg:p-10 min-h-[50vh] sm:min-h-[60vh] ${
          isLandscape ? "landscape:gap-3 landscape:p-3 landscape:py-6 landscape:min-h-[40vh]" : ""
        }`}
      >
        {/* Título responsive */}
        <h1
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-black drop-shadow-2xl text-center px-4 font-italiana font-semibold md:font-normal leading-tight max-w-5xl ${
            isLandscape ? "landscape:text-2xl landscape:px-2 landscape:leading-snug" : ""
          }`}
        >
          {lastSectionInfo?.[0]?.catalog_title || "Design Your Harmoni Kitchen"}
        </h1>

        {/* Descripción responsive */}
        <p
          className={`text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-black drop-shadow-2xl text-center max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl px-4 leading-relaxed ${
            isLandscape
              ? "landscape:text-xs landscape:max-w-2xl landscape:px-2 landscape:leading-relaxed landscape:line-clamp-3"
              : ""
          }`}
        >
{lastSectionInfo?.[0]?.catalog_description ||
    "Our team of architects and designers is ready for you.\nWe'll use all our experience and technology to create an authentic, harmonious kitchen tailored to your style.\nShare your vision with us, and we'll prepare a personalized proposal for you."}
        </p>

        {/* Botón responsive */}
        {/* <button
          onClick={handleOpenModal}
          className={`mt-2 sm:mt-4 md:mt-6 
                     px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 
                     bg-black text-white 
                     text-base sm:text-lg md:text-xl lg:text-2xl 
                     font-semibold rounded-lg 
                     hover:bg-gray-800 
                     transition duration-300 ease-in-out 
                     transform hover:scale-105 
                     active:scale-95
                     cursor-pointer
                     shadow-lg hover:shadow-xl
                     w-auto
                     max-w-[90%] sm:max-w-none
                     ${isLandscape ? "landscape:mt-2 landscape:px-5 landscape:py-2 landscape:text-sm" : ""}`}
          style={{ zIndex: 100 }}
        >
          Design Your Space
        </button> */}

                <div className="flex items-center justify-center w-full">
          <button
            onClick={handleOpenModal}

            className="group relative px-10 py-2 sm:px-12 sm:py-5 md:px-[2vw] md:py-2 text-md sm:text-2xl font-semibold rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95
            bg-white/15 backdrop-blur-2xl border border-white/30 hover:bg-white/25 hover:border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_12px_48px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.3)] text-black"
          >
            {/* Capa de brillo animado */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></span>
            
            {/* Brillo superior */}
            <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70"></span>
            
            {/* Línea animada inferior (underline) */}
            <span className="absolute bottom-2 left-1/2 h-[2px] w-0 bg-black/80 transition-all duration-300 transform -translate-x-1/2 group-hover:w-3/4 shadow-[0_0_8px_rgba(255,255,255,0.6)]"></span>
            
            <span className="relative z-10 drop-shadow-lg text-white">Design Your Space</span>
          </button>
        </div>
      </div>

      <QuoteModal isOpen={isModalOpen} onClose={handleCloseModal} onSubmit={handleQuoteSubmit} />
    </>
  )
}
