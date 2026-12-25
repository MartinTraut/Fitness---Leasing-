/** Raumgrößen und Monatspreise: Quelle ist die Preisseite der alten Website.
 *  Personenzahl folgt der dort genannten Faustregel von 8 bis 10 m² pro Person. */
export type RaumId = "30" | "50" | "70" | "90" | "p15" | "p20" | "p30" | "p40"
export type Raum = {
  id: RaumId
  flaeche: number
  /** Monatsrate, nur für Gewerbekunden. Private Räume haben bewusst keinen Betrag. */
  preis?: number
  personen: string
  masse: [breite: number, tiefe: number]
  ausstattung: string[]
  text: string
  bild: string
  bildAlt: string
}

export const PREIS_BEDINGUNG =
  "Netto je Monat bei Leasing oder Mietkauf, 54 Monate Laufzeit, 10 % Anzahlung, 15 % Restwert. Nur für Gewerbekunden."

export const RAEUME: (Raum & { preis: number })[] = [
  {
    id: "30",
    flaeche: 30,
    preis: 190,
    personen: "3",
    masse: [6, 5],
    ausstattung: ["Laufband", "Ergometer", "Multistation", "Kurzhanteln", "Matte"],
    text: "Der Einstieg: ein Ausdauergerät, ein Rad oder Rudergerät, eine Multistation und eine freie Fläche für Matte und Hanteln.",
    bild: "/img/raum-30.webp",
    bildAlt: "Visualisierung eines Fitnessraums mit rund 30 m²: Ergometer, Kraftstation und Hantelablage vor einer Holzwand",
  },
  {
    id: "50",
    flaeche: 50,
    preis: 590,
    personen: "5 bis 6",
    masse: [8, 6.25],
    ausstattung: ["2 Laufbänder", "Crosstrainer", "Ergometer", "Multistation", "Rudergerät", "Bank und Kurzhanteln", "Matte"],
    text: "Kraft und Ausdauer bekommen eigene Zonen. Diese Größe passt zu vielen Hotels und mittelständischen Betrieben.",
    bild: "/img/raum-50.webp",
    bildAlt: "Visualisierung eines Fitnessraums mit 50 m²: Laufband, Kabelzug und Indoor-Bike vor einer Fensterfront",
  },
  {
    id: "70",
    flaeche: 70,
    preis: 740,
    personen: "7 bis 8",
    masse: [10, 7],
    ausstattung: ["3 Laufbänder", "Crosstrainer", "2 Ergometer", "Multistation", "Beinpresse", "Rack mit Langhantel", "Rudergerät", "Bank und Kurzhanteln", "2 Matten"],
    text: "Platz für Zirkeltraining und kleine Gruppen, dazu geführte Kraftgeräte für Einsteiger und freie Gewichte für Geübte.",
    bild: "/img/raum-70.webp",
    bildAlt: "Visualisierung eines Fitnessraums mit rund 70 m²: Kraftstation, Laufband, Crosstrainer und Rudergerät",
  },
  {
    id: "90",
    flaeche: 90,
    preis: 890,
    personen: "9 bis 11",
    masse: [11.25, 8],
    ausstattung: ["3 Laufbänder", "2 Crosstrainer", "2 Ergometer", "Multistation", "Brustpresse", "Beinpresse", "Rack mit Langhantel", "2 Rudergeräte", "Bank und Kurzhanteln", "3 Matten"],
    text: "Ein vollwertiger Trainingsbereich mit getrennten Zonen für Ausdauer, Kraft und Beweglichkeit.",
    bild: "/img/raum-90.webp",
    bildAlt: "Visualisierung eines großen Fitnessraums mit Hantelbereich, Ausdauergeräten und Kraftzone",
  },
]

/** Planungsbeispiele für zuhause. Keine Angaben der alten Website: Dort gibt es für
 *  Privatkunden weder Raumpakete noch Monatsraten, deshalb steht hier kein Preis. */
export const RAEUME_PRIVAT: Raum[] = [
  {
    id: "p15",
    flaeche: 15,
    personen: "1 bis 2",
    masse: [5, 3],
    ausstattung: ["Laufband", "Ergometer", "Kurzhanteln", "Matte"],
    text: "Passt in ein Gäste- oder Arbeitszimmer: zwei Ausdauergeräte, Hanteln und eine freie Fläche für die Matte.",
    bild: "/img/planer-p15.webp",
    bildAlt: "Modell eines privaten Fitnessraums mit 15 m²: Laufband, Ergometer, Kurzhanteln und Matte",
  },
  {
    id: "p20",
    flaeche: 20,
    personen: "2",
    masse: [5, 4],
    ausstattung: ["Laufband", "Ergometer", "Multistation", "Kurzhanteln", "Matte"],
    text: "Mit einer Multistation kommt Krafttraining für den ganzen Körper dazu, ohne dass Sie viele Einzelgeräte brauchen.",
    bild: "/img/planer-p20.webp",
    bildAlt: "Modell eines privaten Fitnessraums mit 20 m²: Laufband, Ergometer, Multistation, Kurzhanteln und Matte",
  },
  {
    id: "p30",
    flaeche: 30,
    personen: "3",
    masse: [6, 5],
    ausstattung: ["Laufband", "Crosstrainer", "Ergometer", "Multistation", "Bank und Kurzhanteln", "Matte"],
    text: "Ausdauer und Kraft haben eigene Bereiche. Bank und Hanteln ergänzen die geführten Übungen.",
    bild: "/img/planer-p30.webp",
    bildAlt: "Modell eines privaten Fitnessraums mit 30 m²: Laufband, Crosstrainer, Ergometer, Multistation, Bank und Matte",
  },
  {
    id: "p40",
    flaeche: 40,
    personen: "4 bis 5",
    masse: [8, 5],
    ausstattung: ["Laufband", "Crosstrainer", "Ergometer", "Rudergerät", "Multistation", "Bank und Kurzhanteln", "2 Matten"],
    text: "Ein ganzer Trainingsbereich im Haus, in dem die Familie gleichzeitig trainieren kann.",
    bild: "/img/planer-p40.webp",
    bildAlt: "Modell eines privaten Fitnessraums mit 40 m²: Ausdauergeräte, Rudergerät, Multistation, Bank und Matten",
  },
]

export const RAEUME_FUER = { firma: RAEUME as Raum[], privat: RAEUME_PRIVAT }

/** Gewählter Raum der Kundenart, ohne Wahl die zweite Größe wie im Planer */
export const raumFuer = (kunde: "firma" | "privat", id?: string): Raum =>
  RAEUME_FUER[kunde].find((r) => r.id === id) ?? RAEUME_FUER[kunde][1]

export const preisText = (n: number) => n.toLocaleString("de-DE")
