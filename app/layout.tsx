import type React from "react"
import type { Metadata } from "next"
import { Geist, Pixelify_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify" })

export const metadata: Metadata = {
  title: "Muhammad Choudhry - Computer Science Graduate",
  description:
    "Portfolio and CV of Muhammad Choudhry, a computer science graduate in Belfast. Explore my web, mobile, data and Unity projects, education, and experience.",
  icons: {
    icon: "/mark.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${pixelify.variable}`}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
