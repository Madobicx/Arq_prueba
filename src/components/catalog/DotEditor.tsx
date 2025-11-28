"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Trash2, Save, Upload } from "lucide-react"
import type { Dot } from "@/types/catalog"

type DotEditorProps = {
  imageUrl: string
  initialDots?: Dot[]
  onDotsChange?: (dots: Dot[]) => void
  onSave?: (operations: { toCreate: Dot[]; toUpdate: Dot[]; toDelete: Dot[] }, backgroundImageFile: File | null) => void
  onImageChange?: (imageUrl: string) => void
}

export function DotEditor({ imageUrl, initialDots = [], onDotsChange, onSave, onImageChange }: DotEditorProps) {
  const [dots, setDots] = useState<Dot[]>(initialDots.length > 0 ? initialDots : [])
  const [hoveredDot, setHoveredDot] = useState<string | null>(null)
  const [showDeleteButton, setShowDeleteButton] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [draggedDot, setDraggedDot] = useState<string | null>(null)
  const [currentImageUrl, setCurrentImageUrl] = useState(imageUrl)
  const [backgroundImageFile, setBackgroundImageFile] = useState<File | null>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  const activeDots = dots.filter((d) => d.status !== "deleted")

  useEffect(() => {
    if (onDotsChange) {
      onDotsChange(dots)
    }
  }, [dots, onDotsChange])

  const handleBackgroundImageUpload = (file: File) => {
    const newImageUrl = URL.createObjectURL(file)
    setCurrentImageUrl(newImageUrl)
    if (onImageChange) {
      onImageChange(newImageUrl)
    }
  }

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return

    const target = e.target as HTMLElement
    if (target.closest("[data-dot-element]")) {
      return
    }

    const container = imageContainerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    const dotNumber = activeDots.length + 1

    const newDot: Dot = {
      id: `dot-${Date.now()}`,
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
      name: `Dot ${dotNumber}`,
      status: "new",
    }

    setDots([...dots, newDot])
  }

  const handleDotClick = (e: React.MouseEvent, dotId: string) => {
    e.stopPropagation()
    if (showDeleteButton === dotId) {
      setShowDeleteButton(null)
    } else {
      setShowDeleteButton(dotId)
    }
  }

  const handleDotMouseDown = (e: React.MouseEvent, dotId: string) => {
    e.stopPropagation()
    setDraggedDot(dotId)
    setIsDragging(true)
    setShowDeleteButton(null)
  }

  const handleDotMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !draggedDot) return

    const container = imageContainerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    setDots(
      dots.map((dot) =>
        dot.id === draggedDot
          ? {
              ...dot,
              x: Math.max(0, Math.min(100, x)),
              y: Math.max(0, Math.min(100, y)),
            }
          : dot,
      ),
    )
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setDraggedDot(null)
  }

  const handleDeleteDot = (e: React.MouseEvent, dotId: string) => {
    e.stopPropagation()
    const dot = dots.find((d) => d.id === dotId)

    if (dot?.status === "existing") {
      setDots(dots.map((d) => (d.id === dotId ? { ...d, status: "deleted" as const } : d)))
    } else {
      setDots(dots.filter((d) => d.id !== dotId))
    }

    setShowDeleteButton(null)
  }

  const handleSave = () => {
    const toCreate = dots.filter((d) => d.status === "new")
    const toUpdate = dots.filter((d) => d.status === "existing")
    const toDelete = dots.filter((d) => d.status === "deleted")

    if (onSave) {
      onSave({ toCreate, toUpdate, toDelete }, backgroundImageFile)
    }

    console.log("[v0] Database operations:")
    console.log("[v0] CREATE:", toCreate)
    console.log("[v0] UPDATE:", toUpdate)
    console.log("[v0] DELETE:", toDelete)
    console.log("[v0] Background Image File:", backgroundImageFile)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false)
      setDraggedDot(null)
    }

    if (isDragging) {
      window.addEventListener("mouseup", handleGlobalMouseUp)
      return () => window.removeEventListener("mouseup", handleGlobalMouseUp)
    }
  }, [isDragging])

  return (
    <div className="w-full space-y-3 sm:space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white">Catalog with Dots</h3>
          <p className="text-[10px] sm:text-xs md:text-sm text-white/60">
            Click to add dots, drag to move, click dot to delete
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="cursor-pointer">
            <Button
              className="bg-white/20 hover:bg-white/30 text-white border border-white/20 w-full sm:w-auto text-xs sm:text-sm"
              asChild
            >
              <div>
                <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Change Image
              </div>
            </Button>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  setBackgroundImageFile(file)
                  const newImageUrl = URL.createObjectURL(file)
                  setCurrentImageUrl(newImageUrl)
                  if (onImageChange) {
                    onImageChange(newImageUrl)
                  }
                }
              }}
            />
          </label>
          <Button
            onClick={handleSave}
            className="bg-white/20 hover:bg-white/30 text-white border border-white/20 w-full sm:w-auto text-xs sm:text-sm"
          >
            <Save className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            Save Dots
          </Button>
        </div>
      </div>

      <div
        ref={imageContainerRef}
        className="relative w-full bg-gray-100 rounded-lg overflow-hidden cursor-crosshair"
        style={{ aspectRatio: "16/9", minHeight: "150px" }}
        onClick={handleImageClick}
        onMouseMove={handleDotMouseMove}
        onMouseUp={handleMouseUp}
      >
        <img
          src={currentImageUrl || "/placeholder.svg?height=600&width=800"}
          alt="Catalog"
          className="w-full h-full object-contain select-none pointer-events-none"
          draggable={false}
        />

        {activeDots.map((dot) => (
          <div
            key={dot.id}
            className="absolute z-20"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            data-dot-element
          >
            <div
              className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-white shadow-lg flex items-center justify-center transition-all cursor-pointer ${
                draggedDot === dot.id ? "ring-2 sm:ring-4 ring-blue-300 scale-110" : "hover:scale-110"
              }`}
              onClick={(e) => handleDotClick(e, dot.id)}
              onMouseDown={(e) => handleDotMouseDown(e, dot.id)}
              onMouseEnter={() => setHoveredDot(dot.id)}
              onMouseLeave={() => setHoveredDot(null)}
            >
              <span
                className="absolute inset-0 rounded-full bg-white pointer-events-none"
                style={{
                  animation: draggedDot === dot.id ? "none" : "hotspot-pulse 1.5s infinite linear",
                }}
              />
              <svg
                width="8"
                height="8"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3"
              >
                <line x1="8" y1="3" x2="8" y2="13" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="3" y1="8" x2="13" y2="8" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            <div className="absolute top-5 sm:top-6 md:top-8 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none">
              <span className="text-[9px] sm:text-[10px] md:text-xs font-medium text-white px-1 sm:px-1.5 md:px-2 py-0.5 sm:py-0.5 md:py-1 rounded bg-black/60 shadow-lg">
                {dot.name}
              </span>
            </div>

            {showDeleteButton === dot.id && (
              <div className="absolute top-10 sm:top-12 md:top-14 left-1/2 -translate-x-1/2 z-30" data-dot-element>
                <Button
                  onClick={(e) => handleDeleteDot(e, dot.id)}
                  size="sm"
                  className="bg-red-500 hover:bg-red-600 text-white shadow-lg whitespace-nowrap text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 py-1 sm:py-1 md:py-2 h-auto"
                >
                  <Trash2 className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 mr-1" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  )
}
