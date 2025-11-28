import { Button } from "./button"
import { useEffect, useState, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"


export interface Slide {
  id: number
  title: string
  image: string
  description: string
}

interface EngineCarouselProps {
  slides: Slide[]
}

export default function ProductCarousel({ slides }: EngineCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [imageWidths, setImageWidths] = useState<number[]>([])

  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState<number | null>(null)
  const [deltaX, setDeltaX] = useState(0) 

  const imgRefs = useRef<(HTMLImageElement | null)[]>([])

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth)
    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  useEffect(() => {
    const observers: ResizeObserver[] = []
    imgRefs.current.forEach((img, index) => {
      if (img) {
        const observer = new ResizeObserver((entries) => {
          for (let entry of entries) {
            const width = entry.contentRect.width
            setImageWidths((prev) => {
              const updated = [...prev]
              updated[index] = width
              return updated
            })
          }
        })
        observer.observe(img)
        observers.push(observer)
      }
    })
    return () => observers.forEach((observer) => observer.disconnect())
  }, [slides])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

const baseTranslateX = () => {
  if (!imageWidths[currentSlide] || imageWidths.length === 0) return 0

  const gap = viewportWidth > 768 ? 24 : 16
  const offset =
    imageWidths
      .slice(0, currentSlide)
      .reduce((acc, w) => acc + (w || 0) + gap, 0) 
    + imageWidths[currentSlide] / 2

  return viewportWidth / 2.25 - offset
}

  const baseTranslateX2 = () => {
    if (viewportWidth > 767) {
      return -(currentSlide * (imageWidths[currentSlide]  + 24))
    } else {
      return -(currentSlide * (imageWidths[currentSlide] + 16))
    }
  }

  const handleDragStart = (clientX: number) => {
    setStartX(clientX)
    setIsDragging(true)
    setDeltaX(0)
  }

  const handleDragMove = (clientX: number) => {
    if (!isDragging || startX === null) return
    setDeltaX(clientX - startX)
  }

  const handleDragEnd = () => {
    if (!isDragging) return
    if (Math.abs(deltaX) > 100) {
      if (deltaX > 0) prevSlide()
      else nextSlide()
    }
    setIsDragging(false)
    setStartX(null)
    setDeltaX(0)
  }

  return (
     <>
      <div className="relative h-[80vh] over mt-10 sm:mt-0">
          {/* Header con navegación */}
          <div className="flex items-center justify-end mb-6 sm:mb-8">
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevSlide}
                className="text-white hover:bg-white/10"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextSlide}
                className="text-white hover:bg-white/10"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </div>
          </div>
  
          {/* Slides */}
          <div className="relative">
            <div
              className={`overflow-hidden px-2 sm:px-4 md:px-8 lg:px-16 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              onMouseDown={(e) => handleDragStart(e.clientX)}
              onMouseMove={(e) => handleDragMove(e.clientX)}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
              onTouchEnd={handleDragEnd}
            >
              <div
                className={`flex transition-transform duration-300 ease-out gap-4 sm:gap-6`}
                style={{
                  transform: `translateX(${viewportWidth > 768 ? baseTranslateX() + deltaX
                : baseTranslateX2() + deltaX
                }px)`,
                }}
              >
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className="flex-shrink-0 w-full max-w-full sm:max-w-3xl md:max-w-4xl mx-auto"
                  >
                    <div
                      className={`relative group rounded-lg overflow-hidden transition-all duration-500 ${
                        index === currentSlide
                          ? "opacity-100 scale-100"
                          : "opacity-100 scale-95"
                      }`}
                    >
                    <img
                      ref={(el) => {
                        imgRefs.current[index] = el
                      }}
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.title}
                      className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] object-cover"
                      draggable={false}
                    />
  
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-3 sm:p-6 md:p-8 lg:p-12">
                        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2">
                          {slide.title}
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 leading-relaxed max-w-3xl">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
  
          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-6 sm:w-8 bg-black"
                    : "w-2 bg-gray-600 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </>
  )
}