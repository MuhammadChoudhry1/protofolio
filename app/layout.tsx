import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Pixelify_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify" })

export const metadata: Metadata = {
  title: "Muhammad Choudhry - Computer Science Graduate",
  description:
    "Portfolio of Muhammad Choudhry, a passionate Computer Science graduate specializing in full-stack development, data analysis, and modern web technologies.",
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${pixelify.variable}`}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
