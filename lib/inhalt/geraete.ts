export const GERAETEGRUPPEN = [
  {
    id: "ausdauer",
    titel: "Ausdauer",
    bild: "/img/cardio.webp",
    fokus: "100% 50%",
    alt: "Laufbänder und Crosstrainer vor einer Fensterfront",
    text: "Herz, Kreislauf und Grundlagenausdauer. Mit LED- oder Touch-Display, auf Wunsch mit TV und Apps.",
    geraete: [
      { name: "Laufbänder", text: "Gute Dämpfung und wartungsarmer Antrieb. Lamellenlaufbänder laufen ganz ohne Motor." },
      { name: "Crosstrainer", text: "Gelenkschonendes Ganzkörpertraining, leise und stabil." },
      { name: "Ergometer und Indoor-Bikes", text: "Sitzend, liegend oder sportlich. Viele Modelle erzeugen ihren Strom selbst." },
      { name: "Rudergeräte", text: "Kraft und Ausdauer in einer Bewegung, mit Luft- oder Wasserwiderstand." },
      { name: "Treppensteiger", text: "Hohe Intensität auf kleiner Fläche, beliebt bei Feuerwehr und Polizei." },
    ],
  },
  {
    id: "kraft",
    titel: "Kraft",
    bild: "/img/kraft.webp",
    fokus: "65% 50%",
    alt: "Training am Beinstrecker in einem Kraftbereich",
    text: "Geführt für Einsteiger, frei für Geübte. Robust gebaut und einzeln oder als Turm aufstellbar.",
    geraete: [
      { name: "Multistationen", text: "Drei bis acht Trainingsplätze an einem Turm, ideal für kleine Räume." },
      { name: "Einzel- und Dualgeräte", text: "Zwei Übungen in einem Gerät sparen Fläche und Budget." },
      { name: "Kabelzüge", text: "Unzählige Übungen, für jede Körpergröße einstellbar." },
      { name: "Racks und Multipressen", text: "Sicheres Training mit der Langhantel." },
      { name: "Bänke, Hanteln, Kettlebells", text: "Die Ergänzung für freies und funktionelles Training." },
      { name: "Outdoor-Stationen", text: "Calisthenics und Functional Training im Freien." },
    ],
  },
  {
    id: "therapie",
    titel: "Medizinische Trainingstherapie",
    bild: "/img/therapie.webp",
    fokus: "65% 50%",
    alt: "Therapieraum mit Zugapparat",
    text: "Für Physiotherapie, Reha und Prävention, fein dosierbar und mit leichtem Einstieg.",
    geraete: [
      { name: "Medizinische Ergometer", text: "Von Ergo-Fit, ausgewiesen als Medizinprodukt der Klasse I." },
      { name: "Zugapparate", text: "Bewegung in alle Richtungen, sanft für die Gelenke." },
      { name: "KG-Gerätepakete", text: "Beinpresse, Zugapparate und Bänke als abgestimmtes Set." },
      { name: "Beweglichkeitszirkel", text: "Five-Geräte aus Holz für Rücken und Faszien." },
    ],
  },
] as const

export const MARKEN = [
  { name: "Life Fitness", text: "Niederlassung in Deutschland, bundesweiter Techniker- und Ersatzteilservice" },
  { name: "Precor", text: "Etablierte Servicepartner in Deutschland, hohe Ersatzteilverfügbarkeit" },
  { name: "Matrix", text: "Deutscher Firmensitz, strukturierter Wartungssupport" },
  { name: "gym80", text: "Entwicklung und Produktion in Deutschland, dichtes Servicenetz" },
] as const

export const WEITERE_MARKEN = [
  "Technogym", "ATX", "TuffStuff", "Vision Fitness", "Ergo-Fit", "Body-Solid", "Barbarian Line",
  "Five", "NOHrD", "Assault Fitness", "Concept2", "First Degree", "BH Fitness", "Impulse Fitness",
]
