import type { Metadata } from "next"

export function meta(titel: string, description: string, pfad: string, bild?: string): Metadata {
  return {
    title: titel,
    description,
    alternates: { canonical: pfad },
    openGraph: {
      title: titel,
      description,
      url: pfad,
      siteName: "Fitness Leasing",
      locale: "de_DE",
      type: "website",
      images: [bild ?? { url: "/og.jpg", width: 1200, height: 630, alt: "Fitness Leasing: Modell eines Fitnessraums mit 50 m²" }],
    },
    twitter: { card: "summary_large_image" },
  }
}
