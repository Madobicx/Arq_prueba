"use client"

import { useState, useRef } from "react"

export default function ClickDetector() {
  const divRef = useRef<HTMLDivElement>(null)
  const [points, setPoints] = useState<{ x: number; y: number; id: number }[]>([])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return

    const rect = divRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    const newPoint = {
      id: Date.now(),
      x: parseFloat(x.toFixed(2)),
      y: parseFloat(y.toFixed(2)),
    }

    setPoints((prev) => [...prev, newPoint])
  }

  const handleRemove = (id: number, e: React.MouseEvent) => {
    e.stopPropagation() // evita agregar un nuevo punto al hacer click en la X
    setPoints((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div
      ref={divRef}
      onClick={handleClick}
      className="relative w-[100vw] h-[100vh] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex items-center justify-center cursor-crosshair select-none overflow-hidden"
    >
      {/* Header */}
      <div className="absolute top-4 left-4 flex items-center gap-3 z-20">
        <div className="text-white text-sm bg-black/40 px-3 py-2 rounded-lg backdrop-blur-md border border-white/20">
          Haz click para agregar puntos (Total: {points.length})
        </div>
      </div>

      {/* Puntos */}
      {points.map((p) => (
        <div
          key={p.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          {/* Punto visual */}
          <div className="relative w-4 h-4 bg-white rounded-full opacity-80 shadow-md" />

          {/* Botón de eliminar */}
          <button
            onClick={(e) => handleRemove(p.id, e)}
            className="absolute -top-3 -right-3 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center hover:bg-red-700 shadow-lg"
            title="Eliminar punto"
          >
            ×
          </button>

          {/* Tooltip con coordenadas */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white text-[10px] bg-black/60 px-2 py-1 rounded-md">
            {p.x}% | {p.y}%
          </div>
        </div>
      ))}

      {/* Texto del último punto */}
      {points.length > 0 && (
        <div className="absolute bottom-6 text-white text-lg font-semibold pointer-events-none">
          Último punto → X: {points[points.length - 1].x}% | Y: {points[points.length - 1].y}%
        </div>
      )}
    </div>
  )
}
