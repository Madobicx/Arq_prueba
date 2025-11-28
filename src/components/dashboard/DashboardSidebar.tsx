"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Users, FileText, Navigation, Palette, LogOut, Menu, X, Grid3x3, Info, Home, Building2, Trees, Tv, Shirt, ChefHat, ChevronDown, ChevronRight } from "lucide-react"
import Image from "next/image"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { logout } from "@/actions/auth/logout"

interface SubItem {
    id: string
    label: string
    path?: string
    children?: SubItem[]
}

interface NavItem {
    id: string
    label: string
    icon: any
    path?: string
    children?: SubItem[]
}

interface DashboardSidebarProps {
    user?: {
        name?: string
    }
}

interface Props {
    user: any;
    locale: string;
}

export function DashboardSidebar({ user, locale }: Props) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [expandedSection, setExpandedSection] = useState<string | null>(null)
    const [expandedSubSection, setExpandedSubSection] = useState<string | null>(null)
    const currentUser = user?.name || "John Doe"
    const searchParams = useSearchParams()
    const currentSection = searchParams.get("section")
    const pathname = usePathname()
    const router = useRouter()

    const toggleSection = (sectionId: string) => {
        setExpandedSection((prev) => (prev === sectionId ? null : sectionId))
    }

    const toggleSubSection = (subSectionId: string) => {
        setExpandedSubSection((prev) => (prev === subSectionId ? null : subSectionId))
    }

    const handleLogout = async () => {
        try {

            const result = await logout()

            if (result.success) {
                // Limpiar localStorage si tienes datos ahí
                if (typeof window !== 'undefined') {
                    localStorage.clear()
                }

                router.push(`/${locale}/login`)
                router.refresh()
            } else {
                console.error("Logout failed:", result.error)
                router.push(`/${locale}/login`)
            }
        } catch (error) {
            console.error("Error during logout:", error)
            router.push(`/${locale}/login`)
        } finally {
        }
    }

    const navItems: NavItem[] = [
        { id: "users", label: "User Management", icon: Users, path: `/${locale}/dashboard/users` },
        {
            id: "homepage",
            label: "Home Page",
            icon: Home,
            children: [
                { id: "content", label: "Content Sections", path: `/${locale}/dashboard/content` },
                { id: "catalog", label: "Catalog Section", path: `/${locale}/dashboard/catalog` },
                { id: "community", label: "Community Section", path: `/${locale}/dashboard/community` },
                { id: "navigation", label: "Navigation", path: `/${locale}/dashboard/navigation` },
                { id: "theme", label: "Theme Settings", path: `/${locale}/dashboard/theme` },
            ],
        },
        {
            id: "kitchens",
            label: "Kitchens",
            icon: ChefHat,
            children: [
                {
                    id: "elara",
                    label: "Elara",
                    children: [
                        {
                            id: "catalog-dots",
                            label: "Catalog with Dots",
                            path: `/${locale}/dashboard/kitchens/modern?section=catalog-dots`,
                        },
                        {
                            id: "gallery",
                            label: "Gallery Management",
                            path: `/${locale}/dashboard/kitchens/modern?section=gallery`,
                        },
                        {
                            id: "specifications",
                            label: "Specifications",
                            path: `/${locale}/dashboard/kitchens/modern?section=specifications`,
                        },
                    ],
                },
                { id: "classic-kitchen", label: "Classic Kitchen", path: `/${locale}/dashboard/kitchens/classic` },
                { id: "custom-kitchen", label: "Custom Kitchen", path: `/${locale}/dashboard/kitchens/custom` },
            ],
        },
        {
            id: "dressing-rooms",
            label: "Dressing Rooms",
            icon: Shirt,
            children: [
                { id: "modern-dressing", label: "Modern Dressing Room", path: `/${locale}/dashboard/dressing-rooms/modern` },
                { id: "classic-dressing", label: "Classic Dressing Room", path: `/${locale}/dashboard/dressing-rooms/classic` },
                { id: "custom-dressing", label: "Custom Dressing Room", path: `/${locale}/dashboard/dressing-rooms/custom` },
            ],
        },
        {
            id: "entertainment",
            label: "Entertainment Lounges",
            icon: Tv,
            children: [
                {
                    id: "modern-entertainment",
                    label: "Modern Entertainment Lounge",
                    path: `/${locale}/dashboard/entertainment/modern`,
                },
                {
                    id: "classic-entertainment",
                    label: "Classic Entertainment Lounge",
                    path: `/${locale}/dashboard/entertainment/classic`,
                },
                {
                    id: "custom-entertainment",
                    label: "Custom Entertainment Lounge",
                    path: `/${locale}/dashboard/entertainment/custom`,
                },
            ],
        },
        {
            id: "zenith",
            label: "Zenith Home",
            icon: Building2,
            children: [
                { id: "modern-zenith", label: "Modern Zenith Home", path: `/${locale}/dashboard/zenith/modern` },
                { id: "classic-zenith", label: "Classic Zenith Home", path: `/${locale}/dashboard/zenith/classic` },
                { id: "custom-zenith", label: "Custom Zenith Home", path: `/${locale}/dashboard/zenith/custom` },
            ],
        },
        {
            id: "outdoor",
            label: "Outdoor Collection",
            icon: Trees,
            children: [],
        },
    ]

    const handleNavigation = (path: string) => {
        router.push(path)
        setSidebarOpen(false)
    }

    useEffect(() => {
        if (pathname && currentSection) {
            navItems.forEach((item: any) => {
                if (item.children) {
                    item.children.forEach((child: any) => {
                        if (child.children) {
                            child.children.forEach((subChild: any) => {
                                if (subChild.path && pathname.includes(subChild.path.split("?")[0])) {
                                    setExpandedSection(item.id)
                                    setExpandedSubSection(child.id)
                                }
                            })
                        } else if (child.path && pathname === child.path) {
                            setExpandedSection(item.id)
                        }
                    })
                }
            })
        }
    }, [pathname, currentSection])

    return (
        <>
            {/* Mobile Menu Button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <Button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="bg-black/40 backdrop-blur-xl border border-white/10 text-white hover:bg-black/60 shadow-lg"
                >
                    {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
            </div>

            {/* Sidebar */}
            <div
                className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:relative w-64 sm:w-72 lg:w-64 xl:w-72 bg-black/40 backdrop-blur-xl border-r border-white/10 transition-transform duration-300 ease-in-out z-40 h-screen overflow-y-auto`}
            >
                <div className="p-4 sm:p-6">
                    {/* Logo */}
                    <div className="flex items-center space-x-3 mb-6 sm:mb-8 mt-12 lg:mt-0">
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
                        <p className="text-white font-medium text-sm">{currentUser}</p>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-2">
                        {navItems.map((item) => {
                            const Icon = item.icon
                            const isExpanded = expandedSection === item.id
                            const hasChildren = item.children && item.children.length > 0
                            const isActive = item.path ? pathname === item.path : false

                            return (
                                <div key={item.id}>
                                    {/* Parent Item */}
                                    <button
                                        onClick={() => {
                                            if (hasChildren) {
                                                toggleSection(item.id)
                                            } else if (item.path) {
                                                handleNavigation(item.path)
                                            }
                                        }}
                                        className={`w-full flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-200 ${isActive
                                                ? "bg-white/20 text-white border border-white/20"
                                                : "text-white/70 hover:bg-white/10 hover:text-white"
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                            <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                                        </div>
                                        {hasChildren && (
                                            <div className="transition-transform duration-200">
                                                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                            </div>
                                        )}
                                    </button>

                                    {/* Child Items */}
                                    {hasChildren && isExpanded && (
                                        <div className="ml-4 mt-1 space-y-1 border-l-2 border-white/10 pl-2">
                                            {item.children?.map((child) => {
                                                const isChildActive = pathname === child.path
                                                const hasSubChildren = child.children && child.children.length > 0
                                                const isSubExpanded = expandedSubSection === child.id

                                                return (
                                                    <div key={child.id}>
                                                        <button
                                                            onClick={() => {
                                                                if (hasSubChildren) {
                                                                    toggleSubSection(child.id)
                                                                } else if (child.path) {
                                                                    handleNavigation(child.path)
                                                                }
                                                            }}
                                                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm transition-all duration-200 ${isChildActive
                                                                    ? "bg-white/20 text-white border border-white/20"
                                                                    : "text-white/60 hover:bg-white/10 hover:text-white"
                                                                }`}
                                                        >
                                                            <span>{child.label}</span>
                                                            {hasSubChildren && (
                                                                <div className="transition-transform duration-200">
                                                                    {isSubExpanded ? (
                                                                        <ChevronDown className="w-3 h-3" />
                                                                    ) : (
                                                                        <ChevronRight className="w-3 h-3" />
                                                                    )}
                                                                </div>
                                                            )}
                                                        </button>

                                                        {hasSubChildren && isSubExpanded && (
                                                            <div className="ml-3 mt-1 space-y-1 border-l-2 border-white/10 pl-2">
                                                                {child.children?.map((subChild) => {
                                                                    const subChildSection = subChild.path?.split("section=")[1]
                                                                    const isSubChildActive =
                                                                        pathname.includes(subChild.path?.split("?")[0] || "") &&
                                                                        (!subChildSection || currentSection === subChildSection)

                                                                    return (
                                                                        <button
                                                                            key={subChild.id}
                                                                            onClick={() => subChild.path && handleNavigation(subChild.path)}
                                                                            className={`w-full flex items-center space-x-2 px-2 py-1.5 rounded-lg text-xs transition-all duration-200 ${isSubChildActive
                                                                                    ? "bg-white/20 text-white border border-white/20"
                                                                                    : "text-white/50 hover:bg-white/10 hover:text-white"
                                                                                }`}
                                                                        >
                                                                            <span>{subChild.label}</span>
                                                                        </button>
                                                                    )
                                                                })}
                                                            </div>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </nav>
                </div>

                <div className="sticky bottom-0 bg-black/40 backdrop-blur-xl rounded-xl">
                    <Button
                        onClick={handleLogout}
                        className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 rounded-xl text-xs sm:text-sm py-2 sm:py-3"
                    >
                        <LogOut className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div className="lg:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setSidebarOpen(false)} />
            )}
        </>
    )
}
