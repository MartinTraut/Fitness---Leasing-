import type { Metadata, Viewport } from "next"
import { Mona_Sans } from "next/font/google"

import { Fuss } from "@/components/fuss"
import { Kopf } from "@/components/kopf"
import { KundenAnsage } from "@/components/kunden-wahl"
import { Mobilleiste } from "@/components/mobilleiste"
import { BRANCHEN } from "@/lib/inhalt/branchen"
import { KUNDE_SKRIPT } from "@/lib/kunde-skript"
import { SITE_URL } from "@/lib/site"
import "./globals.css"

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Fitnessraum leasen für Firmen und Hotels | Fitness Leasing", template: "%s | Fitness Leasing" },
  description:
    "Fitnessräume für Firmen, Hotels, Praxen und Behörden: Planung, Geräte, Montage, Wartung und Finanzierung aus einer Hand.",
  formatDetection: { telephone: false },
}

export const viewport: Viewport = { themeColor: "#eff1ec" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${mona.variable} font-sans antialiased motion-safe:scroll-smooth`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: KUNDE_SKRIPT }} />
      </head>
      <body>
        <a href="#inhalt" className="fixed top-2 left-2 z-100 -translate-y-20 bg-graphit px-5 py-3 text-weiss focus:translate-y-0">
          Zum Inhalt springen
        </a>
        <Kopf branchen={BRANCHEN.slice(0, 4).map((b) => ({ titel: b.name, href: `/branchen/${b.slug}` }))} />
        <main id="inhalt" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Fuss />
        <Mobilleiste />
        <KundenAnsage />
      </body>
    </html>
  )
}
