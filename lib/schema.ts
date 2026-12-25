import type { Frage } from "./inhalt/faq"
import { RAEUME } from "./inhalt/raeume"
import { FIRMA, SITE_URL } from "./site"

type Knoten = Record<string, unknown>
const id = (x: string) => ({ "@id": `${SITE_URL}/#${x}` })
export const absolut = (pfad: string) => `${SITE_URL}${pfad === "/" ? "" : pfad}`

export type Brotkrume = { titel: string; href: string }

const LAENDER = ["Deutschland", "Österreich", "Schweiz"].map((name) => ({ "@type": "Country", name }))

const organisation: Knoten = {
  "@type": ["Organization", "LocalBusiness"],
  ...id("firma"),
  name: FIRMA.name,
  url: SITE_URL,
  logo: { "@type": "ImageObject", ...id("logo"), url: `${SITE_URL}/logo.png`, width: 707, height: 164 },
  image: `${SITE_URL}/img/mokni-bad-wildbad.webp`,
  description:
    "Planung, Lieferung, Montage, Wartung und Finanzierung von Fitnessräumen für Firmen, Hotels, Praxen und Behörden.",
  telephone: "+4979319929834",
  email: FIRMA.email,
  vatID: FIRMA.ustId,
  priceRange: "ab 190 € netto im Monat",
  address: {
    "@type": "PostalAddress",
    streetAddress: FIRMA.strasse,
    postalCode: FIRMA.plz,
    addressLocality: FIRMA.ort,
    addressRegion: "Baden-Württemberg",
    addressCountry: "DE",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "19:30",
  },
  areaServed: LAENDER,
  employee: id("kellner"),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+4979319929834",
    email: FIRMA.email,
    availableLanguage: "de",
    areaServed: ["DE", "AT", "CH"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    ...id("angebote"),
    name: "Fitnessräume nach Fläche",
    itemListElement: RAEUME.map((r) => ({
      "@type": "Offer",
      name: `Fitnessraum mit ${r.flaeche} m²`,
      url: `${SITE_URL}/preise`,
      eligibleCustomerType: "https://schema.org/Business",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: r.preis,
        priceCurrency: "EUR",
        unitCode: "MON",
        valueAddedTaxIncluded: false,
      },
      itemOffered: { "@type": "Service", name: `Planung und Ausstattung, ${r.flaeche} m²`, provider: id("firma") },
    })),
  },
}

const person: Knoten = {
  "@type": "Person",
  ...id("kellner"),
  name: FIRMA.inhaber,
  jobTitle: "Geschäftsführung",
  worksFor: id("firma"),
}

const website: Knoten = {
  "@type": "WebSite",
  ...id("website"),
  url: SITE_URL,
  name: "Fitness Leasing",
  inLanguage: "de-DE",
  publisher: id("firma"),
}

export function seitenGraph(o: {
  pfad: string
  titel: string
  beschreibung: string
  typ?: string
  krumen?: Brotkrume[]
  faq?: Frage[]
  mehr?: Knoten[]
}) {
  const url = absolut(o.pfad)
  const graph: Knoten[] = [
    organisation,
    person,
    website,
    {
      "@type": o.typ ?? "WebPage",
      "@id": `${url}#seite`,
      url,
      name: o.titel,
      description: o.beschreibung,
      inLanguage: "de-DE",
      isPartOf: id("website"),
      about: id("firma"),
      ...(o.krumen && { breadcrumb: { "@id": `${url}#pfad` } }),
    },
  ]
  if (o.krumen)
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#pfad`,
      itemListElement: [{ titel: "Start", href: "/" }, ...o.krumen].map((k, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: k.titel,
        item: absolut(k.href),
      })),
    })
  if (o.faq)
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "de-DE",
      isPartOf: { "@id": `${url}#seite` },
      mainEntity: o.faq.map((f) => ({
        "@type": "Question",
        name: f.frage,
        acceptedAnswer: { "@type": "Answer", text: f.antwort },
      })),
    })
  if (o.mehr) graph.push(...o.mehr)
  return { "@context": "https://schema.org", "@graph": graph }
}

export const dienst = (pfad: string, name: string, beschreibung: string, zielgruppe?: string): Knoten => ({
  "@type": "Service",
  "@id": `${absolut(pfad)}#leistung`,
  name,
  description: beschreibung,
  serviceType: name,
  provider: id("firma"),
  areaServed: LAENDER,
  url: absolut(pfad),
  ...(zielgruppe && { audience: { "@type": "BusinessAudience", audienceType: zielgruppe } }),
  hasOfferCatalog: id("angebote"),
})

export const firmaRef = id("firma")
export const personRef = id("kellner")
