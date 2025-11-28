"use client"

import * as React from "react"
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Image from "next/image"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
	opts?: CarouselOptions
	plugins?: CarouselPlugin
	orientation?: "horizontal" | "vertical"
	setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
	carouselRef: ReturnType<typeof useEmblaCarousel>[0]
	api: ReturnType<typeof useEmblaCarousel>[1]
	scrollPrev: () => void
	scrollNext: () => void
	canScrollPrev: boolean
	canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
	const context = React.useContext(CarouselContext)
	if (!context) {
		throw new Error("useCarousel must be used within a <Carousel />")
	}
	return context
}

const Carousel = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
	(
		{
			orientation = "horizontal",
			opts,
			setApi,
			plugins,
			className,
			children,
			...props
		},
		ref
	) => {
		const [carouselRef, api] = useEmblaCarousel(
			{
				...opts,
				axis: orientation === "horizontal" ? "x" : "y",
			},
			plugins
		)
		const [canScrollPrev, setCanScrollPrev] = React.useState(false)
		const [canScrollNext, setCanScrollNext] = React.useState(false)

		const onSelect = React.useCallback((api: CarouselApi) => {
			if (!api) return
			setCanScrollPrev(api.canScrollPrev())
			setCanScrollNext(api.canScrollNext())
		}, [])

		const scrollPrev = React.useCallback(() => {
			api?.scrollPrev()
		}, [api])

		const scrollNext = React.useCallback(() => {
			api?.scrollNext()
		}, [api])

		const handleKeyDown = React.useCallback(
			(event: React.KeyboardEvent<HTMLDivElement>) => {
				if (event.key === "ArrowLeft") {
					event.preventDefault()
					scrollPrev()
				} else if (event.key === "ArrowRight") {
					event.preventDefault()
					scrollNext()
				}
			},
			[scrollPrev, scrollNext]
		)

		React.useEffect(() => {
			if (!api || !setApi) return
			setApi(api)
		}, [api, setApi])

		React.useEffect(() => {
			if (!api) return
			onSelect(api)
			api.on("reInit", onSelect)
			api.on("select", onSelect)
			return () => {
				api?.off("select", onSelect)
			}
		}, [api, onSelect])

		return (
			<CarouselContext.Provider
				value={{
					carouselRef,
					api,
					opts,
					orientation:
						orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
					scrollPrev,
					scrollNext,
					canScrollPrev,
					canScrollNext,
				}}
			>
				<div
					ref={ref}
					onKeyDownCapture={handleKeyDown}
					className={cn("relative", className)}
					role="region"
					aria-roledescription="carousel"
					{...props}
				>
					{children}
				</div>
			</CarouselContext.Provider>
		)
	}
)
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { carouselRef, orientation } = useCarousel()

	return (
		<div ref={carouselRef} className="overflow-hidden">
			<div
				ref={ref}
				className={cn(
					"flex",
					orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
					className
				)}
				{...props}
			/>
		</div>
	)
})
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { orientation } = useCarousel()

	return (
		<div
			ref={ref}
			role="group"
			aria-roledescription="slide"
			className={cn(
				"min-w-0 shrink-0 grow-0 basis-full",
				orientation === "horizontal" ? "pl-4" : "pt-4",
				className
			)}
			{...props}
		/>
	)
})
CarouselItem.displayName = "CarouselItem"

const CarouselPrevious = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel()

	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				"absolute h-8 w-8 rounded-full",
				orientation === "horizontal"
					? "-left-12 top-1/2 -translate-y-1/2"
					: "-top-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollPrev}
			onClick={scrollPrev}
			{...props}
		>
			<ArrowLeft className="h-4 w-4" />
			<span className="sr-only">Previous slide</span>
		</Button>
	)
})
CarouselPrevious.displayName = "CarouselPrevious"

const CarouselNext = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollNext, canScrollNext } = useCarousel()

	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				"absolute h-8 w-8 rounded-full",
				orientation === "horizontal"
					? "-right-12 top-1/2 -translate-y-1/2"
					: "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollNext}
			onClick={scrollNext}
			{...props}
		>
			<ArrowRight className="h-4 w-4" />
			<span className="sr-only">Next slide</span>
		</Button>
	)
})
CarouselNext.displayName = "CarouselNext"

export interface Slide {
	id: number
	title: string
	image: string
	description: string
}

interface EngineCarouselProps {
	slides: Slide[]
  imageTextBg: {
    id: number
    title: string
    description: string 
    image: string
  }[]
}

export default function EngineCarousel({ slides, imageTextBg }: EngineCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [imageWidths, setImageWidths] = useState<number[]>([]);
  const [isLandscape, setIsLandscape] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState<number | null>(null);
  const [deltaX, setDeltaX] = useState(0);

  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const updateWidth = () => {
      setViewportWidth(window.innerWidth);
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const observers: ResizeObserver[] = [];
    imgRefs.current.forEach((img, index) => {
      if (img) {
        const observer = new ResizeObserver((entries) => {
          for (let entry of entries) {
            const width = entry.contentRect.width;
            setImageWidths((prev) => {
              const updated = [...prev];
              updated[index] = width;
              return updated;
            });
          }
        });
        observer.observe(img);
        observers.push(observer);
      }
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, [slides]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  const baseTranslateX = () => {
    if (viewportWidth > 768) return -(currentSlide * (imageWidths[currentSlide] + 24));
    else return -(currentSlide * (imageWidths[currentSlide] + 16));
  };

  const handleDragStart = (clientX: number) => {
    setStartX(clientX);
    setIsDragging(true);
    setDeltaX(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging || startX === null) return;
    setDeltaX(clientX - startX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    if (Math.abs(deltaX) > 100) {
      if (deltaX > 0) prevSlide();
      else nextSlide();
    }
    setIsDragging(false);
    setStartX(null);
    setDeltaX(0);
  };

  return (
    <>
      <div className={`relative h-[100vh] mt-10 sm:mt-0 ${isLandscape ? 'landscape:h-[60vh] landscape:mt-0' : ''}`}>
        <img
          src={imageTextBg[0]?.image || '/placeholder.svg'}
          alt="Builders"
          className={`absolute inset-0 w-full h-[100vh] object-cover ${isLandscape ? 'landscape:h-[60vh]' : ''}`}
        />
        <div className={`absolute h-[100vh] inset-0 bg-gradient-to-t from-[#5A3E28] via-[#5A3E28]/10 to-transparent ${
          isLandscape ? 'landscape:h-[60vh]' : ''
        }`}></div>
      </div>

      <div className={`flex flex-col h-[95vh] overflow-hidden ${isLandscape ? 'landscape:h-auto' : ''}`}>
        <div className={`bg-gradient-to-t from-[#5A3E28] to-[#5A3E28] h-[60%] ${
          isLandscape ? 'landscape:h-0' : ''
        }`} />
        
        <div className={`relative bg-transparent h-[40%] lg:h-[60%] ${
          isLandscape ? 'landscape:h-auto landscape:bg-[#5A3E28]' : ''
        }`}>
          <div className={`absolute min-h-screen bg-transparent top-[-150%] lg:top-[-110%] w-full text-white px-2 sm:px-4 md:px-8 py-2 select-none ${
            isLandscape ? 'landscape:static landscape:min-h-0 landscape:py-6' : ''
          }`}>
            <div className="max-w-8xl mx-auto">
              
              {/* Texto descriptivo */}
              <div className="flex justify-center items-center w-full">
              <div className={`flex flex-col gap-4 lg:gap-2 justify-center items-center w-full p-10 lg:pt-20 ${
                isLandscape ? 'landscape:p-4 landscape:gap-2' : ''
              }`}>
                <h1 className={`text-white text-3xl md:text-5xl text-center font-bold${
                  isLandscape ? 'landscape:text-2xl landscape:mb-2' : ''
                }`}>
                  {imageTextBg[0]?.title ?? "ACCESORIES"}
                </h1>
                <p className={`text-white text-justify text-lg md:text-2xl ${
                  isLandscape ? 'landscape:text-sm landscape:leading-relaxed landscape:max-w-4xl' : ''
                }`}>
                  {imageTextBg[0]?.description ?? "HARMONI 1 STYLE accessories are conceived as architectural extensions of the space, where every element follows a logic of order, proportion, and detail. Their design integrates materiality, texture, and light, shaping systems that elevate functionality and define a timeless, refined aesthetic"}
                </p>
              </div>
              </div>

              {/* Header con navegación */}
              <div className={`flex items-center justify-end mb-6 sm:mb-8 ${
                isLandscape ? 'landscape:mb-3' : ''
              }`}>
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
                    className="flex transition-transform duration-300 ease-out gap-4 sm:gap-6"
                    style={{
                      transform: `translateX(${baseTranslateX() + deltaX}px)`,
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
                              imgRefs.current[index] = el;
                            }}
                            src={slide.image || "/placeholder.svg"}
                            alt={slide.title}
                            className={`w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[450px] object-cover ${
                              isLandscape ? 'landscape:h-[35vh]' : ''
                            }`}
                            draggable={false}
                          />

                          <div className={`absolute inset-0 bg-gradient-to-t from-[#5A3E28]/90 via-[#5A3E28]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-3 sm:p-6 md:p-8 lg:p-12 ${
                            isLandscape ? 'landscape:p-3' : ''
                          }`}>
                            <h2 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 ${
                              isLandscape ? 'landscape:text-base landscape:mb-1' : ''
                            }`}>
                              {slide.title}
                            </h2>
                            <p className={`text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 leading-relaxed max-w-3xl ${
                              isLandscape ? 'landscape:text-xs landscape:line-clamp-2' : ''
                            }`}>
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
              <div className={`flex justify-center gap-2 mt-6 sm:mt-8 ${
                isLandscape ? 'landscape:mt-4 landscape:pb-4' : ''
              }`}>
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentSlide
                        ? "w-6 sm:w-8 bg-[#5A3E28]"
                        : "w-2 bg-gray-600 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
		</>
	)
}

export function EngineD({ slides, imageTextBg }: EngineCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [imageWidths, setImageWidths] = useState<number[]>([]);
  const [isLandscape, setIsLandscape] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState<number | null>(null);
  const [deltaX, setDeltaX] = useState(0);

  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const updateWidth = () => {
      setViewportWidth(window.innerWidth);
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const observers: ResizeObserver[] = [];
    imgRefs.current.forEach((img, index) => {
      if (img) {
        const observer = new ResizeObserver((entries) => {
          for (let entry of entries) {
            const width = entry.contentRect.width;
            setImageWidths((prev) => {
              const updated = [...prev];
              updated[index] = width;
              return updated;
            });
          }
        });
        observer.observe(img);
        observers.push(observer);
      }
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, [slides]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  const baseTranslateX = () => {
    if (viewportWidth >= 768) return -(currentSlide * (imageWidths[currentSlide] + 24));
    else return -(currentSlide * (imageWidths[currentSlide] + 22));
  };

  const handleDragStart = (clientX: number) => {
    setStartX(clientX);
    setIsDragging(true);
    setDeltaX(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging || startX === null) return;
    setDeltaX(clientX - startX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    if (Math.abs(deltaX) > 100) {
      if (deltaX > 0) prevSlide();
      else nextSlide();
    }
    setIsDragging(false);
    setStartX(null);
    setDeltaX(0);
  };

  return (
    <>
      <div className={`relative h-[100vh] mt-10 sm:mt-0  ${isLandscape ? 'landscape:h-[60vh] landscape:mt-0' : ''}`}>
        <img
          src={imageTextBg[0]?.image || '/placeholder.svg'}
          alt="Builders"
          className={`absolute inset-0 w-full h-[100vh] object-cover ${isLandscape ? 'landscape:h-[60vh]' : ''}`}
        />
        <div className={`absolute h-[100vh] inset-0 bg-gradient-to-t from-[#5A3E28] via-[#5A3E28]/10 to-transparent ${
          isLandscape ? 'landscape:h-[60vh]' : ''
        }`}></div>
      </div>

      <div className={`flex flex-col h-[125vh] overflow-hidden ${isLandscape ? 'landscape:h-auto' : ''}`}>
        <div className={`bg-gradient-to-t from-[#5A3E28] to-[#5A3E28] h-[60%] ${
          isLandscape ? 'landscape:h-0' : ''
        }`} />
        
        <div className={`relative bg-transparent h-[40%] lg:h-[60%] ${
          isLandscape ? 'landscape:h-auto landscape:bg-[#5A3E28]' : ''
        }`}>
          <div className={`absolute min-h-screen bg-transparent top-[-150%] lg:top-[-110%] w-full text-white px-2 sm:px-4 md:px-8 py-2 select-none ${
            isLandscape ? 'landscape:static landscape:min-h-0 landscape:py-6' : ''
          }`}>
            <div className="max-w-8xl mx-auto">
              
              {/* Texto descriptivo */}
              <div className="flex justify-center items-center w-full">
              <div className={`flex flex-col gap-4 lg:gap-2 justify-center items-end w-full p-10 lg:pt-20 ${
                isLandscape ? 'landscape:p-4 landscape:gap-2' : ''
              }`}>
                <h1 className={`text-white text-3xl md:text-5xl text-center font-bold${
                  isLandscape ? 'landscape:text-2xl landscape:mb-2' : ''
                }`}>
                  {imageTextBg[0]?.title ?? "ACCESORIES"}
                </h1>
                <p className={`text-white text-justify text-lg md:text-2xl ${
                  isLandscape ? 'landscape:text-sm landscape:leading-relaxed landscape:max-w-4xl' : ''
                }`}>
                  {imageTextBg[0]?.description ?? "HARMONI 1 STYLE accessories are conceived as architectural extensions of the space, where every element follows a logic of order, proportion, and detail. Their design integrates materiality, texture, and light, shaping systems that elevate functionality and define a timeless, refined aesthetic"}
                </p>
              </div>
              </div>

              {/* Header con navegación */}
              <div className={`flex items-center justify-end mb-6 sm:mb-8 ${
                isLandscape ? 'landscape:mb-3' : ''
              }`}>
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
                    className="flex transition-transform duration-500 ease-out gap-6 sm:gap-6 " 
                    style={{
                      transform: `translateX(${baseTranslateX() + deltaX}px)`,
                    }}
                  >
                    {slides.map((slide, index) => (
                      <div
                        key={slide.id}
                        className="flex-shrink-0 h-full mx-auto"
                      >
                        <div
                          className={`relative group rounded-3xl overflow-hidden transition-all duration-500${
                            index === currentSlide
                              ? "opacity-100 scale-100"
                              : "opacity-100 scale-95"
                          }`}
                        >
                          <Image
                            ref={(el) => {
                              imgRefs.current[index] = el;
                            }}
                            src={slide.image || "/placeholder.svg"}
                            alt={slide.title}
                            width={1080}
                            height={1920}
                            className={`h-[650px] w-[350px] sm:w-[350px] md:w-[450px] lg:w-[450px]  object-cover ${
                              isLandscape ? 'landscape:h-[35vh]' : ''
                            }`}
                            draggable={false}
                          />

                          <div className={`absolute inset-0 bg-gradient-to-t from-[#5A3E28]/90 via-[#5A3E28]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-3 sm:p-6 md:p-8 lg:p-12 ${
                            isLandscape ? 'landscape:p-3' : ''
                          }`}>
                            <h2 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 ${
                              isLandscape ? 'landscape:text-base landscape:mb-1' : ''
                            }`}>
                              {slide.title}
                            </h2>
                            <p className={`text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 leading-relaxed max-w-3xl ${
                              isLandscape ? 'landscape:text-xs landscape:line-clamp-2' : ''
                            }`}>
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
              <div className={`flex justify-center gap-2 mt-6 sm:mt-8 ${
                isLandscape ? 'landscape:mt-4 landscape:pb-4' : ''
              }`}>
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentSlide
                        ? "w-6 sm:w-8 bg-[#5A3E28]"
                        : "w-2 bg-gray-600 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
		</>
	)
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  EngineCarousel,
}
