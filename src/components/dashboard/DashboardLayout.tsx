"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Users, FileText, Navigation, Palette, LogOut, Menu, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { logout } from "@/actions/auth/logout"

interface DashboardLayoutProps {
  children: ReactNode
  activeTab: string
  setActiveTab: (tab: string) => void
  session: any
  locale: string // ⭐ Agregar locale como prop
}

export function DashboardLayout({
  children,
  activeTab,
  setActiveTab,
  session,
  locale
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)

      // ⭐ Llamar a la Server Action de logout
      const result = await logout()

      if (result.success) {
        // Limpiar localStorage si tienes datos ahí
        if (typeof window !== 'undefined') {
          localStorage.clear()
        }

        // Redirigir al login con el locale correcto
        router.push(`/${locale}/login`)
        router.refresh() // Refrescar para limpiar cualquier cache
      } else {
        console.error("Logout failed:", result.error)
        // Aún así redirigir al login
        router.push(`/${locale}/login`)
      }
    } catch (error) {
      console.error("Error during logout:", error)
      // En caso de error, igual redirigir
      router.push(`/${locale}/login`)
    } finally {
      setIsLoggingOut(false)
    }
  }

  const navItems = [
    { id: "users", label: "User Management", icon: Users },
    { id: "content", label: "Content Management", icon: FileText },
    { id: "navigation", label: "Navigation", icon: Navigation },
    { id: "theme", label: "Theme Settings", icon: Palette },
  ]

  return (
    <div
      className="min-h-screen flex"
      style={{
        backgroundImage: "url('/bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <div className="absolute inset-0 flex items-center justify-center opacity-85">
          <Image
            src="/images/Logos_material/HB-LOGOS-BLANCO-2.svg"
            alt="Harmoni Builders Logo"
            width={600}
            height={600}
            className="object-contain"
          />
        </div>
        <Button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-black/40 backdrop-blur-xl border border-white/10 text-white hover:bg-black/60 shadow-lg"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:relative w-64 sm:w-72 lg:w-64 xl:w-72 bg-black/40 backdrop-blur-xl border-r border-white/10 transition-transform duration-300 ease-in-out z-40 h-full`}
      >
        <div className="p-4 sm:p-6">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-6 sm:mb-8">
            <Image
              src="/images/Logos_material/HB-LOGOS-BLANCO-2.svg"
              alt="Harmoni Builders"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <div>
              <h1 className="text-white font-semibold text-base sm:text-lg">Harmoni Builders</h1>
              <p className="text-white/60 text-xs sm:text-sm">Dashboard</p>
            </div>
          </div>

          <div className="mb-6 p-3 bg-white/10 rounded-xl border border-white/10">
            <p className="text-white/60 text-xs mb-1">Signed in as</p>
            <p className="text-white font-medium text-sm">{session.user.name}</p>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-200 ${activeTab === item.id
                    ? "bg-white/20 text-white border border-white/20"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 my-6 mx-3">
          <Button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 rounded-xl text-xs sm:text-sm py-2 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingOut ? (
              <>
                <div className="w-3 h-3 sm:w-4 sm:h-4 mr-2 border-2 border-red-200 border-t-transparent rounded-full animate-spin" />
                Logging out...
              </>
            ) : (
              <>
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Logout
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 p-4 sm:p-6 lg:p-8 lg:ml-0">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 h-full overflow-auto mt-12 lg:mt-0">
          {children}
        </div>
      </div>
    </div>
  )
}