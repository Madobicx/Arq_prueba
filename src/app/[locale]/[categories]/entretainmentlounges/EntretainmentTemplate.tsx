"use client"

import React from "react"
import Container from "@/components/ui/container"
import {
  CatalogItemHeader,
  CatalogItemsWithDotsV3,
} from "@/components/ui/catalogItemsWithDots"
import {ContenidoVideo} from "@/components/contenidoVideo"
import EngineCarousel from "@/components/ui/carousel"
import type { CatalogItemWithDotsProps, Hotspot } from "@/components/ui/catalogItemsWithDots"

interface EntretainmentTemplateProps {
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
}

export const EntretainmentTemplate = ({
  resourcesImagesHeader,
  hotspotsPorImagen,
  kitchenItems,
  imageTextBg,
  imageTextSlides,
}: EntretainmentTemplateProps) => {
  console.log("EntretainmentTemplate Props:", {
    resourcesImagesHeader,
    hotspotsPorImagen,
    kitchenItems,
    imageTextBg,
    imageTextSlides,
  })
  return (
    <Container>
      <CatalogItemHeader
        images={resourcesImagesHeader}
        hotspots={hotspotsPorImagen}
      />

      <ContenidoVideo />

      <EngineCarousel slides={imageTextSlides} imageTextBg={imageTextBg}/>

      <div className="h-[20vh] w-full" />
    </Container>
  )
}
