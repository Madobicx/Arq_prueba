"use client"

import React from "react"
import { useState, useEffect } from "react"
import Container from "@/components/ui/container"
import {
  CatalogItemHeader,
  CatalogItemHeaderK,
  CatalogItemsWithDotsV3,
} from "@/components/ui/catalogItemsWithDots"
import {ContenidoVideo} from "@/components/contenidoVideo"
import EngineCarousel from "@/components/ui/carousel"
import type { CatalogItemWithDotsProps, Hotspot } from "@/components/ui/catalogItemsWithDots"
import ClickDetector from "@/components/ui/ClickDetector"
import { Button } from "@/components/ui/button"
import ButtonImage from "@/components/ui/buttonImage"


interface KitchenTemplateProps {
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

export const KitchenTemplate = ({
  resourcesImagesHeader,
  hotspotsPorImagen,
  kitchenItems,
  imageTextBg,
  imageTextSlides,
}: KitchenTemplateProps) => {

 
  return (
    <Container>

      <CatalogItemHeaderK
        images={resourcesImagesHeader}
        hotspots={hotspotsPorImagen}
      />
      <ButtonImage />


        <ContenidoVideo />
        <EngineCarousel slides={imageTextSlides} imageTextBg={imageTextBg} />

      <div className="h-[20vh] w-full" />
  

  
    </Container>
  )
}
