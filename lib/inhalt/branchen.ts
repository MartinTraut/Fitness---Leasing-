import type { BRANCHEN_WAHL } from "../anfrage"
import type { Frage } from "./faq"

export type Branche = {
  slug: string
  /** Antwort auf die erste Formularfrage */
  wahl: (typeof BRANCHEN_WAHL)[number]
  /** Kurzname für Navigation und Panels */
  name: string
  fuer: string
  titel: string
  metaTitel: string
  metaText: string
  einleitung: string
  panel: string
  bild: string
  alt: string
  fokus?: string
  /** Ausschnitt im schmalen Streifen der Startseite, wenn fokus dort den Kopf abschneidet */
  fokusSchmal?: string
  punkteTitel: string
  punkte: { titel: string; text: string }[]
  flaechenTitel: string
  flaechen: { mass: string; text: string }[]
  hinweis?: { titel: string; text: string }
  referenzen: string[]
  faq: Frage[]
}

export const BRANCHEN: Branche[] = [
  {
    slug: "hotels",
    wahl: "Hotel",
    name: "Hotels",
    fuer: "Hotels",
    titel: "Ein Fitnessraum, den Ihre Gäste wirklich nutzen",
    metaTitel: "Fitnessraum im Hotel einrichten und leasen",
    metaText:
      "Fitnessräume für Hotels: Planung, Geräte, Montage und Leasing aus einer Hand. DEHOGA-Partner in Baden-Württemberg, ab 190 € netto im Monat.",
    einleitung:
      "Geschäftsreisende wollen nach dem Termin trainieren, Urlaubsgäste ihre Routine behalten. Wir planen den Raum passend zu Haus und Fläche und finanzieren ihn über eine feste Monatsrate. Als DEHOGA-Partner in Baden-Württemberg kennen wir den laufenden Hotelbetrieb.",
    panel: "Planung und Montage im laufenden Betrieb",
    bild: "/img/silvretta-klosters.webp",
    alt: "Fitnessraum mit Holzwänden und Multipresse im Parkhotel Silvretta in Klosters",
    fokus: "50% 50%",
    punkteTitel: "Worauf es im Hotel ankommt",
    punkte: [
      { titel: "Selbsterklärende Geräte", text: "Gäste trainieren ohne Einweisung und ohne Aufsicht. Wir wählen Geräte, die sich auf den ersten Blick verstehen lassen." },
      { titel: "60 % Ausdauer", text: "Unsere Empfehlung für die Aufteilung: 60 % Ausdauer, 20 % Kraft, 20 % Rumpf und Beweglichkeit." },
      { titel: "Montage ohne Störung", text: "Im Kempinski Bristol Berlin lief die Anlieferung über die Rezeption, bei vollem Betrieb und ohne den Gästen im Weg zu stehen." },
      { titel: "Zusätzliche Einnahmen", text: "Öffnen Sie den Raum für Externe. Im Mölltaler Hof würden schon zehn Nutzer im Monat die Leasingrate decken." },
    ],
    flaechenTitel: "Typische Flächen im Hotel",
    flaechen: [
      { mass: "25 bis 35 m²", text: "Genügt in vielen Häusern, wenn Ausdauer und Kraft klug kombiniert sind." },
      { mass: "50 m²", text: "Getrennte Zonen für Ausdauer und Kraft, dazu eine freie Fläche für Matten." },
      { mass: "Ab 70 m²", text: "Ein Studio, das auch externe Mitglieder überzeugt." },
    ],
    referenzen: ["mokni-bad-wildbad", "revier-montafon", "silvretta-klosters", "airporthotel-adlershof"],
    faq: [
      {
        frage: "Ab welcher Größe lohnt sich ein eigener Fitnessraum im Hotel?",
        antwort: "Schon ab etwa 25 bis 40 m². Auf dieser Fläche lassen sich Ausdauer- und Krafttraining sinnvoll kombinieren. Wichtiger als die Größe sind Tageslicht, gute Lüftung und eine passende Geräteauswahl.",
      },
      {
        frage: "Sollte ein Hotel seine Fitnessgeräte besser leasen oder mieten?",
        antwort: "Leasing passt zu dauerhaft geplanten Fitnessbereichen mit fester Rate. Miete ist die bessere Wahl, wenn Saison und Auslastung stark schwanken oder Sie das Angebot erst testen möchten.",
      },
      {
        frage: "Können Sie den Fitnessraum einbauen, während das Hotel geöffnet ist?",
        antwort: "Ja. Wir stimmen Transport, Anlieferfenster und Zugänge mit Ihrem Haus ab. Im Kempinski Bristol in Berlin wurde 2018 sogar über die Rezeption angeliefert, ohne den Gästebetrieb zu stören.",
      },
    ],
  },
  {
    slug: "firmen",
    wahl: "Firma",
    name: "Firmen",
    fuer: "Unternehmen",
    titel: "Firmenfitness im eigenen Haus zur festen Monatsrate",
    metaTitel: "Fitnessraum für Unternehmen planen und leasen",
    metaText:
      "Firmenfitness mit eigenem Fitnessraum: ab 10 bis 20 Mitarbeitenden sinnvoll, ab 190 € netto im Monat. Planung, Geräte, Montage und Wartung aus einer Hand.",
    einleitung:
      "Ein eigener Trainingsraum hält Teams gesund, stärkt den Zusammenhalt und zählt im Bewerbungsgespräch. Sinnvoll ist er schon ab etwa 10 bis 20 Mitarbeitenden. Wir planen, liefern und montieren, Sie zahlen eine feste Monatsrate.",
    panel: "Sinnvoll schon ab 10 bis 20 Mitarbeitenden",
    bild: "/img/firmen.webp",
    alt: "Firmenfitnessraum mit Crosstrainern und Kraftgeräten in einem Industriegebäude",
    fokus: "46% 50%",
    punkteTitel: "Was ein Firmen\u00ADfitness\u00ADraum leistet",
    punkte: [
      { titel: "Weniger Wege", text: "Training vor der Arbeit, in der Pause oder nach Feierabend. Niemand fährt dafür noch einmal durch die Stadt." },
      { titel: "Teil des Gesundheits\u00ADmanagements", text: "Regelmäßige Bewegung beugt Rückenbeschwerden vor und baut Stress ab. Beides sind häufige Gründe für Fehltage." },
      { titel: "Argument für Bewerber", text: "Ein sichtbarer Beleg, dass Gesundheit im Unternehmen zählt." },
      { titel: "Für Einsteiger geeignet", text: "Wir wählen Geräte, an denen auch Ungeübte ohne Aufsicht sicher trainieren." },
    ],
    flaechenTitel: "So viel Fläche brauchen Sie",
    flaechen: [
      { mass: "8 bis 10 m² pro Person", text: "Faustregel bei gemischtem Kraft- und Ausdauertraining." },
      { mass: "5 bis 10 % der Belegschaft", text: "So viele nutzen den Raum erfahrungsgemäß aktiv. Daran richtet sich die Größe." },
      { mass: "30 bis 40 m²", text: "Reichen, damit drei bis vier Personen gleichzeitig trainieren." },
    ],
    referenzen: ["boettcher-jena", "goezze-steinfurt", "nokia-berlin", "ilgenfritz-fuchsstadt"],
    faq: [
      {
        frage: "Ab wie vielen Mitarbeitenden lohnt sich ein Fitnessraum in der Firma?",
        antwort: "Bereits ab etwa 10 bis 20 Mitarbeitenden. Entscheidend ist weniger die Betriebsgröße als die Nutzung und eine effiziente Flächenplanung. Als Richtwert trainieren 5 bis 10 % der Belegschaft aktiv.",
      },
      {
        frage: "Sind die Kosten für einen Firmenfitnessraum steuerlich absetzbar?",
        antwort: "In der Regel ja. Leasing- und Mietraten gelten meist voll als Betriebsausgabe, beim Mietkauf werden Abschreibung und Zinsanteil angesetzt. Die verbindliche Einordnung trifft Ihre Steuerberatung.",
      },
      {
        frage: "Wie bringen wir das Team dazu, den Fitnessraum auch zu nutzen?",
        antwort: "Mit flexiblen Öffnungszeiten, einem hellen Raum und kleinen Anlässen wie Kursen oder Team-Challenges. Räume mit Tageslicht werden nach unserer Erfahrung deutlich häufiger genutzt als Kellerräume.",
      },
    ],
  },
  {
    slug: "praxen",
    wahl: "Praxis oder Reha",
    name: "Praxen und Reha",
    fuer: "Praxen und Reha-Einrichtungen",
    titel: "Medizinische Trainingsgeräte für Praxis und Reha",
    metaTitel: "Geräte für Physiotherapie und Reha leasen",
    metaText:
      "Ausstattung für Physiotherapie, Reha und medizinische Trainingstherapie: medizinische Ergometer, Zugapparate und KG-Geräte als Leasing, Miete oder Mietkauf.",
    einleitung:
      "In Therapie und Prävention zählen genaue Dosierung, einfacher Einstieg und gelenkschonende Bewegung. Wir statten Praxen und Reha-Einrichtungen mit medizinischen Trainingsgeräten aus und finanzieren sie passend zum Praxisbudget.",
    panel: "Medizinische Trainingsgeräte und Zugapparate",
    bild: "/img/therapie.webp",
    alt: "Heller Therapieraum mit Zugapparat und Trainingsgeräten",
    fokus: "55% 50%",
    punkteTitel: "Worauf es in der Therapie ankommt",
    punkte: [
      { titel: "Medizinprodukte Klasse I", text: "Ergometer und Crosstrainer von Ergo-Fit sind als Medizinprodukt der Klasse I ausgewiesen." },
      { titel: "Tiefer Durchstieg", text: "Patienten mit eingeschränkter Beweglichkeit kommen sicher auf das Gerät." },
      { titel: "Kombigeräte", text: "Bauch und Rücken oder Beinstrecker und Beinbeuger in einem Gerät: ideal für kleine Praxisflächen." },
      { titel: "Zugapparate", text: "Freie Bewegung in alle Richtungen, gelenkschonend und fein dosierbar." },
    ],
    flaechenTitel: "Typische Flächen in der Praxis",
    flaechen: [
      { mass: "30 m²", text: "Grundausstattung mit Ergometer, Zugapparat und Therapiebank." },
      { mass: "50 bis 70 m²", text: "KG-Gerätepaket mit Beinpresse, Zugapparaten und Bänken." },
      { mass: "Ab 70 m²", text: "Trainingstherapie, Prävention und Selbstzahlerangebote nebeneinander." },
    ],
    referenzen: ["mokni-bad-wildbad", "legere-luxemburg", "dehoga-campus-calw"],
    faq: [
      {
        frage: "Ist für eine Physiotherapiepraxis Leasing oder Mietkauf sinnvoller?",
        antwort: "Häufig passt der Mietkauf, weil Therapiegeräte viele Jahre genutzt werden und am Ende Ihnen gehören. Wollen Sie das Praxisbudget zu Beginn schonen, ist Leasing mit geringer Anzahlung die Alternative.",
      },
      {
        frage: "Welche Geräte braucht ein kleiner Raum für Krankengymnastik am Gerät?",
        antwort: "Typisch sind Beinpresse, Zugapparate, eine verstellbare Therapiebank und ein Ergometer. Welche Geräte die Kostenträger voraussetzen, prüfen wir gemeinsam mit Ihnen vor der Bestellung.",
      },
      {
        frage: "Übernehmen Sie Wartung und Einweisung in der Praxis?",
        antwort: "Ja. Bei der Übergabe weisen wir Ihr Team in jedes Gerät ein. Die Wartung lässt sich in die monatliche Rate aufnehmen und erfolgt in der Regel alle 18 bis 24 Monate.",
      },
    ],
  },
  {
    slug: "feuerwehr",
    wahl: "Feuerwehr, Polizei, Bundeswehr",
    name: "Feuerwehr",
    fuer: "Feuerwehren",
    titel: "Training, das sich am Einsatz orientiert",
    metaTitel: "Fitnessraum für die Feuerwache",
    metaText:
      "Fitnessräume für Feuerwehren: Treppensteiger, Racks und Rudergeräte für den Einsatzdienst. Haushaltsschonend per Leasing oder Miete, Referenz: Feuerwehr Bremen.",
    einleitung:
      "Treppen unter Atemschutz, schwere Ausrüstung, Heben und Ziehen: Der Trainingsraum auf der Wache muss diese Belastung abbilden. Wir planen robuste Räume ohne unnötige Technik und halten den Haushalt mit festen Raten planbar.",
    panel: "Sieben Wachen in Bremen ausgestattet",
    bild: "/img/feuerwehr.webp",
    alt: "Feuerwehrkraft mit Atemschutz auf einem Treppensteiger",
    fokus: "50% 40%",
    punkteTitel: "Was auf die Wache gehört",
    punkte: [
      { titel: "Treppensteiger", text: "Bildet den Aufstieg im Gebäude realitätsnah ab, auch für das Training mit Atemschutz." },
      { titel: "Racks und freie Gewichte", text: "Kniebeugen, Klimmzüge und Kreuzheben bereiten auf Tragen und Retten vor." },
      { titel: "Rudern und Lamellenlaufband", text: "Kraftausdauer und Intervalle ohne Strombedarf und mit wenig Wartung." },
      { titel: "Geprüfte Geräte", text: "Zum Einsatz kommen zertifizierte Geräte mit GS-Siegel und TÜV-Prüfung, in der Regel in Studioqualität." },
    ],
    flaechenTitel: "Fläche auf der Wache",
    flaechen: [
      { mass: "Ab 30 bis 50 m²", text: "Ein funktionaler Trainingsbereich mit Ausdauer, Rack und freier Fläche." },
      { mass: "Größere Räume", text: "Mehrfachstationen, damit ein ganzer Trupp gleichzeitig trainiert." },
    ],
    referenzen: ["feuerwehr-bremen", "boettcher-jena", "revier-saas-fee"],
    faq: [
      {
        frage: "Welche Ausdauergeräte eignen sich am besten für eine Feuerwache?",
        antwort: "Vor allem Treppensteiger, weil sie den Aufstieg in Gebäude realitätsnah abbilden. Dazu passen Laufbänder oder Lamellenlaufbänder für Intervalle, Rudergeräte für Kraftausdauer und Crosstrainer zur Schonung der Gelenke.",
      },
      {
        frage: "Wie kann eine Feuerwehr den Fitnessraum aus dem Haushalt finanzieren?",
        antwort: "Mit Leasing oder Miete fallen planbare Monatskosten statt einer hohen Einmalinvestition an. Leasing passt zu dauerhaften Räumen, Miete zu Pilotprojekten. Langlebige Kraftgeräte werden oft gekauft.",
      },
      {
        frage: "Wie viel Platz braucht ein Trainingsraum auf der Feuerwache?",
        antwort: "Ab etwa 30 bis 50 m² lässt sich ein sinnvoller Trainingsbereich einrichten. Entscheidend sind die Planung und Geräte, die mehrere Übungen abdecken.",
      },
    ],
  },
  {
    slug: "polizei",
    wahl: "Feuerwehr, Polizei, Bundeswehr",
    name: "Polizei",
    fuer: "Polizeiinspektionen",
    titel: "Fitnessräume für Schichtdienst und Zugriff",
    metaTitel: "Fitnessraum auf der Polizeiwache einrichten",
    metaText:
      "Fitnessräume für Polizeiinspektionen: Bedarfsklärung, Planung, zertifizierte Geräte und Finanzierung per Leasing, Miete, Mietkauf oder Kauf.",
    einleitung:
      "Schutzpolizei, Kriminalpolizei und Hundertschaft brauchen unterschiedliche Trainingsreize. Deshalb klären wir zuerst den Bedarf der Einheit und stellen dann Raum, Geräte und Finanzierung zusammen.",
    panel: "Bedarfsklärung für jede Einheit",
    bild: "/img/polizei.webp",
    alt: "Polizeikräfte beim funktionellen Training in einem Fitnessraum",
    fokus: "40% 50%",
    fokusSchmal: "20% 50%",
    punkteTitel: "Was der Dienst verlangt",
    punkte: [
      { titel: "Kraft für den Zugriff", text: "Mehrfachstationen, Kabelzüge und Racks bauen Kraft und Stabilität auf." },
      { titel: "Ausdauer trotz Schicht", text: "Laufband, Crosstrainer oder Rudergerät stehen rund um die Uhr bereit." },
      { titel: "Funktionelles Training", text: "Kettlebells, Seile und Matten schulen Koordination und Ganzkörperkraft." },
      { titel: "Geprüfte Geräte", text: "Zertifiziert mit GS-Siegel und TÜV-Prüfung, in der Regel in Studioqualität." },
    ],
    flaechenTitel: "Fläche auf der Wache",
    flaechen: [
      { mass: "Ab 30 bis 50 m²", text: "Funktionaler Bereich für Kraft, Ausdauer und freie Übungen." },
      { mass: "Größere Räume", text: "Dreier- bis Fünferstationen für mehrere Personen gleichzeitig." },
    ],
    referenzen: ["feuerwehr-bremen", "goezze-steinfurt", "airporthotel-adlershof"],
    faq: [
      {
        frage: "Sollte eine Polizeiinspektion Fitnessgeräte leasen, mieten oder kaufen?",
        antwort: "In der Praxis bewährt sich oft eine Kombination: Ausdauergeräte leasen oder mieten, Kraftgeräte kaufen. Ausdauergeräte altern technisch schneller, Kraftgeräte halten sehr lange. Miete eignet sich für Pilotprojekte.",
      },
      {
        frage: "Halten die Geräte dem Dauerbetrieb auf einer Wache stand?",
        antwort: "Ja. Wir setzen zertifizierte Geräte mit GS-Siegel und TÜV-Prüfung ein, mindestens semiprofessionell und in der Regel in Studioqualität. Wartung und Service lassen sich in die Finanzierung aufnehmen.",
      },
      {
        frage: "Wie läuft die Angebotserstellung für eine Behörde ab?",
        antwort: "Nach einer kurzen Bedarfsklärung per Telefon, Video oder vor Ort erstellen wir ein Konzept mit Planung und Finanzierungsvorschlag. Die Umsetzung stimmen wir auf Ihre Vergabe- und Haushaltsvorgaben ab.",
      },
    ],
  },
  {
    slug: "bundeswehr",
    wahl: "Feuerwehr, Polizei, Bundeswehr",
    name: "Bundeswehr",
    fuer: "die Bundeswehr",
    titel: "Robuste Trainingsräume für die Truppe",
    metaTitel: "Fitnessräume für die Bundeswehr",
    metaText:
      "Trainingsräume für militärische Einrichtungen: Racks, Functional Training und Ausdauergeräte für intensive Nutzung, mit Leasing, Miete oder Kauf.",
    einleitung:
      "Training mit Last, in der Gruppe und mit hoher Frequenz: Militärische Trainingsräume folgen dem Einsatznutzen, nicht der Optik. Wir haben Erfahrung mit militärischen und sicherheitsrelevanten Einrichtungen und begleiten von der Planung bis zur Inbetriebnahme.",
    panel: "Gerätetausch in den ersten sechs Monaten",
    bild: "/img/bundeswehr.webp",
    alt: "Soldatin beim Kreuzheben und Soldat auf dem Crosstrainer",
    fokus: "35% 50%",
    fokusSchmal: "22% 50%",
    punkteTitel: "Ausstattung nach Einsatz\u00ADnutzen",
    punkte: [
      { titel: "Racks und Gewichte", text: "Frei und geführt, ausgelegt auf hohe Lasten und viele Wiederholungen." },
      { titel: "Functional Training", text: "Stationen für Gruppen und Zirkel, auf Wunsch auch im Freien." },
      { titel: "Ausdauer", text: "Rudergeräte, Bikes und Laufbänder in wartungsarmer Bauweise." },
      { titel: "Prävention", text: "Module für Rumpfstabilität und Beweglichkeit gegen Überlastung." },
    ],
    flaechenTitel: "Raumgrößen für die Truppe",
    flaechen: [
      { mass: "30 bis 40 m²", text: "Grundlagentraining, Einzeltraining und kleine Gruppen." },
      { mass: "50 bis 70 m²", text: "Gruppen- und Zirkeltraining mit Kraft, Ausdauer und Functional." },
      { mass: "Ab 100 m²", text: "Truppen-Fitnessraum mit mehreren Zonen für parallele Nutzung." },
    ],
    hinweis: {
      titel: "Einmal kostenfrei tauschen",
      text: "Wird ein Gerät im Trainingsalltag kaum genutzt, tauschen wir es innerhalb der ersten sechs Monate nach Inbetriebnahme einmalig kostenfrei gegen ein vergleichbares Gerät derselben Preisklasse.",
    },
    referenzen: ["feuerwehr-bremen", "boettcher-jena", "revier-montafon"],
    faq: [
      {
        frage: "Können Soldatinnen und Soldaten im Fitnessraum auch mit Ausrüstung trainieren?",
        antwort: "Ja. Unsere Konzepte berücksichtigen zusätzliche Lasten durch Ausrüstung und Schutzbekleidung sowie die Bewegungen aus dem Einsatzalltag, etwa durch mehr Freifläche und hoch belastbare Geräte.",
      },
      {
        frage: "Ist Leasing oder Miete bei öffentlichen Auftraggebern überhaupt möglich?",
        antwort: "Ja, je nach Rahmenbedingungen und Vergabeform. Beide Modelle bringen Budget- und Planungssicherheit. Miete eignet sich besonders für Projekte und Übergangslösungen.",
      },
      {
        frage: "Wie lange halten die Geräte bei täglicher intensiver Nutzung?",
        antwort: "Kraftgeräte erreichen bei guter Wartung über 15 bis 20 Jahre, Ausdauergeräte in der Regel mehr als 10 bis 15 Jahre.",
      },
    ],
  },
]

export const branche = (slug: string) => BRANCHEN.find((b) => b.slug === slug)
