import { zenith } from "@/lib/data"
import { ZenithTemplate } from "./ZenithTemplate"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"

export default function ZenithHomePage() {
  const zenithHome = zenith[0] // vista por defecto

  return (
    <>
      {/* <Header /> */}
      {/* <BackToTopButton /> */}
      <ZenithTemplate
        resourcesImagesHeader={zenithHome.resourcesImagesHeader}
        hotspotsPorImagen={zenithHome.hotspotsPorImagen}
        kitchenItems={zenithHome.kitchenItems}
        imageTextBg={zenithHome.imageTextBg}
        imageTextSlides={zenithHome.imageTextSlides}
      />
      {/* <Footer /> */}
    </>
  )
}
