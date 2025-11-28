"use client"

import type React from "react"

import { Facebook, Globe, Instagram, X, ArrowRightFromLine } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState } from "react"

interface FooterPreviewProps {
  gradientColor: string
}

export function FooterPreview({ gradientColor }: FooterPreviewProps) {
  const [email, setEmail] = useState<string>("")
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false)

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    if (event) {
      event.preventDefault()
    }
    console.log("Email submitted:", email)
  }

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setEmail(value)
  }

  const lightenColor = (hex: string, percent: number) => {
    const num = Number.parseInt(hex.replace("#", ""), 16)
    const amt = Math.round(2.55 * percent)
    const R = (num >> 16) + amt
    const G = ((num >> 8) & 0x00ff) + amt
    const B = (num & 0x0000ff) + amt
    return (
      "#" +
      (
        0x1000000 +
        (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
        (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
        (B < 255 ? (B < 1 ? 0 : B) : 255)
      )
        .toString(16)
        .slice(1)
    )
  }

  const lighterColor = lightenColor(gradientColor, 40)

  return (
    <div className="relative scale-[1] origin-top">
      <div
        className="absolute inset-0 z-0 transition-all duration-500"
        style={{
          background: `linear-gradient(to top, ${gradientColor}, ${lighterColor})`,
        }}
      />

      <footer className="relative text-white">
        <div className="absolute inset-0">
          <div className="hidden md:block absolute w-1/3 top-[60%] left-[33.33%] md:w-auto md:right-48 md:left-auto lg:right-3 opacity-30">
            <Image
              src="/images/Logos_material/HB-LOGOS-BLANCO-2.svg"
              alt="HBLogo"
              width={520}
              height={520}
              className="object-contain drop-shadow-2xl h-auto w-20 md:w-[18vw]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl lg:w-[60vw] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2 text-center md:text-left flex flex-col justify-center">
              <h3 className="text-shadow-lg/50 text-2xl font-normal mb-1 text-center md:text-left">
                Welcome to <br /> <span className="font-bold">HARMONI BUILDERS</span>
              </h3>
              <p className="text-shadow-lg/30 mb-6 max-w-md mx-auto md:mx-0 text-center md:text-left md:text-lg">
                Crafting architectural excellence with precision and passion
              </p>

              {/* Mobile Language Button */}
              <div className="mt-6 md:hidden">
                <Button
                  onClick={() => setIsLanguageModalOpen(true)}
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Language
                </Button>
              </div>
            </div>

            {/* Contact and Social */}
            <div className="flex flex-col justify-center items-center md:items-end md:justify-start md:gap-0 col-span-1 md:col-span-2">
              <div className="flex flex-row gap-2 items-center justify-center lg:justify-end">
                <form onSubmit={handleSubmit} className="">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={handleChangeEmail}
                    className="w-[100%] bg-white/40 hover:bg-white/30 transition-all ease-in-out duration-500 rounded-lg border-2 border-white py-2 px-4 font-semibold text-lg placeholder-black/20"
                  />
                </form>
                <button
                  type="submit"
                  onClick={() => handleSubmit()}
                  className="p-2 bg-white/40 hover:bg-white/30 rounded-lg transition-colors duration-200"
                  aria-label="Send email"
                >
                  <ArrowRightFromLine className="text-white h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col justify-center items-center md:justify-end md:items-end pt-4 md:pt-auto">
                <div>
                  <div className="flex space-x-4 justify-center md:justify-end text-white">
                    <a href="#" className="hover:text-gray-300 transition-colors duration-200">
                      <Facebook className="h-6 w-6" />
                    </a>
                    <a href="#" className="hover:text-gray-300 transition-colors duration-200">
                      <Instagram className="h-6 w-6" />
                    </a>
                    <a href="#" className="hover:text-gray-300 transition-colors duration-200">
                      <X className="h-6 w-6" />
                    </a>
                  </div>

                  <div className="hidden md:block mt-4">
                    <Button
                      onClick={() => setIsLanguageModalOpen(true)}
                      variant="outline"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      Language
                    </Button>
                  </div>
                </div>

                <div className="md:hidden flex items-center justify-center pt-4 md:pt-auto md:justify-end opacity-20">
                  <Image src="/HB-LOGOS-BLANCO-2.svg" alt="HBLogo" width={150} height={150} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-white/35 mt-4" />
        <div className="py-8 text-center">
          <p className="text-white">&copy; {new Date().getFullYear()} HARMONI BUILDERS. All rights reserved.</p>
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
