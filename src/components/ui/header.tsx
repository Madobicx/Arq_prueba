"use client"

import type React from "react"

import { Sheet, SheetContent } from "@/components/ui/sheet"
import { useRouter, usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { Button } from "./button"
import Image from "next/image"
import { FiMenu, FiUser, FiChevronDown } from "react-icons/fi"
import { useTranslation } from "react-i18next"
import { Spotlight } from "./Spotlight"
import { motion, useReducedMotion, useAnimationControls } from "framer-motion"
import { AuthModal } from "./AuthModal"

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchRender, setSearchRender] = useState(false)
  const inputSearchRef = useRef<HTMLInputElement>(null) as React.RefObject<HTMLInputElement>
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileOpenSubmenu, setMobileOpenSubmenu] = useState<string | null>(null)
  const { i18n } = useTranslation()
  const currentLocale = i18n.language
  const [locale, setLocale] = useState<string | undefined>("en")
  const router = useRouter()
  const pathname = usePathname()

  const [compact, setCompact] = useState(false)
  const lastYRef = useRef(0)
  const tickingRef = useRef(false)

  const [isHeaderVisible, setIsHeaderVisible] = useState(true)
  const lastScrollYRef = useRef(0)

  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const pathLocale = pathname?.split("/")[1] || "en"
  const isHomePage = pathname === `/${pathLocale}`

  const logo_hb = { logo_image: "/images/Logos_material/HB-LOGOS-BLANCO-3.png" }

  const product = [
    {
      name: "KITCHENS",
      ref: "kitchens",
      onClick: () => {
        router.push(`/${locale}/categories/kitchens`)
        setMobileMenuOpen(false)
      },
      submenu: [
        { label: "Modern Kitchen", path: "/categories/kitchens/modern" },
        { label: "Classic Kitchen", path: "/categories/kitchens/classic" },
        { label: "Custom Design", path: "/categories/kitchens/custom" },
      ],
    },
    {
      name: "DRESSING ROOMS",
      ref: "dressing",
      onClick: () => {
        router.push(`/${locale}/categories/dressing`)
        setMobileMenuOpen(false)
      },
      submenu: [
        { label: "Modern Dressing Room", path: "/categories/dressingrooms/modern" },
        { label: "Classic Dressing Room", path: "/categories/dressingrooms/classic" },
        { label: "Custom Dressing Room", path: "/categories/dressingrooms/custom" },
      ],
    },
    {
      name: "ENTERTAINMENT LOUNGES",
      ref: "entertainment",
      onClick: () => {
        router.push(`/${locale}/categories/entretainment`)
        setMobileMenuOpen(false)
      },
      submenu: [
        { label: "Modern Entertainment", path: "/categories/entretainmentlounges/modern" },
        { label: "Classic Entertainment", path: "/categories/entretainmentlounges/classic" },
        { label: "Custom Entertainment", path: "/categories/entretainmentlounges/custom" },
      ],
    },
    {
      name: "ZENITH HOME",
      ref: "zenith",
      onClick: () => {
        router.push(`/${locale}/categories/zenith`)
        setMobileMenuOpen(false)
      },
      submenu: [
        { label: "Modern Zenith", path: "/categories/zenithome/modern" },
        { label: "Classic Zenith", path: "/categories/zenithome/classic" },
        { label: "Custom Zenith", path: "/categories/zenithome/custom" },
      ],
    },
    {
      name: "OUTDOOR COLLECTION",
      ref: "outdoorcollection",
      onClick: () => {
        router.push(`/${locale}/categories/outdoorcollection`)
        setMobileMenuOpen(false)
      },
    },
  ]

  useEffect(() => {
    const TOP_BG_THRESHOLD = 10
    const COMPACT_THRESHOLD = 120
    const SCROLL_THRESHOLD = 10

    const onScroll = () => {
      const hasOpenModal = document.querySelector('[data-state="open"]')
      if (hasOpenModal) return

      const y = window.scrollY || 0
      if (!tickingRef.current) {
        tickingRef.current = true
        requestAnimationFrame(() => {
          setIsScrolled(y > TOP_BG_THRESHOLD)
          setCompact(y > COMPACT_THRESHOLD)

          // Solo aplicar en páginas que NO sean home
          if (!isHomePage) {
            const scrollDifference = y - lastScrollYRef.current

            // Si scrollea hacia abajo y ha pasado el umbral, ocultar header
            if (scrollDifference > SCROLL_THRESHOLD && y > COMPACT_THRESHOLD) {
              setIsHeaderVisible(false)
            }
            // Si scrollea hacia arriba, mostrar header
            else if (scrollDifference < -SCROLL_THRESHOLD) {
              setIsHeaderVisible(true)
            }
            // Si está cerca del top, siempre mostrar
            else if (y < TOP_BG_THRESHOLD) {
              setIsHeaderVisible(true)
            }

            lastScrollYRef.current = y
          } else {
            // En home, siempre visible
            setIsHeaderVisible(true)
          }

          lastYRef.current = y
          tickingRef.current = false
        })
      }
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [mobileMenuOpen, searchOpen, isHomePage])

  const navActive = isHomePage ? isScrolled || isHovered || authModalOpen || mobileMenuOpen : true

  // --------- Animaciones de entrada (navbar desktop) ----------
  const prefersReducedMotion = useReducedMotion()
  const controls = useAnimationControls()

  const navContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.06,
        delayChildren: prefersReducedMotion ? 0 : 0.15,
      },
    },
  }

  const navItemVariants = {
    hidden: { opacity: isHomePage ? 0 : 1, y: isHomePage ? 8 : 0 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  }

  useEffect(() => {
    const handler = () => controls.start("visible")
    window.addEventListener("header-intro", handler)
    if (!isHomePage) {
      controls.start("visible")
    }
    return () => window.removeEventListener("header-intro", handler)
  }, [controls, isHomePage])


  return (
    <>
      <nav
        id="main-header"
        onMouseEnter={() => isHomePage && setIsHovered(true)}
        onMouseLeave={() => isHomePage && setIsHovered(false)}
        className={[
          "top-0 left-0 w-full h-auto z-50 transition-all duration-300",
          mobileMenuOpen ? "hidden" : isHomePage ? "absolute" : "sticky",
          !isHomePage && !isHeaderVisible ? "-translate-y-full" : "translate-y-0",
          isHomePage
            ? isHovered
              ? "bg-[#d3cfc6] shadow-lg backdrop-blur-sm"
              : "bg-transparent"
            : isScrolled
              ? "bg-[#d3cfc6]/10 shadow-lg backdrop-blur-md"
              : "bg-[#d3cfc6]/40 backdrop-blur-sm",
        ].join(" ")}
      >
        <div className="w-full">
          <div className="flex flex-col w-full px-2">
            {/* ROW PRINCIPAL */}
            <div
              className={[
                "flex items-center justify-between w-full transition-all duration-300",
                compact ? "h-12 sm:h-14 md:h-16 lg:h-16 xl:h-18" : "h-14 sm:h-16 md:h-18 lg:h-20 xl:h-22",
              ].join(" ")}
            >
              {/* Menú móvil */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="flex lg:hidden items-center justify-center h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 ml-2 sm:ml-3 md:ml-4 rounded-md cursor-none transition-colors"
                aria-label="Open menu"
              >
                <FiMenu
                  size={20}
                  className={`sm:text-2xl md:text-[26px] cursor-pointer transition-colors duration-300 ${navActive ? "text-black" : "text-white"}`}
                />
              </button>

              {/* Icono de usuario desktop - Abre modal de auth */}
              <button
                onClick={() => setAuthModalOpen(true)}
                className="hidden lg:flex items-center justify-center h-10 w-10 ml-4 lg:ml-6 xl:ml-8 2xl:ml-10 rounded-md cursor-none transition-colors"
                aria-label="Open authentication"
              >
                <FiUser
                  size={28}
                  className={`cursor-pointer transition-colors duration-300 ${navActive ? "text-black" : "text-white"}`}
                />
              </button>

              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                className="flex-1 flex justify-center items-center"
              >
                <Image
                  src={logo_hb.logo_image || "/placeholder.svg"}
                  alt="Logo"
                  width={200}
                  height={80}
                  className={`transition-all duration-300 cursor-pointer ${navActive ? "invert" : ""} w-24 sm:w-28 md:w-32 lg:w-36 xl:w-44 2xl:w-52 h-auto max-h-12 sm:max-h-14 md:max-h-16 lg:max-h-18 xl:max-h-20`}
                  onClick={() => router.push(`/${locale}/`)}
                  priority
                />
              </motion.div>

              {/* Buscar */}
              <div className="flex items-center justify-end">
                <button
                  // onClick={() => setSearchOpen(!searchOpen)}
                  className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 mr-2 sm:mr-3 md:mr-4 lg:mr-6 xl:mr-8 2xl:mr-10 rounded-md cursor-none transition-colors"
                  aria-label="Search"
                >
                  {/* <FiSearch
                    size={20}
                    className={`sm:text-2xl md:text-[26px] cursor-pointer transition-colors duration-300 ${navActive ? "text-black" : "text-white"}`}
                  /> */}
                </button>
              </div>
            </div>

            {/* SUB-ROW categorías (desktop) con animación de entrada controlada por evento */}
            <div className="hidden lg:flex w-full items-center py-1.5 lg:py-2 ">
              <motion.div
                className="flex items-center justify-between w-full px-6 "
                variants={navContainerVariants}
                initial="hidden"
                animate={controls}
              >
                {product.map((item, index) => (
                  <div
                    key={item.ref}
                    className="relative group"
                    onMouseEnter={() => setOpenMenu(item.ref)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <Button
                      onClick={!item.submenu ? item.onClick : undefined}
                      variant="ghost"
                      className={[
                        isHomePage
                          ? navActive
                            ? "text-black hover:text-black"
                            : "text-white hover:text-white"
                          : "text-black hover:text-black",
                        "font-medium whitespace-nowrap transition-all duration-200",
                        "text-[10px] xl:text-xs 2xl:text-sm",
                        "px-3 py-3 xl:px-3.5 xl:py-3 2xl:px-4 2xl:py-1.5",
                        "flex-shrink-0 h-8 xl:h-9 2xl:h-10 hover:bg-black/5 rounded-none",
                        "mx-0 xl:mx-0 2xl:mx-0",
                        index === 0 ? "ml-4 xl:ml-8 2xl:ml-12" : "",
                        index === product.length - 1 ? "mr-4 xl:mr-8 2xl:mr-12" : "",
                      ].join(" ")}
                    >
                      <motion.span
                        variants={navItemVariants}
                        className={[
                          "truncate leading-tight text-center text-[10px] xl:text-xs 2xl:text-sm",
                          isHomePage ? (navActive ? "text-black" : "text-white") : "text-black",
                          "transition-colors duration-300",
                        ].join(" ")}
                      >
                        {item.name}
                      </motion.span>
                    </Button>

                    {item.submenu && (
                      <div
                        className={[
                          "absolute left-0 top-full mt-1",
                          openMenu === item.ref ? "flex" : "hidden",
                          "group-hover:flex",
                          "flex-col bg-white/30 dark:bg-gray-900/70 text-black dark:text-white",
                          "shadow-[0_8px_32px_0_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]",
                          "border border-white/20 dark:border-gray-700/30",
                          "min-w-[200px] rounded-b-2xl backdrop-blur-4xl backdrop-saturate-150",
                          "z-[100]",
                          "before:content-[''] before:absolute before:-top-2 before:left-0 before:w-full before:h-2",
                        ].join(" ")}
                      >
                        {item.submenu.map((sub, subIndex) => (
                          <button
                            key={subIndex}
                            onClick={() => {
                              router.push(`/${locale}${sub.path}`)
                              setOpenMenu(null)
                            }}
                            className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 hover:bg-white/40 dark:hover:bg-gray-800/60 text-left whitespace-nowrap transition-all duration-200 last:rounded-b-2xl backdrop-blur-sm"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu mobile/tablet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          side="left"
          className="w-full max-w-sm sm:max-w-md bg-white/25 backdrop-blur-4xl shadow-2xl p-0 z-[200] border-none">
          <div className="flex items-center justify-between p-[0.4rem]"></div>
          <nav className="flex flex-col h-full overflow-hidden">
            <div className="flex justify-center items-center py-6 px-4 border-b border-white/10">
              <Image
                src={logo_hb.logo_image || "/placeholder.svg"}
                alt="Logo"
                width={140}
                height={56}
                className="w-48 sm:w-36 h-auto cursor-pointer drop-shadow-lg"
                onClick={() => {
                  router.push(`/${locale}/`)
                  setMobileMenuOpen(false)
                }}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {/* Botón de Login/Registro estilo Liquid Glass ultra transparente */}
              <div className="mb-6 pb-6 border-b border-white/10">
                <Button
                  onClick={() => {
                    setAuthModalOpen(true)
                    setMobileMenuOpen(false)
                  }}
                  className="w-full h-14 bg-white to-black-500/80 hover:from-black-500/80 hover:to-black-600/80 text-black hover:text-white font-semibold rounded-[24px] shadow-gray-400/25 backdrop-blur-2xl transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <FiUser className="mr-2" size={18} />
                  Sign In / Sign Up
                </Button>
              </div>

              <div className="flex flex-col gap-3 w-full mb-6 lg:hidden">
                {product.map((item) => (
                  <div key={item.ref} className="w-full">
                    {/* Botón principal estilo Liquid Glass ultra transparente */}
                    <Button
                      onClick={() => {
                        if (item.submenu) {
                          setMobileOpenSubmenu(mobileOpenSubmenu === item.ref ? null : item.ref)
                        } else {
                          item.onClick()
                        }
                      }}
                      variant="outline"
                      className="justify-between text-left h-14 sm:h-16 text-sm sm:text-base font-semibold w-full px-5 sm:px-6 rounded-[22px] transition-all duration-500 text-black bg-white backdrop-blur-2xl shadow-gray-500 hover:shadow-gray-400/50 hover:scale-[1.01] active:scale-[0.99] border border-white/20 hover:bg-white/35 hover:border-white/30"
                    >
                      <span className="truncate">{item.name}</span>
                      {item.submenu && (
                        <FiChevronDown
                          className={`ml-2 transition-transform duration-500 ease-out ${
                            mobileOpenSubmenu === item.ref ? "rotate-180" : ""
                          }`}
                          size={20}
                        />
                      )}
                    </Button>

                    {/* Submenú expandible estilo Liquid Glass ultra transparente */}
                    {item.submenu && mobileOpenSubmenu === item.ref && (
                      <div className="mt-2 flex flex-col gap-2 bg-white/20 backdrop-blur-2xl rounded-[20px] p-3 shadow-[inset_0_2px_8px_rgba(0,0,0,0.04)] border border-white/15">
                        {item.submenu.map((sub, subIndex) => (
                          <button
                            key={subIndex}
                            onClick={() => {
                              router.push(`/${locale}${sub.path}`)
                              setMobileMenuOpen(false)
                              setMobileOpenSubmenu(null)
                            }}
                            /* 🎯 AQUÍ PUEDES EDITAR EL UNDERLINE DEL HOVER:
                               - Agregar: hover:underline
                               - Remover underline: ya no tiene por defecto
                               - Estilo de underline: decoration-2 decoration-gray-500 underline-offset-4
                               - O usa border-bottom: border-b-2 border-gray-500 en hover
                            */
                            className="text-left py-3.5 px-4 text-sm font-medium text-gray-700 hover:text-gray-600 hover:bg-white/40 rounded-[16px] transition-all duration-300 active:scale-[0.97] backdrop-blur-xl shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-transparent hover:border-white/30"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      {/* Modal de Autenticación */}
      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />

      {/* overlay & search */}
      {searchRender && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-all duration-300"
            onClick={() => setSearchOpen(false)}
          />
          <div
            className="fixed top-40 sm:top-1/3 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center rounded-3xl shadow-2xl w-80 h-16 sm:w-[95vw] sm:max-w-3xl sm:h-20 bg-white/60"
            onClick={(e) => e.stopPropagation()}
          >
            <Spotlight inputRef={inputSearchRef} />
          </div>
        </>
      )}
    </>
  )
}
