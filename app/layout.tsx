import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { PwaRegister } from "@/components/ui/pwa-register"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Wesley Santuches | Desenvolvedor Full Stack",
  description:
    "Portfólio profissional de Wesley Santuches, desenvolvedor full stack focado em softwares modernos, SaaS, dashboards, landing pages e soluções digitais.",
  keywords: [
    "Wesley Santuches",
    "Desenvolvedor Full Stack",
    "Next.js",
    "React",
    "TypeScript",
    "TailwindCSS",
    "Software Developer",
    "SaaS",
    "Dashboards",
    "Sistemas Web",
  ],
  authors: [{ name: "Wesley Santuches" }],
  openGraph: {
    title: "Wesley Santuches | Desenvolvedor Full Stack",
    description:
      "Portfólio profissional de Wesley Santuches, desenvolvedor full stack focado em softwares modernos, SaaS, dashboards, landing pages e soluções digitais.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wesley Santuches | Desenvolvedor Full Stack",
    description:
      "Portfólio profissional de Wesley Santuches, desenvolvedor full stack focado em softwares modernos.",
  },
  robots: "index, follow",
  manifest: "/manifest.json",
  icons: [
    { rel: "icon", url: "/icon.svg", type: "image/svg+xml" },
    { rel: "apple-touch-icon", url: "/icon.svg" },
  ],
  appleWebApp: {
    capable: true,
    title: "Wesley.dev",
    statusBarStyle: "black-translucent",
  },
}

export const viewport = {
  themeColor: "#7c3aed",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased selection:bg-primary/30 selection:text-foreground">
        <PwaRegister />
        <Analytics />
        {children}
      </body>
    </html>
  )
}
