import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar"
import type { ReactNode } from "react"
import { auth } from "../../../../auth";
import { redirect } from "next/navigation";
// import "./../../[locale]/globals.css"

interface DashboardLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function DashboardLayout({ children, params }: DashboardLayoutProps) {
  const { locale } = await params;

  const session = await auth();

  if (!session?.user) {
    redirect(`/${locale}/login`)
  }

  return (
    <div
      className="min-h-screen flex relative"
      style={{
        background: '#000',//'linear-gradient(to right, #ff6b6b, #4ecdc4, #45b7d1)',
        minHeight: '100vh'
      }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/Logos_material/HB-LOGOS-BLANCO-2.svg')",
          backgroundSize: "30%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.1,
          pointerEvents: "none",
        }}
      />
      <div className="bg-white/20 rounded-2xl">
        <DashboardSidebar user={session.user} locale={locale} />
      </div>

      <div className="flex-1 p-4 sm:p-6 lg:p-8 relative z-10">
        <div className="bg-white/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-4rem)] overflow-auto">
          {children}
        </div>
      </div>
    </div>
  )
}


// backdrop-blur-2xl rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl