import type { Metadata, Viewport } from "next"
import { Outfit, Inter } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
})

export const metadata: Metadata = {
  title: "AI Master - קורסים דיגיטליים מתקדמים",
  description:
    "גלה את הקורסים הדיגיטליים המקיפים והמקצועיים ביותר בישראל ללימוד בינה מלאכותית. מהבסיס ועד לרמה המקצועית ביותר.",
}

export const viewport: Viewport = {
  themeColor: "#050a1b",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${outfit.variable} ${inter.variable} font-sans`}>{children}</body>
    </html>
  )
}
