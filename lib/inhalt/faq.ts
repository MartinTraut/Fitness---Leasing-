/** nur "privat": steht für Privatkunden an erster Stelle. nur "firma": für Privatkunden ausgeblendet. */
export type Frage = { frage: string; antwort: string; nur?: "firma" | "privat" }

const EINZELGERAET: Frage = {
  frage: "Kann ich als Privatperson auch nur ein einzelnes Laufband oder eine Kraftstation für zuhause bekommen?",
  antwort:
    "Ja. Schreiben Sie uns, welches Gerät Sie suchen und wohin es soll. Neben Neugeräten gibt es Leasingrückläufer, Ausstellungs- und Jahresgeräte. Die Monatsraten auf dieser Website gelten für Gewerbekunden, privat bekommen Sie ein eigenes Angebot.",
  nur: "privat",
}

export const FAQ_START: Frage[] = [
  {
    frage: "Was kostet ein kompletter Fitnessraum für unsere Firma oder unser Hotel im Monat?",
    antwort:
      "Ein Raum mit 30 m² beginnt bei 190 € netto im Monat, 50 m² bei 590 €, 70 m² bei 740 € und 90 m² bei 890 €. Die Preise gelten für Leasing oder Mietkauf über 54 Monate mit 10 % Anzahlung und 15 % Restwert, nur für Gewerbekunden. Den genauen Betrag bestimmen Geräteauswahl, Laufzeit und Servicepaket.",
    nur: "firma",
  },
  {
    frage: "Wie viel Platz brauchen wir, wenn drei bis vier Personen gleichzeitig trainieren sollen?",
    antwort:
      "Planen Sie 30 bis 40 m² ein. Als Faustregel gelten 8 bis 10 m² pro Person bei gemischtem Kraft- und Ausdauertraining. In Unternehmen nutzen erfahrungsgemäß 5 bis 10 % der Belegschaft den Raum aktiv, in Hotels genügen häufig 25 bis 35 m².",
  },
  {
    frage: "Wie lange dauert es von der ersten Anfrage bis zum fertigen Fitnessraum?",
    antwort:
      "In der Regel 10 bis 16 Wochen, je nach Umfang. Darin enthalten sind Planung, Angebot, Lieferung, Montage und Einweisung. Den Liefertermin stimmen wir auf Ihren Bau- oder Eröffnungsplan ab.",
  },
  {
    frage: "Ist die Wartung der Geräte beim Leasing schon dabei?",
    antwort:
      "Auf Wunsch ja: Wartung und Service lassen sich in die Leasing- oder Mietrate aufnehmen. Gewartet wird in der Regel alle 18 bis 24 Monate. So bleiben die Sicherheitsvorschriften eingehalten und Ausfälle selten.",
    nur: "firma",
  },
  {
    frage: "Was passiert mit den Fitnessgeräten, wenn der Leasingvertrag ausläuft?",
    antwort:
      "Sie geben die Geräte zurück, tauschen sie gegen neue Modelle oder übernehmen sie. Die Leasingbanken bieten am Ende meist eine Kaufoption zum vereinbarten Restwert. Konditionen und Laufzeiten unterscheiden sich je nach Bank, wir helfen beim Vergleich.",
    nur: "firma",
  },
  {
    frage: "Sind wir bei den Geräten an einen bestimmten Hersteller gebunden?",
    antwort:
      "Nein. Wir beraten ohne Herstellerbindung und kombinieren, was zu Nutzung, Fläche und Budget passt. Häufig sind das Life Fitness, Precor, Matrix oder gym80, weil sie in Deutschland ein dichtes Servicenetz haben.",
  },
  {
    frage: "Liefern und montieren Sie auch in Österreich und in der Schweiz?",
    antwort:
      "Ja. Wir liefern und montieren in Deutschland, Österreich und der Schweiz, in weiteren EU-Ländern auf Anfrage. Umgesetzt haben wir unter anderem Projekte in Klosters, Saas-Fee, im Montafon, in Kärnten, Südtirol und Luxemburg.",
  },
  EINZELGERAET,
]

export const FAQ_RAUM: Frage[] = [
  {
    frage: "Was gehört in einen Fitnessraum mit rund 30 m²?",
    antwort:
      "Ein Laufband oder Crosstrainer, ein Fahrrad oder Rudergerät, eine Multistation oder ein Kraftturm und eine kleine Matten- oder Hantelfläche. Dazu kommen Spiegel und auf Wunsch TV oder Musik. Das reicht für etwa drei Personen gleichzeitig.",
  },
  {
    frage: "Kostet die 2D- oder 3D-Planung unseres Fitnessraums extra?",
    antwort:
      "Die 2D-Planung gehört in der Regel zur Beratung. Die 3D-Visualisierung ist eine Zusatzleistung gegen Aufpreis. Setzen wir das Projekt gemeinsam um, wird dieser häufig ganz oder teilweise angerechnet.",
  },
  {
    frage: "Welcher Raum im Gebäude eignet sich am besten als Fitnessraum?",
    antwort:
      "Am besten ein Raum mit Tageslicht, guter Lüftung und freundlicher Gestaltung. Nach unserer Erfahrung werden helle, einladende Räume bis zu 30 bis 40 % häufiger genutzt als dunkle Kellerräume. Auch Akustik, Farbe und Musik sollten früh in die Planung.",
  },
  {
    frage: "Können Sie einen bestehenden Fitnessraum modernisieren, statt neu zu bauen?",
    antwort:
      "Ja. Wir analysieren den vorhandenen Raum, passen das Konzept an und ergänzen oder tauschen Geräte. Um die Entsorgung alter Geräte oder den Verkauf Ihrer gebrauchten Einrichtung kümmern wir uns ebenfalls.",
  },
  {
    frage: "Wie oft müssen gewerblich genutzte Fitnessgeräte gewartet werden?",
    antwort:
      "In der Regel alle 18 bis 24 Monate. Regelmäßige Wartung hält die Sicherheitsvorschriften ein, senkt Ausfallzeiten und mindert Haftungsrisiken. Der Wartungsvertrag kann Teil der Leasingrate sein.",
    nur: "firma",
  },
  {
    frage: "Wer liefert die Geräte und weist unser Team ein?",
    antwort:
      "Unsere Montageteams übernehmen Transport, Aufbau, Ausrichtung und Funktionsprüfung. Bei der Übergabe bekommen Sie eine ausführliche Einweisung in jedes Gerät, auf Wunsch eine eigene Schulung für Ihr Team.",
    nur: "firma",
  },
]

export const FAQ_FINANZ: Frage[] = [
  {
    frage: "Was ist für unser Unternehmen besser: Leasing, Miete oder Mietkauf?",
    antwort:
      "Leasing passt zu langfristig geplanten Räumen mit konstanter Rate, Miete zu Testphasen und wechselndem Bedarf, Mietkauf zu Betreibern, die Eigentum aufbauen wollen. Entscheidend sind Laufzeit, Budget und Nutzung. Wir vergleichen die Varianten für Ihr Projekt.",
    nur: "firma",
  },
  {
    frage: "Kann ich die Leasingrate für Fitnessgeräte steuerlich absetzen?",
    antwort:
      "In der Regel ja: Leasing- und Mietraten sind meist voll als Betriebsausgabe absetzbar. Beim Mietkauf schreiben Sie die Geräte ab und setzen den Zinsanteil an. Wie es in Ihrem Fall aussieht, klärt verbindlich Ihre Steuerberatung.",
    nur: "firma",
  },
  {
    frage: "Welche Laufzeiten sind beim Leasing von Fitnessgeräten üblich?",
    antwort:
      "Die meisten Leasingbanken bieten 36, 48, 54 oder 72 Monate. Miete lässt sich deutlich flexibler vereinbaren, auch kurzfristig.",
    nur: "firma",
  },
  {
    frage: "Können wir während der Laufzeit weitere Geräte dazunehmen?",
    antwort:
      "Ja, je nach Modell. Vor allem bei Miete und flexiblen Leasingverträgen lassen sich Geräte ergänzen oder tauschen, etwa wenn die Belegschaft wächst oder sich die Nutzung ändert.",
    nur: "firma",
  },
  {
    frage: "Sollten wir Ausdauer- und Kraftgeräte unterschiedlich finanzieren?",
    antwort:
      "Oft ja. Bei Ausdauergeräten spielen Software, Technik und Verschleiß eine größere Rolle, deshalb lohnt sich hier Leasing oder Miete. Kraftgeräte halten bei guter Pflege 15 bis 20 Jahre, da kann Kauf wirtschaftlicher sein. Beides lässt sich kombinieren.",
    nur: "firma",
  },
  {
    frage: "Können Behörden und öffentliche Träger Fitnessgeräte leasen oder mieten?",
    antwort:
      "Ja, abhängig von Rahmenbedingungen und Vergabeform. Der Vorteil sind planbare Monatskosten ohne hohe Einmalinvestition aus dem Haushalt.",
    nur: "firma",
  },
  {
    frage: "Kann ich als Privatperson Fitnessgeräte für zuhause leasen?",
    antwort:
      "Nein, Leasing und Mietkauf bieten wir Gewerbekunden an. Privat kaufen Sie die Geräte direkt oder zahlen in Raten über die Santander Consumer Bank, eine positive Bonitätsprüfung vorausgesetzt. Die Konditionen stehen in Ihrem Angebot.",
    nur: "privat",
  },
  EINZELGERAET,
]

export const FAQ_GERAETE: Frage[] = [
  {
    frage: "Welche Fitnessgeräte eignen sich für den Dauereinsatz in Firmen und Hotels?",
    antwort:
      "Geräte in Studioqualität, die für hohe Nutzungsfrequenz gebaut sind. Achten Sie auf Hersteller mit Technikern und Ersatzteilen in Deutschland. Für Einsteiger ohne Aufsicht sind geführte Kraftgeräte mit Steckgewichten ideal, weil sie sich selbst erklären.",
    nur: "firma",
  },
  {
    frage: "Warum finde ich auf Ihrer Website keinen Shop mit Einzelpreisen?",
    antwort:
      "Weil Preis und Auswahl von Raum, Nutzung und Finanzierung abhängen. Wir stellen die Geräte für jedes Projekt zusammen, statt sie einzeln in den Warenkorb zu legen. Einzelne Geräte bekommen Sie trotzdem: Schreiben Sie uns einfach, was Sie suchen.",
  },
  {
    frage: "Gibt es bei Ihnen auch gebrauchte Profi-Fitnessgeräte?",
    antwort:
      "Ja. Neben Neugeräten bieten wir Leasingrückläufer, Ausstellungs- und Jahresgeräte an. Fragen Sie nach dem aktuellen Bestand.",
  },
  {
    frage: "Wie lange halten Profi-Fitnessgeräte bei intensiver Nutzung?",
    antwort:
      "Kraftgeräte erreichen bei fachgerechter Nutzung und regelmäßiger Wartung über 15 bis 20 Jahre, Ausdauergeräte in der Regel mehr als 10 bis 15 Jahre.",
  },
  EINZELGERAET,
]
