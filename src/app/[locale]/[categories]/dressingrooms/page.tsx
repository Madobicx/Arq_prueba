import { dressing, kitchens } from "@/lib/data"
import { DressingTemplate } from "./DressingTemplate"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"

export default function DressingRoomsPage() {
  const dressingRoom = dressing[0] 
  console.log("Dressing Room Data:", dressingRoom)
  return (
    <>
      <Header />
      <BackToTopButton />
      <DressingTemplate
        resourcesImagesHeader={dressingRoom.resourcesImagesHeader}
        hotspotsPorImagen={dressingRoom.hotspotsPorImagen}
        kitchenItems={dressingRoom.kitchenItems}
        imageTextBg={dressingRoom.imageTextBg}
        BgImageText={dressingRoom.BgImageText}
        imageTextSlides={dressingRoom.imageTextSlides}
      />
      <Footer />
    </>
  )
}
