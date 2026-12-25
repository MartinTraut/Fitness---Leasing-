/** Felder und Prüfung der Anfrage, gemeinsam für Formular und Server. */
export type Kunde = "firma" | "privat"
type Wahl = readonly { wert: string; titel: string }[]

export const KUNDEN_WAHL: readonly { wert: Kunde; titel: string }[] = [
  { wert: "firma", titel: "Firma" },
  { wert: "privat", titel: "privat" },
]
export const BRANCHEN_WAHL = ["Firma", "Hotel", "Praxis oder Reha", "Feuerwehr, Polizei, Bundeswehr", "Verein oder Schule", "Wohnanlage"] as const
export const RAUM_WAHL: Record<Kunde, Wahl> = {
  firma: [
    { wert: "30", titel: "um 30 m²" },
    { wert: "50", titel: "um 50 m²" },
    { wert: "70", titel: "um 70 m²" },
    { wert: "90", titel: "ab 90 m²" },
    { wert: "offen", titel: "Noch offen" },
  ],
  privat: [
    { wert: "geraet", titel: "Einzelnes Gerät" },
    { wert: "p15", titel: "um 15 m²" },
    { wert: "p20", titel: "um 20 m²" },
    { wert: "p30", titel: "um 30 m²" },
    { wert: "p40", titel: "ab 40 m²" },
    { wert: "offen", titel: "Noch offen" },
  ],
}
export const MODELL_WAHL: Record<Kunde, Wahl> = {
  firma: [
    { wert: "leasing", titel: "Leasing" },
    { wert: "miete", titel: "Miete" },
    { wert: "mietkauf", titel: "Mietkauf" },
    { wert: "kauf", titel: "Kauf" },
    { wert: "beratung", titel: "Bitte beraten" },
  ],
  privat: [
    { wert: "kauf", titel: "Kauf" },
    { wert: "raten", titel: "Ratenzahlung" },
    { wert: "beratung", titel: "Bitte beraten" },
  ],
}

export type Anfrage = {
  kunde: Kunde
  branche: string
  raum: string
  modell: string
  name: string
  firma: string
  email: string
  telefon: string
  ort: string
  nachricht: string
}
export type Textfeld = Exclude<keyof Anfrage, "kunde">
export type Fehler = Partial<Record<keyof Anfrage, string>>

export const LEERE_ANFRAGE: Anfrage = {
  kunde: "firma", branche: "", raum: "", modell: "", name: "", firma: "", email: "", telefon: "", ort: "", nachricht: "",
}

export const LAENGE: Record<Textfeld, number> = {
  branche: 60, raum: 20, modell: 20, name: 120, firma: 160, email: 200, telefon: 60, ort: 120, nachricht: 4000,
}

export function saeubern(roh: unknown): Anfrage {
  const r = (roh && typeof roh === "object" ? roh : {}) as Record<string, unknown>
  const a: Anfrage = { ...LEERE_ANFRAGE, kunde: r.kunde === "privat" ? "privat" : "firma" }
  for (const k of Object.keys(LAENGE) as Textfeld[]) {
    const v = typeof r[k] === "string" ? (r[k] as string).trim().slice(0, LAENGE[k]) : ""
    // Zeilenumbrüche nur in der Nachricht, sonst ließen sich Kopfzeilen fälschen
    a[k] = k === "nachricht" ? v : v.replace(/[\r\n]+/g, " ")
  }
  // Firmenangaben gehören nicht in eine private Anfrage, auch wenn sie vorher eingetippt wurden
  if (a.kunde === "privat") a.firma = a.branche = ""
  return a
}

export function pruefen(a: Anfrage): Fehler {
  const f: Fehler = {}
  if (a.kunde === "firma") {
    if (!BRANCHEN_WAHL.some((b) => b === a.branche)) f.branche = "Bitte wählen Sie, wofür der Raum gedacht ist."
    if (a.firma.length < 2) f.firma = "Bitte geben Sie Ihr Unternehmen oder Ihre Einrichtung ein."
  }
  if (!RAUM_WAHL[a.kunde].some((r) => r.wert === a.raum)) f.raum = "Bitte treffen Sie eine Auswahl. „Noch offen“ ist auch in Ordnung."
  if (!MODELL_WAHL[a.kunde].some((m) => m.wert === a.modell)) f.modell = "Bitte wählen Sie eine Möglichkeit oder „Bitte beraten“."
  if (a.name.length < 2) f.name = "Bitte geben Sie Ihren Namen ein."
  if (!/^[^\s@<>,;:"()]+@[a-z0-9äöüß-]+(\.[a-z0-9äöüß-]+)*\.[a-z]{2,}$/i.test(a.email)) f.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein."
  if (a.telefon && !/^[+(\d][\d\s()./-]{5,}$/.test(a.telefon)) f.telefon = "Bitte prüfen Sie die Telefonnummer."
  return f
}

const titel = (liste: Wahl, wert: string) => liste.find((x) => x.wert === wert)?.titel ?? "–"

export const betreff = (a: Anfrage) =>
  a.kunde === "privat" ? `Anfrage privat: ${a.name}` : `Anfrage Firma: ${a.firma}`

export const alsText = (a: Anfrage) =>
  [
    `Kundenart: ${a.kunde === "privat" ? "Privatkunde" : "Firma oder Einrichtung"}`,
    a.kunde === "firma" && `Wofür: ${a.branche || "–"}`,
    `Vorhaben: ${titel(RAUM_WAHL[a.kunde], a.raum)}`,
    `Zahlung: ${titel(MODELL_WAHL[a.kunde], a.modell)}`,
    "",
    `Name: ${a.name}`,
    a.kunde === "firma" && `Unternehmen: ${a.firma}`,
    `E-Mail: ${a.email}`,
    `Telefon: ${a.telefon || "–"}`,
    `PLZ und Ort: ${a.ort || "–"}`,
    "",
    a.nachricht,
  ]
    .filter((z) => z !== false)
    .join("\n")
