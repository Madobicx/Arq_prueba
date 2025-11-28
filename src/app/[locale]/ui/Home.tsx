"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { useTranslations } from "@/components/ui/TranslationProvider";
import CatalogSection from "@/components/ui/catalogSection";
import SectionLg from "@/components/ui/section_lg";
import { AnimatePresence } from "framer-motion";
import Loader from "@/components/ui/Loader";
import Player from "@vimeo/player";
import { useRouter, usePathname } from "next/navigation";
import {
  CatalogItemHeader,
  CatalogItemHeaderV,
  CatalogItemsWithDotsV3,
} from "@/components/ui/catalogItemsWithDots"
import { EngineCarousel } from "@/components/ui/carousel";


const imagesCarousel = [
  "/images/ImageTec/nav-account.webp",
  "/images/ImageTec/nav-owners.webp",
  "/images/ImageTec/OW_MMEConnect_ConnectPage_L.webp",
];

const imagesCarousel2 = [{
        id: 1,
        image: "/images/pruebakitchen.jpg",
        title: "VALET DRAWER",
        description: "A system designed to store and showcase personal valuables, combining architectural precision, texture, and functionality. Every detail reflect order, elegance, and explusivity",
      },
      {
        id: 2,
        image: "/images/pruebakitchen.jpg",
        title: "Efficient and Dynamic.",
        description: "Experience a perfect balance of efficiency and dynamics with the latest generation of engines.",
      },
      {
        id: 3,
        image: "/images/pruebakitchen.jpg",
        title: "Innovative Technology.",
        description: "Cutting-edge technology delivers outstanding performance and reliability.",
      },
      {
        id: 4,
        image: "/images/pruebakitchen.jpg",
        title: "Refined Aesthetics.",
        description: "Elegant finishes crafted to elevate every cooking experience.",
      },
    ]

const products = [
  {
    name: "Residential",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    name: "Commercial",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    name: "Interior Design",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    name: "Landscape",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
];

interface Props {
  landingInfo: any;
}

export const Home = ({ landingInfo }: Props) => {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const sections =  landingInfo.map((info: any) => ({
      extraText: info?.subtitle || '',
      description: info?.description || '',
      title: info?.title || '',
      ref: "kitchens",
      fontText: "font-italiana",
      fontTitle: "font-italiana",
      bgImage: info.imageUrl,
      infoPosition: info.textPosition,
    }));

  // Derivamos el locale del pathname: "/en/...","/es/..."
  const locale = (pathname?.split("/")[1] || "en") as string;

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Estados para controlar la carga
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isHeroVimeoLoaded, setIsHeroVimeoLoaded] = useState<boolean>(false);
  const [minimumTimeElapsed, setMinimumTimeElapsed] = useState<boolean>(false);

  // Ref para el iframe del video principal de Vimeo
  const heroVimeoIframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const selectedProductData = products.find((p) => p.name === selectedProduct);

  const nextImage = () => {
    if (!selectedProductData) return;
    setCurrentImageIndex((prev) =>
      prev === selectedProductData.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    if (!selectedProductData) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedProductData.images.length - 1 : prev - 1
    );
  };

  // Tiempo mínimo del loader (2s)
  useEffect(() => {
    const timer = setTimeout(() => setMinimumTimeElapsed(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Carga de Vimeo con fallback
  useEffect(() => {
    let player: Player | undefined;
    let fallbackVimeoTimer: NodeJS.Timeout;

    if (heroVimeoIframeRef.current) {
      player = new Player(heroVimeoIframeRef.current);
      player.on("ready", () => {
        setIsHeroVimeoLoaded(true);
        clearTimeout(fallbackVimeoTimer);
      });
      player.on("error", () => {
        setIsHeroVimeoLoaded(true);
        clearTimeout(fallbackVimeoTimer);
      });

      fallbackVimeoTimer = setTimeout(() => {
        setIsHeroVimeoLoaded(true);
      }, 7000);
    } else {
      // Si por alguna razón el ref no está disponible inicialmente
      fallbackVimeoTimer = setTimeout(() => setIsHeroVimeoLoaded(true), 7000);
    }

    return () => {
      clearTimeout(fallbackVimeoTimer);
      if (player) {
        player.off("ready");
        player.off("error");
      }
    };
  }, []);

  // Cuando el loader termina, dispara un evento para que el Header anime su entrada
  useEffect(() => {
    if (minimumTimeElapsed && isHeroVimeoLoaded) {
      setIsLoading(false);
    }
  }, [minimumTimeElapsed, isHeroVimeoLoaded]);

  useEffect(() => {
    if (!isLoading) {
      // Notifica al Header (y otros) que ya pueden ejecutar las animaciones de entrada
      window.dispatchEvent(new CustomEvent("header-intro"));
    }
  }, [isLoading]);

  const sectionData = sections;
  return (
    <>
      {/* Loader arriba de todo */}
      <AnimatePresence>
        {isLoading && <Loader isLoading={isLoading} />}
      </AnimatePresence>

      {/* Contenido principal */}
      {!isLoading && (
        <div className="min-h-screen bg-black">
          {/* HERO VIDEO */}
          <div className="relative w-full overflow-hidden pb-[180%] sm:pb-[56.25%]">
            <iframe
              ref={heroVimeoIframeRef}
              src="https://player.vimeo.com/video/1088950908?background=1&autoplay=1&loop=1&muted=1"
              className="absolute inset-0 md:w-full md:h-full scale-[330%] sm:scale-100 origin-center transition-transform duration-500"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Background video"
            />
          </div>

          {/* Carousel Section */}
          {selectedProduct && selectedProductData && (
            <section className="py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-light text-center mb-12 text-gray-900">
                  {selectedProduct} Projects
                </h2>
                <div className="relative max-w-4xl mx-auto">
                  <div className="relative h-96 md:h-[500px] overflow-hidden rounded-lg">
                    <Image
                      src={selectedProductData.images[currentImageIndex] || "/placeholder.svg"}
                      alt={`${selectedProduct} project ${currentImageIndex + 1}`}
                      fill
                      className="object-cover transition-opacity duration-500"
                    />
                  </div>

                  {/* Carousel Controls */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
                  >
                    <ChevronLeft className="h-6 w-6 text-gray-900" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
                  >
                    <ChevronRight className="h-6 w-6 text-gray-900" />
                  </button>

                  {/* Dots */}
                  <div className="flex justify-center mt-6 space-x-2">
                    {selectedProductData.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentImageIndex ? "bg-gray-900" : "bg-gray-300 hover:bg-gray-400"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {sectionData.map(
            (section: any, idx: any) =>
              ((idx < 1)) && (
                <SectionLg
                  key={`desktop-top-${idx}`}
                  bgImage={section.bgImage}
                  infoPosition={section.infoPosition as any}
                  extraText={section.extraText}
                  title={section.title}
                  description={section.description}
                  onClick={() => router.push(`/${locale}/${section.ref}`)}
                />
              )
          )}

          <div className="h-[50vw]">

            <CatalogItemHeaderV
                images={imagesCarousel}
                // hotspots={hotspotsPorImagen}
            />
          </div>

          {/* <EngineCarousel
          slides={imagesCarousel2}
          /> */}

          {/* Desktop Sections (primeros 3) */}
          {sectionData.map(
            (section: any, idx: any) =>
              ((idx >= 1)&&(idx <= 2)) && (
                <SectionLg
                  key={`desktop-top-${idx}`}
                  bgImage={section.bgImage}
                  infoPosition={section.infoPosition as any}
                  extraText={section.extraText}
                  title={section.title}
                  description={section.description}
                  onClick={() => router.push(`/${locale}/${section.ref}`)}
                />
              )
          )}

          {/* Segundo video */}
          <div className="relative w-full overflow-hidden pb-[180%] sm:pb-[56.25%]">
            <iframe
              src="https://player.vimeo.com/video/1088950908?background=1&autoplay=1&loop=1&muted=1"
              className="absolute inset-0 w-full h-full scale-[350%] sm:scale-100 origin-center transition-transform duration-500"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Background video"
            />
          </div>

          {/* Resto de Sections (idx > 2) */}
          {sectionData.map(
            (section: any, idx: any) =>
              idx > 2 && (
                <SectionLg
                  key={`desktop-bottom-${idx}`}
                  bgImage={section.bgImage}
                  infoPosition={section.infoPosition as any}
                  extraText={section.extraText}
                  title={section.title}
                  description={section.description}
                  onClick={() => router.push(`/${locale}/${section.ref}`)}
                  fontText={section.fontText}
                  fontTitle={section.fontTitle}
                />
              )
          )}
        </div>
      )}
    </>
  );
}
