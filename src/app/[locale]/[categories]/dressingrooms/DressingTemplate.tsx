"use client"

import React from "react"
import Container from "@/components/ui/container"
import {
  CatalogItemHeader,
  CatalogItemsWithDotsV3,
} from "@/components/ui/catalogItemsWithDots"
import {ContenidoVideoInvertido} from "@/components/contenidoVideo"
import {EngineD} from "@/components/ui/carousel"
import type { CatalogItemWithDotsProps, Hotspot } from "@/components/ui/catalogItemsWithDots"
import Image from "next/image"
import { useRouter } from "next/navigation"

interface DressingTemplateProps {
  resourcesImagesHeader: string[]
  hotspotsPorImagen: Hotspot[][]
  kitchenItems: CatalogItemWithDotsProps[]
  imageTextBg: {
    id: number
    title: string
    description: string 
    image: string
  }[]
  imageTextSlides: {
    id: number
    image: string
    title: string
    description: string
  }[]
  BgImageText: {
    id: number
    title: string
    description: string
    image: string
  }[]
}

export const DressingTemplate = ({
  resourcesImagesHeader,
  hotspotsPorImagen,
  kitchenItems,
  imageTextBg,
  imageTextSlides,
  BgImageText,
}: DressingTemplateProps) => {

  const router = useRouter()


  console.log("DressingTemplate Props:", {
    resourcesImagesHeader,
    hotspotsPorImagen,
    kitchenItems,
    imageTextBg,
    imageTextSlides,
    BgImageText,
  })


  return (
    <Container>
      <CatalogItemHeader
        images={resourcesImagesHeader}
        hotspots={hotspotsPorImagen}
      />

      <ContenidoVideoInvertido />

      <EngineD slides={imageTextSlides}  imageTextBg={imageTextBg}/>

      <div className="relative h-auto w-full mt-44 cursor-pointer"
      onClick={() => router.push("/en/TechnologyPage")}>
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1),_rgba(0,0,0,0.9))] to-background "
        
        />
          <Image
            src={BgImageText[0]?.image ?? ""}
            alt={BgImageText[0]?.title ?? "Dressing Room"}
            width={1920}
            height={1080}
            className="hidden sm:block object-fill object-center"
          />

          <Image
            // src={BgImageText[0]?.image ?? ""}
            src={"/images/Dresssing/Classic/new/Detalle_1.jpg"}
            alt={BgImageText[0]?.title ?? "Dressing Room"}
            width={1080}
            height={1920}
            className="sm:hidden h-[100vh] object-center"
          />

          <div className="absolute inset-0 top-0 flex flex-col items-end z-20 p-8 sm:p-20 justify-end ">
              <div className="flex flex-col justify-end items-end w-[57vw]">
                <h1 className="text-white text-2xl sm:text-7xl font-italiana text-end">{BgImageText[0]?.title ?? ""}</h1>
                <p className="text-white text-sm sm:text-3xl text-end ">{BgImageText[0]?.description ?? "Descripción de prueba"}</p>
              </div>
          </div>
      </div>

      <div className="h-[20vh] w-full" />
    </Container>
  )
}

export default DressingTemplate