import { zenith } from "@/lib/data"
import { notFound } from "next/navigation"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"
import { ZenithTemplate } from "../ZenithTemplate"

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ZenithHomeDetail({ params }: Props) {
  const { id } = await params;
  const zenithHome = zenith.find((k) => k.id === id)
  if (!zenithHome) return notFound()

  return (
    <>
      <Header />
      <BackToTopButton />
      <ZenithTemplate
        resourcesImagesHeader={zenithHome.resourcesImagesHeader}
        hotspotsPorImagen={zenithHome.hotspotsPorImagen}
        kitchenItems={zenithHome.kitchenItems}
        imageTextBg={zenithHome.imageTextBg}
        imageTextSlides={zenithHome.imageTextSlides}
      />
      <Footer />
    </>
  )
}
