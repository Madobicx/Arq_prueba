import { entertainment } from "@/lib/data"
import { notFound } from "next/navigation"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"
import { EntretainmentTemplate } from "../EntretainmentTemplate"

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EntertainmentLoungeDetail({ params }: Props) {
  const { id } = await params;
  const entertainmentLounge = entertainment.find((k) => k.id === id)
  if (!entertainmentLounge) return notFound()

  return (
    <>
      <Header />
      <BackToTopButton />
      <EntretainmentTemplate
        resourcesImagesHeader={entertainmentLounge.resourcesImagesHeader}
        hotspotsPorImagen={entertainmentLounge.hotspotsPorImagen}
        kitchenItems={entertainmentLounge.kitchenItems}
        imageTextBg={entertainmentLounge.imageTextBg}
        imageTextSlides={entertainmentLounge.imageTextSlides}
      />
      <Footer />
    </>
  )
}
