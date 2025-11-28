"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import JSZip from "jszip"

gsap.registerPlugin(ScrollTrigger)

interface ScrollSequenceProps {
  zipFile: string 
}

export default function MotoScroll({ zipFile }: ScrollSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [frameURLs, setFrameURLs] = useState<string[]>([])
  const [bgImage, setBgImage] = useState<string>("")

  useEffect(() => {
    async function loadZip() {
      try {
        const res = await fetch(zipFile)
        const blob = await res.blob()
        const zip = await JSZip.loadAsync(blob)
        const images: { name: string; url: string }[] = []

        for (const [name, file] of Object.entries(zip.files)) {
          if (/\.(png|jpg|jpeg|webp)$/i.test(name)) {
            const blob = await file.async("blob")
            const url = URL.createObjectURL(blob)
            images.push({ name, url })
          }
        }

        // aqui se ordenan los nombres secuenciales para no perderse
        images.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

        const urls = images.map((i) => i.url)
        setFrameURLs(urls)
        setBgImage(urls[urls.length - 1]) // ultima imagencita
      } catch (err) {
        console.error("Error al cargar el ZIP:", err)
      }
    }

    loadZip()
  }, [zipFile])

  useEffect(() => {
    if (frameURLs.length === 0) return

    const canvas = canvasRef.current!
    const context = canvas.getContext("2d")!
    const container = containerRef.current!
    const frameCount = frameURLs.length
    const imageSeq = { frame: 0 }

    const images: HTMLImageElement[] = frameURLs.map((url) => {
      const img = new Image()
      img.src = url
      return img
    })

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const drawScaled = (img: HTMLImageElement) => {
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const x = canvas.width / 2 - (img.width / 2) * scale
      const y = canvas.height / 2 - (img.height / 2) * scale
      context.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        x,
        y,
        img.width * scale,
        img.height * scale
      )
    }

    const render = () => {
      const frame = Math.floor(imageSeq.frame)
      const img = images[frame]
      if (img.complete) {
        context.clearRect(0, 0, canvas.width, canvas.height)
        drawScaled(img)
      }
    }

    gsap.to(imageSeq, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: container,
        scrub: 0.5,
        pin: true,
        end: "500%",
        onLeave: () => {
          const lastImg = images[frameCount - 1]
          context.clearRect(0, 0, canvas.width, canvas.height)
          drawScaled(lastImg)
          gsap.to(canvas, { opacity: 0, duration: 1.5 })
        },
        onEnterBack: () => {
          gsap.to(canvas, { opacity: 1, duration: 0.8 })
        },
      },
      onUpdate: render,
    })

    images[0].onload = render

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      render()
    }

    window.addEventListener("resize", handleResize)
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
      window.removeEventListener("resize", handleResize)
    }
  }, [frameURLs])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-black overflow-hidden"
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute top-0 left-0 z-10 transition-opacity duration-700"
      />

    </section>
  )
}
