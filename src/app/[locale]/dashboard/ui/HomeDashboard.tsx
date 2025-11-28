"use client"

import { LayoutDashboard, Users, FileText, Palette, ImageIcon, Info, MenuIcon } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  dataUsers: any;
}

export default function DashboardHome({ dataUsers }: Props) {
  const quickLinks = [
    {
      title: "User Management",
      description: "Manage admin users and permissions",
      icon: Users,
      href: "/dashboard/users",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Content Sections",
      description: "Edit homepage content sections",
      icon: FileText,
      href: "/dashboard/content",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Navigation Menu",
      description: "Configure site navigation",
      icon: MenuIcon,
      href: "/dashboard/navigation",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Theme Settings",
      description: "Customize colors and appearance",
      icon: Palette,
      href: "/dashboard/theme",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Catalog Management",
      description: "Manage featured catalog items",
      icon: ImageIcon,
      href: "/dashboard/catalog",
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "Community Section",
      description: "Edit community section",
      icon: Info,
      href: "/dashboard/community",
      color: "from-pink-500 to-rose-500",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black p-8 md:p-12">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "url('/images/Logos_material/HB-LOGOS-BLANCO-2.svg')",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
            Welcome to Harmoni Builders Dashboard
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl text-pretty">
            Manage your website content, users, and settings all in one place. Select a section below to get started.
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/5 backdrop-blur-xl border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm font-medium">Total Sections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">6</div>
            <p className="text-xs text-gray-400 mt-1">Active content sections</p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 backdrop-blur-xl border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm font-medium">Admin Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{dataUsers?.count}</div>
            <p className="text-xs text-gray-400 mt-1">Active administrators</p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 backdrop-blur-xl border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm font-medium">Catalog Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">3</div>
            <p className="text-xs text-gray-400 mt-1">Featured in catalog</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link key={link.href} href={link.href}>
                <Card className="bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all duration-300 h-full group cursor-pointer">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-white text-lg">{link.title}</CardTitle>
                    <CardDescription className="text-gray-400">{link.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Getting Started */}
      <Card className="bg-white/5 backdrop-blur-xl border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5" />
            Getting Started
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 text-gray-300">
            <p className="text-sm">
              <span className="font-semibold text-white">1. Content Sections:</span> Start by customizing your homepage
              content sections with images, titles, and descriptions.
            </p>
            <p className="text-sm">
              <span className="font-semibold text-white">2. Theme Settings:</span> Choose your brand colors and see them
              applied across your site in real-time.
            </p>
            <p className="text-sm">
              <span className="font-semibold text-white">3. Catalog:</span> Select which sections to feature in your
              catalog showcase.
            </p>
            <p className="text-sm">
              <span className="font-semibold text-white">4. Navigation:</span> Configure your site menu and navigation
              structure.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
