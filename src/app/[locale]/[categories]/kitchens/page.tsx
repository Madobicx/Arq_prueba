import { kitchens } from "@/lib/data"
import { KitchenTemplate } from "./KitchenTemplate"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"

export default function KitchensPage() {
  const kitchen = kitchens[0] 

  return (
    <>
      {/* <Header />
      <BackToTopButton /> */}
      
      <KitchenTemplate
        resourcesImagesHeader={kitchen.resourcesImagesHeader}
        hotspotsPorImagen={kitchen.hotspotsPorImagen}
        kitchenItems={kitchen.kitchenItems}
        imageTextBg={kitchen.imageTextBg}
        imageTextSlides={kitchen.imageTextSlides}
      />
      {/* <Footer /> */}
    </>
  )
}
