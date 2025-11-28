import type React from "react"
import { Space_Grotesk } from "next/font/google"
import "./../../[locale]/globals.css"
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className={spaceGrotesk.variable}>
      <div
        className={`min-h-screen bg-background text-foreground antialiased ${spaceGrotesk.className}`}
        style={{
          background: '#000',//'linear-gradient(to right, #ff6b6b, #4ecdc4, #45b7d1)',
          minHeight: '100vh'
        }}
      >
        {children}
      </div>
    </div>
  )
}