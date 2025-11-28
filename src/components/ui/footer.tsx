"use client"

import type React from "react"

import { Facebook, Globe, Instagram, X, ArrowRightFromLine } from "lucide-react"
import { Button } from "./button"
import Image from "next/image"
import { useState, useRef, useEffect } from "react"
import { useTranslations } from "./TranslationProvider"
import { useTranslation } from "react-i18next"
import { usePathname, useRouter } from "next/navigation"
import i18nConfig from "@/config/i18n-config"
import CatalogSection from "./catalogSection"
import Banner from "./Banner"
import Cotizacion from "./cotizacion"
import { FaPinterest } from "react-icons/fa"

interface Props {
  lastSectionInfo?: any
  landingInfo?: any
}

export const Footer = ({ lastSectionInfo, landingInfo }: Props) => {
  const t = useTranslations()
  const { i18n } = useTranslation()
  const currentLocale = i18n.language
  let partsLocale = [""]
  if (currentLocale?.split("-")) partsLocale = currentLocale?.split("-")
  const router = useRouter()
  const currentPathname = usePathname()
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false)
  const [email, setEmail] = useState<string>("")
  const emailRef = useRef<HTMLInputElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const [scrollFooter, setScrollFooter] = useState(false)
  const pathname = usePathname()
  const locale = (pathname?.split("/")[1] || "en") as string

  useEffect(() => {
    if (!footerRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio
          console.log("📊 Footer visibilidad:", (ratio * 100).toFixed(0) + "%")

          // aquí controlas el punto de activación
          if (ratio >= 0.25) {
            setScrollFooter(true)
          } else {
            setScrollFooter(false)
          }
        })
      },
      {
        root: null, // 👈 viewport
        rootMargin: "0px 0px -100px 0px", // 👈 empieza a disparar antes de que entre/salga del todo
        threshold: Array.from({ length: 21 }, (_, i) => i / 20),
        // 👆 [0, 0.05, 0.1, ..., 1] → 5% en 5%
      },
    )

    observer.observe(footerRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = async (newLocale: string) => {
    // Cookie creation
    const days = 30
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    const expires = date.toUTCString()
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`

    if (currentLocale === i18nConfig.defaultLocale && !i18nConfig.prefixDefault) {
      router.push("/" + newLocale + currentPathname)
    } else {
      router.push(currentPathname.replace(`/${currentLocale}`, `/${newLocale}`))
    }
    console.log("current", partsLocale[0])
    if (!i18nConfig.locales.includes(partsLocale[0]) || !partsLocale[0]) {
      router.push("/en" + currentPathname)
    }
    router.refresh()
  }

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    if (event) {
      event.preventDefault()
    }
    console.log("Correo enviado:", email)
  }

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setEmail(value)
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      console.log("Correo invalido")
    }
    console.log(email)
  }

  const rutaActual = currentPathname == "/en" || currentPathname == "/es"
  const colorText = "text-white"

  console.log("object", lastSectionInfo?.[0]?.footerColor)

  return (
    <div ref={sectionRef} className="relative pt-20">
      {/* Fondo animado */}

      <div
        className={`
      absolute inset-0 z-0
      transition-opacity duration-1000 ease-in-out
      ${scrollFooter ? "opacity-100" : "opacity-0"}
    `}
        style={{
          background: `linear-gradient(to top, ${lastSectionInfo?.[0]?.footerColor || "#5A3E28"}, white)`,
        }}
      />
                <div className="absolute -bottom-[0%] right-[1%] items-center justify-center pt-4 md:pt-auto md:justify-end opacity-10 pointer-events-none">
            <Image
              src="/images/Logos_material/HB-LOGOS-BLANCO-2-mid.png"
              alt="HBLogo"
              className="h-auto w-[300px] sm:w-[250px] md:w-[420px] lg:w-[500px] xl:w-[700px]"
              width={400}
              height={200}
            />
          </div>
      <footer
        id="siteFooter"
        ref={footerRef}
        className={`relative ${rutaActual ? "pt-[100vh] sm:pt-[120vh] md:pt-[150vh] lg:pt-[180vh] xl:pt-[200vh]" : "pt-[60vh] sm:pt-[70vh] md:pt-[80vh] lg:pt-[90vh]"} text-white`}
      >
        {rutaActual ? (
          <>
            <CatalogSection bg="bg-transparent" lastSectionInfo={lastSectionInfo} landingInfo={landingInfo} />
            <Banner lastSectionInfo={lastSectionInfo?.[0]} />
          </>
        ) : (
          <div className="w-full -mt-[80vh] sm:-mt-[100vh]">
          <Cotizacion lastSectionInfo={lastSectionInfo} />
          </div>
        )}
          {/* <div className="hidden md:block sm:absolute -bottom-[25%] md:-bottom-[86%] lg:-bottom-[40%] xl:-bottom-[45%] -right-[8%] md:right-[1%] lg:-right-[4%] items-center justify-center pt-4 md:pt-auto md:justify-end opacity-10 pointer-events-none">
            <Image
              src="/images/Logos_material/HB-LOGOS-BLANCO-2-mid.png"
              alt="HBLogo"
              className="h-auto w-[200px] sm:w-[250px] md:w-[420px] lg:w-[500px] xl:w-[700px]"
              width={400}
              height={200}
            />
          </div> */}
     <div className="relative z-10 max-w-8xl lg:w-[90vw] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div
              className={`${colorText} col-span-1 md:col-span-2 text-center md:text-left flex flex-col justify-start`}
            >
              {/* <div className="border-4 border-purple-500"> */}
              <p className="text-shadow-lg/30 mb-6 max-w-4xl mx-auto md:mx-0 text-center tracking-[0.08em] md:text-left md:text-3xl font-semibold font-italiana">
                {t("common:footer.text")} 
                <br />
                <span className="text-4xl font-bold font-italiana">
                {t("common:footer.name")}
                </span>
              </p>
              {/* </div> */}
              <div>
                <Button
                  variant={"secondary"}
                  size={"default"}
                  onClick={() => router.push(`/${locale}/AboutUs`)}
                  className="bg-white/10 border-white/20 text-lg text-white hover:bg-white/20 hover:text-white"
                >
                  About Us
                </Button>
              </div>

              {/* Mobile Language Button */}
              {/* <div className="mt-6 md:hidden">
                <Button
                  onClick={() => setIsLanguageModalOpen(true)}
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Language
                </Button>
              </div> */}
            </div>

            {/* Contact Info & Social */}
            <div className="flex flex-col justify-center items-center  md:items-end md:justify-start md:gap-0 col-span-1 md:col-span-2 lg:pt-28">
              {/* <div className="flex justify-end items-center border-4 border-blue-400">
              <h3 className="text-shadow-lg/50 text-2xl font-normal mb-1 text-center md:text-right">
                {t("common:footer.text")}  <br/>
                <span className="font-bold">{t("common:footer.name")}</span>{" "}
              </h3>
              </div> */}
              <div className="flex flex-row gap-2 items-center justify-center lg:justify-end w-full max-w-lg h-20 lg:-mt-28">
                <form onSubmit={handleSubmit} className="flex-1">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder={t("common:footer.email")}
                    value={email}
                    onChange={handleChangeEmail}
                    className="w-full bg-white/40 hover:bg-white/30 transition-all ease-in-out duration-500 rounded-lg h-14 border-2 border-white py-2 px-4 font-semibold text-base sm:text-lg
                   placeholder-black/20"
                  />
                </form>
                <button
                  type="submit"
                  onClick={() => handleSubmit()}
                  className="p-4 bg-white/40 hover:bg-white/30 rounded-lg transition-colors duration-200 flex-shrink-0"
                  aria-label="Send email"
                >
                  <ArrowRightFromLine className={`${colorText} h-5 w-5`} />
                </button>
              </div>
              <div className="flex flex-col justify-center items-center md:justify-end md:items-end pt-4 md:pt-auto mb-40 -mt-10">
                <div>

                <div className="flex justify-start items-center mt-6 md:hidden -ml-32 scale-[65%]">
                <Button
                  onClick={() => setIsLanguageModalOpen(true)}
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Language
                </Button>
              </div>
              <br />
                  <div
                    className={`flex space-x-4 justify-center md:justify-end `}
                    style={{ color: lastSectionInfo?.[0]?.footerColor || "#5A3E28" }}
                  >
                    <a href="#" className="bg-white/80 hover:bg-white p-2 rounded-md transition-colors duration-200">
                      <Facebook className={`h-6 w-6 opacity-80`} />
                    </a>
                    <a href="#" className="bg-white/80 hover:bg-white p-2 rounded-md transition-colors duration-200">
                      <Instagram className={`h-6 w-6 opacity-80`} />
                    </a>
                    <a href="#" className="bg-white/80 hover:bg-white p-2 rounded-md transition-colors duration-200">
                      <X className={`h-6 w-6 opacity-80`} />
                    </a>
                    <a href="#" className="bg-white/80 hover:bg-white p-2 rounded-md transition-colors duration-200">
                      <FaPinterest className={`h-6 w-6 opacity-80`} />
                    </a>
                  </div>

                  <div className="hidden md:block mt-4">
                    <div className="flex justify-end items-end">
                      <Button
                        onClick={() => setIsLanguageModalOpen(true)}
                        variant="outline"
                        className="bg-white/10 border-white/20 text-lg text-white hover:bg-white/20 hover:text-white"
                        // style={{ color: lastSectionInfo?.[0]?.footerColor || "#5A3E28" }}
                      >
                        <Globe className="h-4 w-4 mr-2" />
                        Language
                      </Button>
                    </div>
                  </div>
                  {/* <div className="md:hidden flex items-center justify-center pt-4 md:pt-auto md:justify-end opacity-20">
                  <Image
                    src="/images/Logos_material/HB-LOGOS-BLANCO-2.png"
                    alt="HBLogo"
                    width={150}
                    height={150}
                  />
                </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>



        <div className="border-t-2 border-white/35 mt-4" />
        <div className="flex justify-center items-end pt-2 text-center">
            <p className={`${colorText}`}>&copy; {new Date().getFullYear()} HARMONI BUILDERS. All rights reserved.</p>
        </div>
      </footer>

      {/* Language Selection Modal */}
      {isLanguageModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 transition-opacity duration-300 ease-in-out">
          <div className="bg-white rounded-lg max-w-md w-full p-6 transform transition-all duration-300 ease-in-out scale-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Select Language</h3>
              <button onClick={() => setIsLanguageModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-3">
              {[
                { code: "en", name: "English", flag: "🇺🇸" },
                { code: "es", name: "Español", flag: "🇪🇸" },
              ].map((language) => (
                <button
                  key={language.code}
                  onClick={() => {
                    handleChange(language.code)
                    setIsLanguageModalOpen(false)
                  }}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-left"
                >
                  <span className="text-2xl">{language.flag}</span>
                  <span className="text-gray-900 font-medium">{language.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
