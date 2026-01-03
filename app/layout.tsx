import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Manoj Kumar - CAD Automation Consultant | AutoCAD, CATIA & NX Expert",
  description:
    "Professional CAD automation consultant specializing in AutoCAD, CATIA, and NX automation. Save 250+ engineering hours per week with custom automation solutions.",
  keywords: [
    "CAD automation",
    "AutoCAD consultant",
    "CATIA automation",
    "NX automation",
    "Excel to CAD",
    "engineering consultant India",
  ],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
