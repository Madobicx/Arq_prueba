"use client"
import SectionLg from '@/components/ui/section_lg';
import ParallaxVideo from '@/components/ui/VideoParallax';
import { useEffect, useRef, useState } from 'react';
import Mostrador from '@/components/ui/Mostrador';
import ProductCarousel from '@/components/ui/productCarousel';
import FloatingCartButton from "@/components/ui/FloatingCartButton";
import MotoScroll from "@/components/ui/MotoScroll";
// import { images } from "@/lib/images"

interface Slide {
  id: number
  image: string
  title: string
  description: string
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Title_1",
    description: "description_1",
    image: "/images/OutdoorCollection/1_SALA.jpg",
  },
  {
    id: 2,
    title: "Title_2",
    description: "description_2",
    image: "/images/OutdoorCollection/2_SALA.jpg",
  },
  {
    id: 3,
    title: "Title_3",
    description: "description_3",
    image: "/images/OutdoorCollection/3_SALA.jpg",
  },
  {
    id: 4,
    title: "Title_4",
    description: "description_4",
    image: "/images/OutdoorCollection/4_SALA.jpg",
  },
    {
    id: 5,
    title: "Title_2",
    description: "description_2",
    image: "/images/OutdoorCollection/2_SALA.jpg",
  },
  {
    id: 6,
    title: "Title_3",
    description: "description_3",
    image: "/images/OutdoorCollection/3_SALA.jpg",
  },
  {
    id: 7,
    title: "Title_4",
    description: "description_4",
    image: "/images/OutdoorCollection/4_SALA.jpg",
  },
]

export const OutdoorCollection = () => {
  return (
    <div className="w-full bg-[#5A3E28]/50">
        <ParallaxVideo />
            <MotoScroll zipFile='/frames/frames.zip'/>

        <SectionLg
        bgImage='/images/OutdoorCollection/4_SALA.jpg'
        infoPosition='bottom-right'
        description=''
        extraText=''
        title='Title_1'
        pointer='cursor-auto'
        />

        <Mostrador />
        <ProductCarousel 
        slides={slides}
        />

        <FloatingCartButton />
    </div>
  );
}

export default OutdoorCollection;