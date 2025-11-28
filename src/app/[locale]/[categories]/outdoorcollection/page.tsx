import { kitchens } from "@/lib/data"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { BackToTopButton } from "@/components/ui/BackToTopButton"
import OutdoorCollection from "./outdoorCTemplate"

export default function OudoorPage() {

  return (
    <>
      <Header />
      <BackToTopButton />
      <OutdoorCollection />
      <Footer />
    </>
  )
}
