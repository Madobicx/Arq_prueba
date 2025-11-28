import { entertainment } from "@/lib/data"
import { EntretainmentTemplate } from "./EntretainmentTemplate"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"

export default function EntertainmentLoungesPage() {
  const entertainmentLounge = entertainment[0] // vista por defecto

  return (
    <>
      {/* <Header />
      <BackToTopButton /> */}
      <EntretainmentTemplate
        resourcesImagesHeader={entertainmentLounge.resourcesImagesHeader}
        hotspotsPorImagen={entertainmentLounge.hotspotsPorImagen}
        kitchenItems={entertainmentLounge.kitchenItems}
        imageTextBg={entertainmentLounge.imageTextBg}
        imageTextSlides={entertainmentLounge.imageTextSlides}
      />
      {/* <Footer /> */}
    </>
  )
}
