"use client"

import { FiSearch } from "react-icons/fi"
import { useEffect, useRef, RefObject } from "react";


interface SpotlightProps {
  inputRef?: RefObject<HTMLInputElement>;
}

export const Spotlight = ({ inputRef }: SpotlightProps) => {
  const internalRef = useRef<HTMLInputElement>(null);
  const activeRef = inputRef || internalRef;

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.focus();
    }
  }, []);

  return (
    // <div className="fixed top-1/3 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center rounded-3xl shadow-2xl w-[95vw] max-w-3xl h-20 bg-white/60">
      <div className="grid grid-cols-4 sm:grid sm:grid-cols-7 gap-2 w-full h-full">
        <div className="flex items-center justify-center">
          <FiSearch
            size={30}
            onClick={() => {
              if (activeRef.current) {
                activeRef.current.focus();
                console.log("Búsqueda se realizo siuuu");
              }
            }}
            className="text-gray-700 cursor-pointer"
          />
        </div>
        <div className="col-spam-3 sm:col-span-6 flex items-center justify-start">
          <input 
          ref={activeRef}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === "Enter") {
                console.log("Búsqueda se realizo siuuu");
              }
            }}
          type="text" 
          placeholder="Busqueda..."
          className="sm:w-full sm:h-full bg-transparent outline-none text-xl text-gray-700 placeholder:text-gray-700 px-2"
          />
        </div>
      </div>
    // </div>
  )
}