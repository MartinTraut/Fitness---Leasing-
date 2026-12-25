export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fitness-leasing.com"
).replace(/\/$/, "")

export const FIRMA = {
  name: "Fitness Leasing GmbH",
  inhaber: "Horst Kellner",
  strasse: "Kirchbergring 62",
  plz: "97999",
  ort: "Igersheim",
  telefon: "07931 992 98 34",
  telefonLink: "tel:+4979319929834",
  mobil: "0160 907 633 92",
  whatsappLink: "https://wa.me/4916090763392",
  email: "info@fitness-leasing.com",
  zeiten: "Montag bis Samstag, 9:30 bis 19:30 Uhr",
  ustId: "DE290432019",
  register: "Amtsgericht Ulm, HRB 729576",
  steuernummer: "52001/30228",
} as const

export const NAVIGATION = [
  { titel: "Raumkonzepte", href: "/raumkonzepte" },
  { titel: "Branchen", href: "/branchen" },
  { titel: "Referenzen", href: "/referenzen" },
  { titel: "Finanzierung", href: "/finanzierung" },
  { titel: "Preise", href: "/preise" },
] as const

export const FUSSNAVIGATION = [
  { titel: "Geräte und Marken", href: "/geraete" },
  { titel: "Ratgeber", href: "/ratgeber" },
  { titel: "Über uns", href: "/ueber-uns" },
  { titel: "Kontakt", href: "/kontakt" },
] as const

export const RECHTLICHES = [
  { titel: "Impressum", href: "/impressum" },
  { titel: "Datenschutz", href: "/datenschutz" },
  { titel: "AGB", href: "/agb" },
  { titel: "Widerrufsrecht", href: "/widerrufsrecht" },
] as const

/** Alle Seiten außer den Rechtstexten haben das Formular am Ende. Von dort führt der Knopf zu /kontakt. */
export const anfrageZiel = (pfad: string) => (RECHTLICHES.some((r) => r.href === pfad) ? "/kontakt" : "#anfrage")
