import type { NextConfig } from "next"

import { ARTIKEL } from "./lib/inhalt/ratgeber"

/** Adressen der alten Shopware-Seite. Reihenfolge zählt: Der letzte Eintrag fängt alle
 *  früheren Produkt- und Kategorieseiten auf. */
const ALT: [string, string][] = [
  ["/de", "/"],
  ["/de/zielgruppen", "/branchen"],
  ["/de/zielgruppen/fuer-firmen", "/branchen/firmen"],
  ["/de/zielgruppen/fuer-hotels", "/branchen/hotels"],
  ["/de/zielgruppen/fuer-feuerwehren", "/branchen/feuerwehr"],
  ["/de/zielgruppen/fuer-polizei-inspektionen", "/branchen/polizei"],
  ["/de/zielgruppen/fuer-bundeswehr", "/branchen/bundeswehr"],
  ["/de/fitnessraeume-fuer-unternehmen", "/branchen/firmen"],
  ["/de/raeume-und-loesungen/:rest*", "/raumkonzepte"],
  ["/de/leasing-miete/:rest*", "/finanzierung"],
  ["/de/leasing-und-mietkauf", "/finanzierung"],
  ["/de/fitnessgeraete-mieten", "/finanzierung"],
  ["/de/preise", "/preise"],
  ["/de/referenzen", "/referenzen"],
  ["/de/kontakt/ueber-uns", "/ueber-uns"],
  ["/de/kontakt/:rest*", "/kontakt"],
  ["/de/impressum", "/impressum"],
  ["/de/datenschutz", "/datenschutz"],
  ["/de/agb", "/agb"],
  ["/de/versandkosten", "/agb"],
  ["/de/liefer/versandkosten", "/agb"],
  ["/de/widerrufsrecht", "/widerrufsrecht"],
  ["/de/widerrufsformular", "/widerrufsrecht"],
  ...ARTIKEL.map((a): [string, string] => [`/de/blog/${a.alt_slug}`, `/ratgeber/${a.slug}`]),
  ["/de/blog/:rest*", "/ratgeber"],
  ["/de/zielgruppen/:rest*", "/branchen"],
  ["/de/referenzen/:rest*", "/referenzen"],
  ["/de/preise/:rest*", "/preise"],
  ["/de/:rest*", "/geraete"],
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [85] },
  redirects: async () => ALT.map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: async () => [
    {
      source: "/:pfad*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
  ],
}

export default nextConfig
