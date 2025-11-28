import { kitchens } from "@/lib/data"
import { notFound } from "next/navigation"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"
import { KitchenTemplate } from "../KitchenTemplate"
import SocialMediaFAB from "@/components/ui/ButtomSocial"

interface Props {
  params: Promise<{ id: string }>;
}

export default async function KitchenDetail({ params }: Props) {
  const { id } = await params;
  const kitchen = kitchens.find((k) => k.id === id)
  if (!kitchen) return notFound()

  return (
    <>
      <Header />
      <BackToTopButton />
      <SocialMediaFAB />
      <KitchenTemplate
        resourcesImagesHeader={kitchen.resourcesImagesHeader}
        hotspotsPorImagen={kitchen.hotspotsPorImagen}
        kitchenItems={kitchen.kitchenItems}
        imageTextBg={kitchen.imageTextBg}
        imageTextSlides={kitchen.imageTextSlides}
      />
      <Footer />
    </>
  )
}
