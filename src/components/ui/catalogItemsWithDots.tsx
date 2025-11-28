"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { AnimatePresence, motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

type CatalogItemProps = {
  title: string
  description: string
  buttons: string[]
  images: string[]
}

type resourcesItems = {
  buttons: string[]
  labels: string[]
  imagesByButton: string[][]
}

export type CatalogItemWithDotsProps = {
  title: string
  description: string
  resourcesItems: resourcesItems
  separator?: boolean
}

export type Hotspot = {
  x: number // porcentaje (0-100)
  y: number // porcentaje (0-100)
  content: React.ReactNode
}

type CatalogItemHeaderProps = {
  images: string[]
  hotspots?: Hotspot[][] // Un array de arrays, uno por imagen
}

type ImageSelectorProps = {
  images: string[]
  selected?: number
  onChange?: (selectedIndex: number) => void
}

const ImageSelector = ({ images, selected = 0, onChange }: ImageSelectorProps) => {
  const handleSelect = (idx: number) => {
    if (onChange) onChange(idx)
  }

  return (
    <div className="flex justify-center gap-4">
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`cursor-pointer transition relative flex items-center justify-center w-[80px] ${selected === idx ? "border-t-2 border-b-2 border-white" : ""}`}
          onClick={() => handleSelect(idx)}
          style={{
            paddingTop: "4px",
            paddingBottom: "4px",
            boxSizing: "border-box",
          }}
        >
          <div className="w-full aspect-square flex items-center justify-center">
            <img
              src={img || "/placeholder.svg"}
              alt={`Option ${idx + 1}`}
              className={`object-contain rounded ${selected === idx ? "opacity-100" : "opacity-60 hover:opacity-90"}`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

type CatalogImageTextSlide = {
  image: string
  title: string
  description: string
}

type CatalogImageTextSliderProps = {
  slides: CatalogImageTextSlide[]
  separator?: boolean
}

export const CatalogImageTextSlider = ({ slides, separator }: CatalogImageTextSliderProps) => {
  const [current, setCurrent] = useState(0)
  const [emblaApi, setEmblaApi] = useState<any>(null)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setCurrent(emblaApi.selectedScrollSnap())
    emblaApi.on("select", onSelect)
    setCurrent(emblaApi.selectedScrollSnap())
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, slides])

  return (
    <div className="w-full max-w-[100vw] mx-auto mb-52">
      <Carousel
        className="w-full"
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        setApi={setEmblaApi}
      >
        <div className="flex justify-end items-center pr-64 ">
          <CarouselPrevious className="relative z-10 -mr-16 " />
          <CarouselNext className="relative z-10" />
        </div>
        <CarouselContent className="cursor-grab active:cursor-grabbing">
          {slides.map((slide, idx) => (
            <CarouselItem
              key={idx}
              className="w-[90%] md:w-[60%] transition-all duration-300"
              style={{ minWidth: "340px", marginRight: "2rem" }}
            >
              <div className="flex flex-col md:flex-row items-center justify-center px-2 py-8 rounded-2xl shadow ">
                {/* Imagen */}
                <div className="w-full md:w-1/2 flex-shrink-0 flex justify-center mb-7 md:mb-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="rounded-2xl object-cover w-full max-w-2xl h-[40vh] sm:h-[20vh] md:h-[50vh]"
                  />
                </div>
                {/* Texto */}
                <div className="w-full h-auto flex flex-col items-stretch justify-center px-10 md:px-20">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">{slide.title}</h3>
                  <p className="text-base md:text-lg text-white">{slide.description}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      {/* Puntitos indicadores */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, idx) => (
          <div
            key={idx}
            className={`h-3 rounded-full transition duration-800 ease-in-out ${current === idx ? "bg-gray-800 w-6" : "bg-gray-300 w-3"}`}
          />
        ))}
      </div>
      {separator && <div className="w-full h-px bg-neutral-300 mt-6 mb-6" />}
    </div>
  )
}


export const CatalogItemsWithDots = ({ title, description, resourcesItems, separator }: CatalogItemWithDotsProps) => {
  const [selected, setSelected] = useState(0)
  const [current, setCurrent] = useState(0)
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const { buttons, labels, imagesByButton } = resourcesItems

  const images = imagesByButton[selected] || []

  // Suscribirse a los cambios de slide usando la API de Embla
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setCurrent(emblaApi.selectedScrollSnap())
    }
    emblaApi.on("select", onSelect)
    setCurrent(emblaApi.selectedScrollSnap())
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, images])

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row rounded-md overflow-hidden w-full mt-4">
        {/* Parte Izquierda */}
        <div className="md:w-1/3 pb-6 pr-6 pt-6 flex flex-col justify-between">
          {/* Parte superior: centrado vertical de título y descripción */}
          <div className="flex-1 flex flex-col items-center text-center">
            <h2 className="uppercase text-5xl font-light tracking-wide">{title}</h2>
            <p className="uppercase text-sm tracking-wider text-gray-500">{description}</p>
          </div>

          {/* Spacer */}
          <div className="flex-1" />
          {/* Texto en el medio del espacio disponible */}
          <div className="text-center">
            <p className="uppercase text-sm text-gray-500">¿Optional Text?</p>
          </div>
          {/* Spacer */}
          <div className="flex-1" />

          <div className="text-center">
            <span className="text-xs text-gray-500"> {`Shown in ${labels[selected]}`} </span>
          </div>
          <ImageSelector
            images={buttons}
            onChange={(idx) => {
              setSelected(idx)
            }}
            selected={selected}
          />
        </div>
        {/* Parte Derecha: Carousel con puntitos */}
        <div className="md:w-2/3 w-full bg-gray-50 flex flex-col items-center justify-center">
          <Carousel className="w-full" opts={{ align: "start", loop: true }} setApi={setEmblaApi}>
            <CarouselContent className="cursor-grab active:cursor-grabbing">
              {images.map((img, index) => (
                <CarouselItem key={index} className="w-full">
                  <img
                    src={img || "/placeholder.svg"}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-auto object-cover rounded-md select-none"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {/* Puntitos indicadores */}
          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition ${current === idx ? "bg-gray-800" : "bg-gray-400"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="text-white text-center px-4 mt-4">
        {/* Modelo */}
        <h3 className="text-black md:text-xl" style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}>
          Explore Harmoni and our expertise in crafting Exceptional Spaces
        </h3>
        <h3 className="text-black md:text-xl font-semibold" style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}>
          ELARA
        </h3>

        {/* Métricas: acceleration | power | torque */}
        <div className="flex items-center justify-center text-xs md:text-sm font-medium text-gray-900 divide-x divide-gray-900 mt-4">
          {/* Acceleration */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase whitespace-nowrap">Find Harmoni Through Desing</p>
          </div>

          {/* Power */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase whitespace-nowrap">Start Your Desing Journey</p>
          </div>

          {/* Torque */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase whitespace-nowrap">Book a Desing Call</p>
          </div>
        </div>
      </div>
      {separator && <div className="w-full h-px bg-neutral-300 mt-6 mb-6" />}
    </div>
  )
}

export const CatalogItemsWithDotsV2 = ({ title, description, resourcesItems, separator }: CatalogItemWithDotsProps) => {
  const [selected, setSelected] = useState(0)
  const [current, setCurrent] = useState(0)
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const { buttons, labels, imagesByButton } = resourcesItems

  const images = imagesByButton[selected] || []

  // Suscribirse a los cambios de slide usando la API de Embla
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setCurrent(emblaApi.selectedScrollSnap())
    }
    emblaApi.on("select", onSelect)
    setCurrent(emblaApi.selectedScrollSnap())
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, images])

  return (
    <div className="w-full">
      <div className="flex flex-col rounded-md">
        {/* Titulos */}
        <div className="flex-1 flex flex-col items-center text-center pb-2">
          <h2 className="uppercase text-l font-light tracking-wide">{title}</h2>
          <p className="uppercase text-sm tracking-wider text-gray-500">{description}</p>
        </div>

        {/* Carrusel */}
        <Carousel className="w-full" opts={{ align: "start", loop: true }} setApi={setEmblaApi}>
          <CarouselContent className="cursor-grab active:cursor-grabbing">
            {images.map((img, index) => (
              <CarouselItem key={index} className="w-full">
                <img
                  src={img || "/placeholder.svg"}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-auto object-cover rounded-md select-none"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Texto indicador del color */}
        <div className="text-center pt-2 pb-2">
          <span className="text-xs text-gray-500">
            Shown in <span className="font-bold text-black">{labels[selected]}</span>
          </span>
        </div>

        {/* Botones de los colores disponibles */}
        <ImageSelector
          images={buttons}
          onChange={(idx) => {
            setSelected(idx)
          }}
          selected={selected}
        />

        {/* Puntitos indicadores */}
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`w-2 h-2 rounded-full transition focus:outline-none ${
                current === idx ? "bg-gray-800" : "bg-gray-400"
              }`}
              onClick={() => {
                if (emblaApi) emblaApi.scrollTo(idx)
              }}
              aria-label={`Ir a la imagen ${idx + 1}`}
            />
          ))}
        </div>
      </div>
      <div className="text-white text-center px-4 mt-4">
        {/* Modelo */}
        <h3 className="text-black md:text-sm" style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}>
          Explore Harmoni and our expertise in crafting Exceptional Spaces
        </h3>
        <h3 className="text-black md:text-m font-semibold" style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}>
          
        </h3>

        {/* Métricas: acceleration | power | torque */}
        <div className="flex items-center justify-center text-xs font-medium text-gray-900 divide-x divide-gray-900 mt-4">
          {/* Acceleration */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase">Find Harmoni Through Desing</p>
          </div>

          {/* Power */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase">Start Your Desing Journey</p>
          </div>

          {/* Torque */}
          <div className="px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
            <p className="text-black uppercase">Book a Desing Call</p>
          </div>
        </div>
      </div>
      {separator && <div className="w-full h-px bg-neutral-300 mt-6 mb-6" />}
    </div>
  )
}

export const CatalogItemsWithDotsV3 = ({ title, description, resourcesItems, separator }: CatalogItemWithDotsProps) => {
  const [selected, setSelected] = useState(0)
  const [current, setCurrent] = useState(0)
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const { buttons, labels, imagesByButton } = resourcesItems

  const images = imagesByButton[selected] || []

  // Suscribirse a los cambios de slide usando la API de Embla
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setCurrent(emblaApi.selectedScrollSnap())
    }
    emblaApi.on("select", onSelect)
    setCurrent(emblaApi.selectedScrollSnap())
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, images])

  return (
    <div className="w-full">
      <div className="flex flex-col rounded-md">
        {/* Titulos */}
        <div className="flex-1 flex flex-col items-center text-center pb-2">
          {/* <h2 className="uppercase text-l font-light tracking-wide">{title}</h2>
          <p className="uppercase text-sm tracking-wider text-white">{description}</p> */}
        </div>

        {/* Carrusel */}
        <Carousel className="w-full" opts={{ align: "start", loop: true }} setApi={setEmblaApi}>
          <CarouselContent className="cursor-grab active:cursor-grabbing">
            {images.map((img, index) => (
              <CarouselItem key={index} className="w-full">
                <img
                  src={img || "/placeholder.svg"}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-auto object-cover rounded-md select-none"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        {/* Texto indicador del color */}
        <div className="text-center pt-2 pb-2 text-white">
          <span className="text-xs ">
            Shown in <span className="font-bold">{labels[selected]}</span>
          </span>
        </div>

        {/* Botones de los colores disponibles */}
        <ImageSelector
          images={buttons}
          onChange={(idx) => {
            setSelected(idx)
          }}
          selected={selected}
        />

        {/* Puntitos indicadores */}
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`w-2 h-2 rounded-full transition focus:outline-none ${
                current === idx ? "bg-white" : "bg-gray-500"
              }`}
              onClick={() => {
                if (emblaApi) emblaApi.scrollTo(idx)
              }}
              aria-label={`Ir a la imagen ${idx + 1}`}
            />
          ))}
        </div>
      </div>
      {/* <div className="text-white text-center px-4 mt-4">
          <h3 className="text-black md:text-sm" style={{ textShadow: '0px 1px 4px rgba(255,255,255,0.9)' }}>
            Explore Harmoni and our expertise in crafting Exceptional Spaces
          </h3>
          <h3 className="text-black md:text-m font-semibold" style={{ textShadow: '0px 1px 4px rgba(255,255,255,0.9)' }}>
            
          </h3>

          <div className="flex items-center justify-center text-xs font-medium text-gray-900 divide-x divide-gray-900 mt-4">
            <div className="px-4 text-center" style={{ textShadow: '0 1px 3px rgba(255,255,255,0.9)' }}>
              <p className="text-black uppercase">Find Harmoni Through Desing</p>
            </div>

            <div className="px-4 text-center" style={{ textShadow: '0 1px 3px rgba(255,255,255,0.9)' }}>
              <p className="text-black uppercase">Start Your Desing Journey</p>
            </div>

            <div className="px-4 text-center" style={{ textShadow: '0 1px 3px rgba(255,255,255,0.9)' }}>
              <p className="text-black uppercase">Book a Desing Call</p>
            </div>
          </div>
        </div> */}
      {/* {separator && <div className="w-full h-px bg-neutral-300 mt-6 mb-6" />} */}
    </div>
  )
}

export const CatalogItem = ({ title, description, buttons, images }: CatalogItemProps) => {
  return (
    <div className="flex flex-col md:flex-row rounded-md overflow-hidden mb-6 w-full">
      {/* Parte Izquierda */}
      <div className="md:w-1/3 p-6 flex flex-col justify-between">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="text-gray-700">{description}</p>
        </div>

        <div className="mt-6 flex justify-center gap-2 flex-wrap">
          <ImageSelector images={buttons} />
        </div>
      </div>

      {/* Parte Derecha: Carousel con navegación */}
      <div className="md:w-2/3 w-full relative bg-gray-50 flex items-center justify-center p-4">
        <Carousel className="w-full">
          <CarouselContent className="cursor-grab active:cursor-grabbing">
            {images.map((img, index) => (
              <CarouselItem key={index} className="w-full">
                <img
                  src={img || "/placeholder.svg"}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-auto object-cover select-none"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* Botones de navegación visibles */}
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 " />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
    </div>
  )
}

export const CatalogItemHeader = ({ images, hotspots = [] }: CatalogItemHeaderProps) => {
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalHotspot, setModalHotspot] = useState<{ imgIdx: number; i: number } | null>(null)
  const [animateModal, setAnimateModal] = useState(false) // NUEVO

  const handleHotspotClick = (imgIdx: number, i: number) => {
    setModalHotspot({ imgIdx, i })
    setModalOpen(true)
    setAnimateModal(false)
    setTimeout(() => setAnimateModal(true), 10) // Fuerza el reinicio de la animación
  }

  const imageContainerRef = useRef<HTMLDivElement | null>(null)

const renderHotspotModal = () => {
  if (modalHotspot === null) return null
  const { imgIdx, i } = modalHotspot
  const hotspot = hotspots[imgIdx]?.[i]
  if (!hotspot) return null

  return (
    <Sheet open={modalOpen} onOpenChange={setModalOpen}>
      {/* Fondo blur más fuerte */}
      <div className="fixed inset-0 bg-gray-500/20 backdrop-blur-md z-[9998]"/>
      <SheetContent
        side="top"
        className={`
          w-4/5 h-auto md:w-3/4 max-w-7xl mx-auto flex flex-col items-center justify-center 
          bg-transparent border-0 shadow-none !top-1/2 !-translate-y-1/2 z-[9999]
          data-[state=open]:animate-in data-[state=closed]:animate-out
          data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom
          data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0
          data-[state=open]:duration-500 data-[state=closed]:duration-300
        `}
        style={{ position: "fixed", backgroundColor: "transparent" }}
      >
        <SheetTitle className="sr-only">Detalle del hotspot</SheetTitle>
        <div className="w-full flex flex-col items-center justify-center">
          {hotspot.content}
        </div>
      </SheetContent>
    </Sheet>
  )
}
  return (
    <div className="w-full flex flex-col items-center justify-center overflow-hidden">
      <Carousel
        className="w-full"
        opts={{ align: "center", loop: true, watchDrag: true, containScroll: "trimSnaps" }}
        setApi={setEmblaApi}
      >
        <CarouselContent className="-ml-4 md:-ml-6 cursor-grab active:cursor-grabbing">
          {images.map((img, imgIdx) => (
            <CarouselItem
              key={imgIdx}
              className="md:basis-[100%] shrink-0 relative"
            >
              <div className="w-full relative" ref={imgIdx === 0 ? imageContainerRef : undefined}>
                <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
                  <img
                    src={img || "/placeholder.svg"}
                    alt={`Slide ${imgIdx + 1}`}
                    className="w-full h-full object-contain rounded-md select-none"
                  />
                  {hotspots[imgIdx]?.map((hotspot, i) => (
                    <div
                      key={i}
                      className="absolute z-20"
                      style={{
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <button
                        className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-transparent shadow focus:outline-none flex items-center justify-center p-0 hover:scale-110 transition-transform relative"
                        style={{ minWidth: "0", minHeight: "0" }}
                        onClick={() => handleHotspotClick(imgIdx, i)}
                      >
                        {/* Círculo animado detrás */}
                        <span
                          className="absolute inset-0 rounded-full bg-white pointer-events-none"
                          style={{
                            animation: "hotspot-pulse 1.5s infinite linear",
                            zIndex: 0,
                          }}
                        />
                        {/* Ícono + */}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="md:w-[14px] md:h-[14px] relative z-10"
                        >
                          <line x1="8" y1="3" x2="8" y2="13" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                          <line x1="3" y1="8" x2="13" y2="8" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="text-white text-center px-4 mt-4">
          <h3
            className="text-black text-sm md:text-3xl font-italiana"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            Explore Harmoni and our expertise in crafting Exceptional Spaces
          </h3>
          <h3
            className="text-black text-sm md:text-xl font-semibold"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            
          </h3>
[]
          <div className="flex items-center justify-center text-[7px] md:text-sm font-medium text-gray-900 divide-x divide-gray-900 mt-0 mb-4">
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Find Harmoni Through Desing</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Start Your Desing Journey</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Book a Desing Call</p>
            </div>
          </div>
        </div>

        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
      </Carousel>

      {modalOpen && renderHotspotModal()}
    </div>
  )
}

export const CatalogItemHeaderK = ({ images, hotspots = [] }: CatalogItemHeaderProps) => {
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalHotspot, setModalHotspot] = useState<{ imgIdx: number; i: number } | null>(null)
  const [animateModal, setAnimateModal] = useState(false) // NUEVO

  const handleHotspotClick = (imgIdx: number, i: number) => {
    setModalHotspot({ imgIdx, i })
    setModalOpen(true)
    setAnimateModal(false)
    setTimeout(() => setAnimateModal(true), 10) // Fuerza el reinicio de la animación
  }

  const imageContainerRef = useRef<HTMLDivElement | null>(null)

const renderHotspotModal = () => {
  if (modalHotspot === null) return null
  const { imgIdx, i } = modalHotspot
  const hotspot = hotspots[imgIdx]?.[i]
  if (!hotspot) return null

  return (
    <Sheet open={modalOpen} onOpenChange={setModalOpen}>
      {/* Fondo blur más fuerte */}
      <div className="fixed inset-0 bg-gray-500/20 backdrop-blur-md z-[9998]"/>
      <SheetContent
        side="top"
        className={`
          w-4/5 h-auto md:w-3/4 max-w-7xl mx-auto flex flex-col items-center justify-center 
          bg-transparent border-0 shadow-none !top-1/2 !-translate-y-1/2 z-[9999]
          data-[state=open]:animate-in data-[state=closed]:animate-out
          data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom
          data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0
          data-[state=open]:duration-500 data-[state=closed]:duration-300
        `}
        style={{ position: "fixed", backgroundColor: "transparent" }}
      >
        <SheetTitle className="sr-only">Detalle del hotspot</SheetTitle>
        <div className="w-full flex flex-col items-center justify-center">
          {hotspot.content}
        </div>
      </SheetContent>
    </Sheet>
  )
}
  return (
    <div className="w-full flex flex-col items-center justify-center overflow-hidden">
      <Carousel
        className="w-full"
        opts={{ align: "center", loop: true, watchDrag: true, containScroll: "trimSnaps" }}
        setApi={setEmblaApi}
      >
        <CarouselContent className="-ml-4 md:-ml-6 cursor-grab active:cursor-grabbing">
          {images.map((img, imgIdx) => (
            <CarouselItem
              key={imgIdx}
              className="md:basis-[100%] shrink-0 relative"
            >
              <div className="w-full relative" ref={imgIdx === 0 ? imageContainerRef : undefined}>
                <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
                  <img
                    src={img || "/placeholder.svg"}
                    alt={`Slide ${imgIdx + 1}`}
                    className="w-full h-full object-contain rounded-md select-none"
                  />
                  {hotspots[imgIdx]?.map((hotspot, i) => (
                    <div
                      key={i}
                      className="absolute z-20"
                      style={{
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <button
                        className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-transparent shadow focus:outline-none flex items-center justify-center p-0 hover:scale-110 transition-transform relative"
                        style={{ minWidth: "0", minHeight: "0" }}
                        onClick={() => handleHotspotClick(imgIdx, i)}
                      >
                        {/* Círculo animado detrás */}
                        <span
                          className="absolute inset-0 rounded-full bg-white pointer-events-none"
                          style={{
                            animation: "hotspot-pulse 1.5s infinite linear",
                            zIndex: 0,
                          }}
                        />
                        {/* Ícono + */}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="md:w-[14px] md:h-[14px] relative z-10"
                        >
                          <line x1="8" y1="3" x2="8" y2="13" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                          <line x1="3" y1="8" x2="13" y2="8" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
{/* 
        <div className="text-white text-center px-4 mt-4">
          <h3
            className="text-black text-sm md:text-xl"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            Explore Harmoni and our expertise in crafting Exceptional Spaces
          </h3>
          <h3
            className="text-black text-sm md:text-xl font-semibold"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            
          </h3>
[]
          <div className="flex items-center justify-center text-[10px] md:text-sm font-medium text-gray-900 divide-x divide-gray-900 mt-4">
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Find Harmoni Through Desing</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Start Your Desing Journey</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Book a Desing Call</p>
            </div>
          </div>
        </div> */}

        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
      </Carousel>

      {modalOpen && renderHotspotModal()}
    </div>
  )
}

export const CatalogItemHeaderV = ({ images, hotspots = [] }: CatalogItemHeaderProps) => {
  const [emblaApi, setEmblaApi] = useState<any>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalHotspot, setModalHotspot] = useState<{ imgIdx: number; i: number } | null>(null)
  const [animateModal, setAnimateModal] = useState(false) // NUEVO

  const handleHotspotClick = (imgIdx: number, i: number) => {
    setModalHotspot({ imgIdx, i })
    setModalOpen(true)
    setAnimateModal(false)
    setTimeout(() => setAnimateModal(true), 10) // Fuerza el reinicio de la animación
  }

  const imageContainerRef = useRef<HTMLDivElement | null>(null)

const renderHotspotModal = () => {
  if (modalHotspot === null) return null
  const { imgIdx, i } = modalHotspot
  const hotspot = hotspots[imgIdx]?.[i]
  if (!hotspot) return null

  return (
    <Sheet open={modalOpen} onOpenChange={setModalOpen}>
      {/* Fondo blur más fuerte */}
      <div className="fixed inset-0 bg-gray-500/20 backdrop-blur-md z-[9998]"/>
      <SheetContent
        side="top"
        className={`
          w-4/5 h-auto md:w-3/4 max-w-7xl mx-auto flex flex-col items-center justify-center 
          bg-transparent border-0 shadow-none !top-1/2 !-translate-y-1/2 z-[9999]
          data-[state=open]:animate-in data-[state=closed]:animate-out
          data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom
          data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0
          data-[state=open]:duration-500 data-[state=closed]:duration-300
        `}
        style={{ position: "fixed", backgroundColor: "transparent" }}
      >
        <SheetTitle className="sr-only">Detalle del hotspot</SheetTitle>
        <div className="w-full flex flex-col items-center justify-center">
          {hotspot.content}
        </div>
      </SheetContent>
    </Sheet>
  )
}
  return (
    <div className="w-full flex flex-col items-center justify-center overflow-hidden">
      <Carousel
        className="w-full"
        opts={{ align: "center", loop: true, watchDrag: true, containScroll: "trimSnaps" }}
        setApi={setEmblaApi}
      >
        <CarouselContent className="-ml-4 md:-ml-6 cursor-grab active:cursor-grabbing">
          {images.map((img, imgIdx) => (
            <CarouselItem
              key={imgIdx}
              className="md:basis-[100%] shrink-0 relative"
            >
              <div className="w-full relative" ref={imgIdx === 0 ? imageContainerRef : undefined}>
                <div className="relative w-full" >
                  <img
                    src={img || "/placeholder.svg"}
                    alt={`Slide ${imgIdx + 1}`}
                    className="w-full h-full object-contain rounded-md select-none"
                  />
                  {hotspots[imgIdx]?.map((hotspot, i) => (
                    <div
                      key={i}
                      className="absolute z-20"
                      style={{
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <button
                        className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-transparent shadow focus:outline-none flex items-center justify-center p-0 hover:scale-110 transition-transform relative"
                        style={{ minWidth: "0", minHeight: "0" }}
                        onClick={() => handleHotspotClick(imgIdx, i)}
                      >
                        {/* Círculo animado detrás */}
                        <span
                          className="absolute inset-0 rounded-full bg-white pointer-events-none"
                          style={{
                            animation: "hotspot-pulse 1.5s infinite linear",
                            zIndex: 0,
                          }}
                        />
                        {/* Ícono + */}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="md:w-[14px] md:h-[14px] relative z-10"
                        >
                          <line x1="8" y1="3" x2="8" y2="13" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                          <line x1="3" y1="8" x2="13" y2="8" stroke="#000000ff" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
{/* 
        <div className="text-white text-center px-4 mt-4">
          <h3
            className="text-black text-sm md:text-xl"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            Explore Harmoni and our expertise in crafting Exceptional Spaces
          </h3>
          <h3
            className="text-black text-sm md:text-xl font-semibold"
            style={{ textShadow: "0px 1px 4px rgba(255,255,255,0.9)" }}
          >
            
          </h3>
[]
          <div className="flex items-center justify-center text-[10px] md:text-sm font-medium text-gray-900 divide-x divide-gray-900 mt-4">
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Find Harmoni Through Desing</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Start Your Desing Journey</p>
            </div>
            <div className="px-2 md:px-4 text-center" style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}>
              <p className="text-black uppercase">Book a Desing Call</p>
            </div>
          </div>
        </div> */}

        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-transparent border-transparent" />
      </Carousel>

      {modalOpen && renderHotspotModal()}
    </div>
  )
}

export default CatalogItemsWithDots