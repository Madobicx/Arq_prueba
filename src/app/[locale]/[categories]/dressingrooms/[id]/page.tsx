import { dressing } from "@/lib/data"
import { notFound } from "next/navigation"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"
import { DressingTemplate } from "../DressingTemplate"

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DressingRoomDetail({ params }: Props) {
  const { id } = await params;
  const dressingRoom = dressing.find((k) => k.id === id)
  if (!dressingRoom) return notFound()

  return (
    <>
      <Header />
      <BackToTopButton />
      <DressingTemplate
        resourcesImagesHeader={dressingRoom.resourcesImagesHeader}
        hotspotsPorImagen={dressingRoom.hotspotsPorImagen}
        kitchenItems={dressingRoom.kitchenItems}
        imageTextBg={dressingRoom.imageTextBg}
        imageTextSlides={dressingRoom.imageTextSlides}
        BgImageText={dressingRoom.BgImageText}
      />
      <Footer />
    </>
  )
}
