import type { RaumId } from "@/lib/inhalt/raeume"

export type Geraet =
  | "laufband"
  | "crosstrainer"
  | "ergometer"
  | "ruder"
  | "station"
  | "presse"
  | "beinpresse"
  | "rack"
  | "bank"
  | "hanteln"
  | "matte"
  | "pflanze"
  | "person"

/** x, z in Metern ab Raummitte, Drehung in Grad, y nur für Personen auf Geräten */
export type Platz = [geraet: Geraet, x: number, z: number, drehung?: number, y?: number]

export const GERAETE_NAMEN: Partial<Record<Geraet, string>> = {
  laufband: "Laufband",
  crosstrainer: "Crosstrainer",
  ergometer: "Ergometer",
  ruder: "Rudergerät",
  station: "Multistation",
  presse: "Brustpresse",
  beinpresse: "Beinpresse",
  rack: "Rack mit Langhantel",
  bank: "Hantelbank",
  hanteln: "Kurzhanteln",
  matte: "Matte",
}

export const GRUNDRISSE: Record<RaumId, Platz[]> = {
  p15: [
    ["laufband", -1.8, -0.3],
    ["ergometer", -0.55, -0.7],
    ["hanteln", 2.12, 0.1, -90],
    ["matte", 0.75, 0.75, 90],
    ["pflanze", 0.4, -1.1],
    ["person", 0.75, 0.6, 20, 0.03],
  ],
  p20: [
    ["laufband", -1.8, -0.75],
    ["ergometer", -0.6, -1.1],
    ["station", 1.2, -0.85],
    ["hanteln", 2.12, 1.1, -90],
    ["matte", 0.5, 1.25, 90],
    ["person", -1.8, -0.55, 0, 0.2],
  ],
  p30: [
    ["laufband", -2.25, -1.25],
    ["crosstrainer", -1.0, -1.35],
    ["ergometer", 0, -1.65],
    ["station", 1.75, -1.35],
    ["hanteln", -2.62, 1.45, 90],
    ["bank", -1.35, 1.45, 90],
    ["matte", 1.3, 1.5, 90],
    ["person", -2.25, -1.05, 0, 0.2],
    ["person", 1.3, 1.3, 150, 0.03],
  ],
  p40: [
    ["laufband", -3.2, -1.25],
    ["crosstrainer", -1.95, -1.35],
    ["ergometer", -0.9, -1.65],
    ["station", 2.65, -1.35],
    ["ruder", 3.3, 1.15],
    ["hanteln", -3.62, 1.45, 90],
    ["bank", -2.35, 1.45, 90],
    ["matte", 0.1, 1.35],
    ["matte", 1.25, 1.35],
    ["pflanze", 0.3, -2.1],
    ["person", -1.95, -1.2, 0, 0.3],
    ["person", 0.1, 1.45, 0, 0.03],
    ["person", 1.25, 1.2, -25, 0.03],
  ],
  30: [
    ["laufband", -2.0, -1.2],
    ["ergometer", -0.75, -1.55],
    ["station", 1.65, -1.35],
    ["hanteln", -2.62, 1.35, 90],
    ["matte", 0.6, 1.35, 90],
    ["pflanze", 0.15, -2.1],
    ["person", -2.0, -1.0, 0, 0.2],
    ["person", 0.75, 0.55, 150],
    ["person", 2.4, 1.2, -120],
  ],
  50: [
    ["laufband", -3.2, -1.8],
    ["laufband", -2.0, -1.8],
    ["crosstrainer", -0.75, -1.9],
    ["ergometer", 0.3, -2.2],
    ["station", 2.65, -1.95],
    ["ruder", 3.3, 1.2],
    ["hanteln", -3.62, 1.5, 90],
    ["bank", -2.35, 1.5, 90],
    ["matte", 0.4, 1.6],
    ["pflanze", 1.15, -2.7],
    ["person", -3.2, -1.6, 0, 0.2],
    ["person", -2.35, 0.55, 200],
    ["person", 0.4, 1.75, 0, 0.03],
    ["person", 1.55, 0.2, -30],
    ["person", 2.3, 1.6, 60],
  ],
  70: [
    ["laufband", -4.2, -2.15],
    ["laufband", -3.0, -2.15],
    ["laufband", -1.8, -2.15],
    ["crosstrainer", -0.6, -2.25],
    ["ergometer", 0.4, -2.55],
    ["ergometer", 1.25, -2.55],
    ["station", 3.55, -2.3],
    ["beinpresse", 3.85, 0.2, -90],
    ["rack", -3.85, 1.7, 90],
    ["ruder", -1.7, 1.6],
    ["hanteln", 4.62, 2.45, -90],
    ["bank", 3.35, 2.45, 90],
    ["matte", 0.1, 1.9],
    ["matte", 1.2, 1.9],
    ["pflanze", 2.0, -3.05],
    ["person", -4.2, -1.95, 0, 0.2],
    ["person", -1.8, -1.95, 0, 0.2],
    ["person", -2.7, 1.7, -90],
    ["person", 0.1, 2.0, 0, 0.03],
    ["person", 1.2, 1.7, 20, 0.03],
    ["person", 2.2, 0.3, -70],
    ["person", 3.35, 1.55, 180],
  ],
  90: [
    ["laufband", -4.75, -2.65],
    ["laufband", -3.55, -2.65],
    ["laufband", -2.35, -2.65],
    ["crosstrainer", -1.15, -2.75],
    ["crosstrainer", -0.15, -2.75],
    ["ergometer", 0.85, -3.05],
    ["ergometer", 1.7, -3.05],
    ["station", 4.15, -2.8],
    ["presse", 4.55, -0.55, -90],
    ["beinpresse", 4.45, 1.25, -90],
    ["rack", -4.45, 0.75, 90],
    ["hanteln", -5.24, 2.95, 90],
    ["bank", -4.0, 2.95, 90],
    ["ruder", -2.2, 1.9],
    ["ruder", -1.2, 1.9],
    ["matte", 0.4, 2.2],
    ["matte", 1.5, 2.2],
    ["matte", 2.6, 2.2],
    ["pflanze", 2.5, -3.55],
    ["person", -4.75, -2.45, 0, 0.2],
    ["person", -2.35, -2.45, 0, 0.2],
    ["person", -3.2, 0.75, -90],
    ["person", 0.4, 2.3, 0, 0.03],
    ["person", 1.5, 2.0, 15, 0.03],
    ["person", 2.6, 2.3, -10, 0.03],
    ["person", 1.4, -0.7, 120],
    ["person", 2.3, -0.9, -110],
    ["person", -3.0, 2.95, -90],
  ],
}
