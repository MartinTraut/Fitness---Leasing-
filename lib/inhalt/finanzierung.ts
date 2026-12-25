export type Modell = {
  id: "leasing" | "mietkauf" | "miete" | "kauf"
  name: string
  kurz: string
  text: string
  liquiditaet: string
  eigentum: string
  steuer: string
  bilanz: string
  laufzeit: string
  ende: string
  passt: string
}

export const MODELLE: Modell[] = [
  {
    id: "leasing",
    name: "Leasing",
    kurz: "Feste Rate, geringe Anfangsinvestition",
    text: "Sie nutzen den Raum gegen eine gleichbleibende Monatsrate. Auch bei steigenden Zinsen ändert sie sich nicht. Wartung lässt sich in die Rate aufnehmen.",
    liquiditaet: "Hoch: keine oder geringe Anzahlung, konstante Raten",
    eigentum: "Nein, Übernahme am Ende je nach Vertrag möglich",
    steuer: "Raten in der Regel voll als Betriebsausgabe absetzbar",
    bilanz: "In der Regel keine Aktivierung",
    laufzeit: "Üblich sind 36, 48, 54 oder 72 Monate",
    ende: "Zurückgeben, gegen neue Modelle tauschen oder übernehmen",
    passt: "Langfristig geplante Räume, deren Geräte aktuell bleiben sollen",
  },
  {
    id: "miete",
    name: "Miete",
    kurz: "Kurze Bindung, flexibel anpassbar",
    text: "Sie mieten für einen vereinbarten Zeitraum und passen die Ausstattung an Saison, Auslastung oder Belegschaft an. Gut für Testphasen und Übergangslösungen.",
    liquiditaet: "Sehr hoch: nur laufende Mietzahlungen",
    eigentum: "Nein",
    steuer: "Miete in der Regel voll als Betriebsausgabe absetzbar",
    bilanz: "Keine Aktivierung, kein Anlagevermögen",
    laufzeit: "Kurz- oder langfristig, nach Vereinbarung",
    ende: "Zurückgeben, tauschen, verlängern oder übernehmen",
    passt: "Pilotprojekte, Saisonbetrieb, unklarer Bedarf",
  },
  {
    id: "mietkauf",
    name: "Mietkauf",
    kurz: "In Raten zum Eigentum",
    text: "Vom ersten Tag an sind Sie wirtschaftlicher Eigentümer. Mit der letzten Rate gehören Ihnen die Geräte auch rechtlich. Die Mehrwertsteuer auf die Gesamtsumme wird zu Beginn fällig.",
    liquiditaet: "Mittel: meist Anzahlung plus Raten",
    eigentum: "Ja, geht mit der letzten Rate auf Sie über",
    steuer: "Abschreibung und Zinsanteil der Raten",
    bilanz: "Aktivierung im Anlagevermögen",
    laufzeit: "Feste Laufzeit nach Vereinbarung",
    ende: "Die Geräte gehören Ihnen",
    passt: "Betreiber, die dauerhaft in eigene Ausstattung investieren",
  },
  {
    id: "kauf",
    name: "Kauf",
    kurz: "Einmal zahlen, frei verfügen",
    text: "Sie erwerben die Ausstattung direkt und entscheiden allein über Nutzung und Austausch. Günstiger wird es mit Leasingrückläufern, Ausstellungs- und Jahresgeräten.",
    liquiditaet: "Gering: volle Investition zu Beginn",
    eigentum: "Ja, sofort",
    steuer: "Abschreibung über die Nutzungsdauer",
    bilanz: "Aktivierung im Anlagevermögen",
    laufzeit: "Keine",
    ende: "Entfällt",
    passt: "Unternehmen mit freiem Budget und langem Planungshorizont",
  },
]

export const ZIELE = [
  { id: "liquide", titel: "Kapital schonen", modell: "leasing" },
  { id: "flexibel", titel: "Flexibel bleiben", modell: "miete" },
  { id: "eigentum", titel: "Eigentum aufbauen", modell: "mietkauf" },
  { id: "sofort", titel: "Sofort besitzen", modell: "kauf" },
] as const

/** Privat: Leasing und Mietkauf nennt die alte Website nur für Gewerbekunden, für Privatkunden
 *  Kauf oder Finanzierung über Santander (Seiten Raumkonzepte, Leasing und Mietkauf, AGB).
 *  TODO vor dem Livegang: Santander-Finanzierung vom Kunden bestätigen lassen. */
export const MODELLE_PRIVAT = [
  {
    id: "kauf",
    ziel: "Einmal zahlen",
    name: "Kauf",
    kurz: "Die Geräte gehören Ihnen sofort",
    text: "Sie kaufen einzelne Geräte oder die ganze Ausstattung. Günstiger wird es mit Leasingrückläufern, Ausstellungs- und Jahresgeräten. Fragen Sie nach dem aktuellen Bestand.",
    zeilen: [
      ["Eigentum", "Ja, sofort"],
      ["Auswahl", "Neu oder gebraucht, vom einzelnen Gerät bis zum ganzen Raum"],
      ["Preis", "Nach Geräteauswahl, steht in Ihrem Angebot"],
    ],
  },
  {
    id: "raten",
    ziel: "In Raten zahlen",
    name: "Ratenzahlung",
    kurz: "Finanzierung über die Santander Consumer Bank",
    text: "Sie verteilen den Kaufpreis auf Monatsraten. Die Finanzierung läuft über die Santander Consumer Bank und setzt eine positive Bonitätsprüfung voraus.",
    zeilen: [
      ["Voraussetzung", "Bonitätsprüfung durch die Bank"],
      ["Laufzeit", "Nach Vereinbarung"],
      ["Konditionen", "Stehen in Ihrem Angebot"],
    ],
  },
] as const
