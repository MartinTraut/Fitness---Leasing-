import {
  Box3, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry, Color, CylinderGeometry,
  DirectionalLight, DoubleSide, Euler, Group, HemisphereLight, MathUtils, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, RepeatWrapping, Scene,
  ShadowMaterial, SphereGeometry, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"

import type { RaumId } from "@/lib/inhalt/raeume"
import { GERAETE_NAMEN, GRUNDRISSE, type Geraet } from "./grundrisse"

const F = {
  graphit: "#2b3833",
  dunkel: "#16211c",
  metall: "#a9b5ae",
  polster: "#63981f",
  gips: "#f7f9f6",
  schirm: "#dfe8d2",
  topf: "#d5ddd4",
  blatt: "#71ab2b",
}

/* ---------------------------- Bausteine ---------------------------- */

function faerben(g: BufferGeometry, farbe: string) {
  const geo = g.index ? g.toNonIndexed() : g
  const c = new Color(farbe)
  const n = geo.attributes.position.count
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) c.toArray(a, i * 3)
  geo.setAttribute("color", new BufferAttribute(a, 3))
  geo.deleteAttribute("uv")
  return geo
}

const kasten = (
  f: string, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, r = 0.03
) =>
  faerben(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), f)
    .applyMatrix4(new Matrix4().makeRotationX(rx))
    .translate(x, y, z)

function rohr(f: string, r: number, von: [number, number, number], bis: [number, number, number]) {
  const a = new Vector3(...von)
  const b = new Vector3(...bis)
  const v = b.clone().sub(a)
  const g = faerben(new CylinderGeometry(r, r, v.length(), 10), f)
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v.clone().normalize()))
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
}

/** Scheibe mit Achse in x-Richtung */
const scheibe = (f: string, r: number, b: number, x: number, y: number, z: number) =>
  faerben(new CylinderGeometry(r, r, b, 28), f).rotateZ(Math.PI / 2).translate(x, y, z)

const BAU: Record<Geraet, () => BufferGeometry[]> = {
  laufband: () => [
    kasten(F.graphit, 0.86, 0.16, 1.95, 0, 0.12, 0),
    kasten(F.dunkel, 0.56, 0.03, 1.7, 0, 0.21, 0.08, 0, 0.01),
    kasten(F.graphit, 0.84, 0.16, 0.42, 0, 0.26, -0.78, 0, 0.07),
    rohr(F.metall, 0.035, [-0.37, 0.25, -0.72], [-0.37, 1.18, -0.86]),
    rohr(F.metall, 0.035, [0.37, 0.25, -0.72], [0.37, 1.18, -0.86]),
    rohr(F.dunkel, 0.028, [-0.37, 1.0, -0.84], [-0.37, 0.96, -0.3]),
    rohr(F.dunkel, 0.028, [0.37, 1.0, -0.84], [0.37, 0.96, -0.3]),
    kasten(F.graphit, 0.84, 0.1, 0.2, 0, 1.12, -0.85, -0.3),
    kasten(F.dunkel, 0.58, 0.36, 0.05, 0, 1.38, -0.92, -0.25),
    kasten(F.schirm, 0.5, 0.28, 0.02, 0, 1.38, -0.888, -0.25, 0.008),
  ],
  crosstrainer: () => [
    kasten(F.graphit, 0.16, 0.1, 1.75, 0, 0.07, 0),
    kasten(F.graphit, 0.66, 0.08, 0.12, 0, 0.05, 0.82),
    kasten(F.graphit, 0.66, 0.08, 0.12, 0, 0.05, -0.8),
    scheibe(F.graphit, 0.36, 0.26, 0, 0.44, 0.52),
    scheibe(F.polster, 0.2, 0.28, 0, 0.44, 0.52),
    rohr(F.metall, 0.03, [-0.23, 0.42, 0.62], [-0.23, 0.3, -0.62]),
    rohr(F.metall, 0.03, [0.23, 0.5, 0.52], [0.23, 0.26, -0.62]),
    kasten(F.dunkel, 0.16, 0.05, 0.42, -0.23, 0.42, 0.02),
    kasten(F.dunkel, 0.16, 0.05, 0.42, 0.23, 0.46, -0.06),
    rohr(F.metall, 0.05, [0, 0.1, -0.68], [0, 1.3, -0.62]),
    rohr(F.dunkel, 0.026, [-0.28, 0.3, -0.62], [-0.27, 1.62, -0.28]),
    rohr(F.dunkel, 0.026, [0.28, 0.3, -0.62], [0.27, 1.56, -0.42]),
    kasten(F.dunkel, 0.44, 0.3, 0.05, 0, 1.45, -0.63, -0.25),
    kasten(F.schirm, 0.37, 0.23, 0.02, 0, 1.45, -0.598, -0.25, 0.008),
  ],
  ergometer: () => [
    kasten(F.graphit, 0.5, 0.07, 0.1, 0, 0.05, 0.46),
    kasten(F.graphit, 0.5, 0.07, 0.1, 0, 0.05, -0.46),
    kasten(F.graphit, 0.12, 0.1, 0.95, 0, 0.12, 0),
    kasten(F.graphit, 0.2, 0.5, 0.56, 0, 0.42, -0.2, 0.12, 0.09),
    scheibe(F.metall, 0.1, 0.32, 0, 0.36, -0.06),
    rohr(F.metall, 0.035, [0, 0.2, 0.2], [0, 0.86, 0.34]),
    kasten(F.polster, 0.24, 0.09, 0.27, 0, 0.92, 0.36, 0, 0.04),
    rohr(F.metall, 0.035, [0, 0.55, -0.34], [0, 1.2, -0.46]),
    rohr(F.dunkel, 0.024, [-0.26, 1.08, -0.28], [0.26, 1.08, -0.28]),
    kasten(F.dunkel, 0.4, 0.27, 0.05, 0, 1.32, -0.48, -0.25),
    kasten(F.schirm, 0.33, 0.2, 0.02, 0, 1.32, -0.448, -0.25, 0.008),
  ],
  ruder: () => [
    kasten(F.metall, 0.09, 0.08, 1.7, 0, 0.36, 0.3, -0.03),
    kasten(F.graphit, 0.5, 0.07, 0.08, 0, 0.05, 1.05),
    rohr(F.graphit, 0.03, [0, 0.05, 1.05], [0, 0.36, 1.0]),
    kasten(F.polster, 0.32, 0.07, 0.26, 0, 0.46, 0.55, 0, 0.03),
    scheibe(F.graphit, 0.32, 0.2, 0, 0.38, -0.82),
    scheibe(F.metall, 0.2, 0.22, 0, 0.38, -0.82),
    kasten(F.graphit, 0.6, 0.07, 0.1, 0, 0.05, -0.85),
    kasten(F.dunkel, 0.13, 0.05, 0.3, -0.16, 0.36, -0.42, 0.7),
    kasten(F.dunkel, 0.13, 0.05, 0.3, 0.16, 0.36, -0.42, 0.7),
    rohr(F.metall, 0.022, [0, 0.55, -0.75], [0, 0.98, -0.6]),
    kasten(F.dunkel, 0.24, 0.18, 0.04, 0, 1.02, -0.58, -0.2),
    rohr(F.dunkel, 0.02, [-0.24, 0.55, -0.42], [0.24, 0.55, -0.42]),
  ],
  station: () => [
    kasten(F.graphit, 1.9, 0.08, 0.12, 0, 0.05, -0.55),
    kasten(F.graphit, 0.12, 0.08, 1.4, 0, 0.05, 0.05),
    kasten(F.graphit, 0.5, 1.75, 0.3, 0, 0.95, -0.55),
    kasten(F.metall, 0.34, 0.95, 0.05, 0, 0.66, -0.39, 0, 0.01),
    rohr(F.metall, 0.045, [0, 1.7, -0.5], [0, 2.12, 0.1]),
    rohr(F.metall, 0.045, [0, 2.12, 0.1], [0, 2.08, 0.42]),
    rohr(F.dunkel, 0.022, [-0.5, 1.9, 0.42], [0.5, 1.9, 0.42]),
    rohr(F.dunkel, 0.01, [0, 2.08, 0.42], [0, 1.9, 0.42]),
    kasten(F.polster, 0.42, 0.1, 0.42, 0, 0.5, 0.32, 0, 0.04),
    kasten(F.polster, 0.34, 0.66, 0.1, 0, 0.98, 0.04, -0.08, 0.04),
    rohr(F.graphit, 0.04, [0, 0.08, 0.4], [0, 0.46, 0.34]),
    rohr(F.metall, 0.03, [-0.4, 1.35, -0.4], [-0.42, 0.95, 0.42]),
    rohr(F.metall, 0.03, [0.4, 1.35, -0.4], [0.42, 0.95, 0.42]),
    rohr(F.metall, 0.03, [-0.4, 1.35, -0.4], [0.4, 1.35, -0.4]),
    rohr(F.metall, 0.05, [-0.9, 0.05, -0.55], [-0.9, 2.05, -0.55]),
    rohr(F.metall, 0.05, [0.9, 0.05, -0.55], [0.9, 2.05, -0.55]),
    rohr(F.graphit, 0.045, [-0.9, 2.05, -0.55], [0.9, 2.05, -0.55]),
    kasten(F.dunkel, 0.2, 0.9, 0.2, -0.72, 0.55, -0.55, 0, 0.02),
    kasten(F.dunkel, 0.2, 0.9, 0.2, 0.72, 0.55, -0.55, 0, 0.02),
  ],
  presse: () => [
    kasten(F.graphit, 1.1, 0.08, 0.12, 0, 0.05, -0.5),
    kasten(F.graphit, 0.12, 0.08, 1.2, 0, 0.05, 0.05),
    kasten(F.graphit, 0.5, 1.5, 0.28, 0, 0.8, -0.55),
    kasten(F.metall, 0.34, 0.85, 0.05, 0, 0.6, -0.4, 0, 0.01),
    kasten(F.polster, 0.44, 0.1, 0.42, 0, 0.52, 0.3, 0, 0.04),
    kasten(F.polster, 0.36, 0.72, 0.1, 0, 1.0, 0.02, -0.1, 0.04),
    rohr(F.graphit, 0.05, [0, 0.08, 0.3], [0, 0.48, 0.3]),
    rohr(F.metall, 0.035, [-0.5, 1.45, -0.35], [-0.5, 1.0, 0.45]),
    rohr(F.metall, 0.035, [0.5, 1.45, -0.35], [0.5, 1.0, 0.45]),
    rohr(F.metall, 0.035, [-0.5, 1.45, -0.35], [0.5, 1.45, -0.35]),
    rohr(F.dunkel, 0.026, [-0.5, 1.0, 0.45], [-0.26, 1.0, 0.45]),
    rohr(F.dunkel, 0.026, [0.5, 1.0, 0.45], [0.26, 1.0, 0.45]),
  ],
  beinpresse: () => [
    kasten(F.graphit, 0.8, 0.1, 1.8, 0, 0.08, 0),
    kasten(F.graphit, 0.44, 1.4, 0.28, -0.55, 0.75, -0.6),
    kasten(F.metall, 0.3, 0.8, 0.05, -0.55, 0.58, -0.45, 0, 0.01),
    kasten(F.polster, 0.5, 0.12, 0.46, 0, 0.44, 0.35, 0, 0.04),
    kasten(F.polster, 0.46, 0.8, 0.12, 0, 0.78, 0.68, 0.55, 0.04),
    kasten(F.graphit, 0.3, 0.32, 0.5, 0, 0.25, 0.42),
    kasten(F.metall, 0.66, 0.6, 0.06, 0, 0.85, -0.72, -0.12, 0.02),
    rohr(F.graphit, 0.05, [0, 0.1, -0.82], [0, 0.85, -0.76]),
    rohr(F.dunkel, 0.022, [-0.32, 0.4, 0.3], [-0.32, 0.62, 0.3]),
    rohr(F.dunkel, 0.022, [0.32, 0.4, 0.3], [0.32, 0.62, 0.3]),
  ],
  rack: () => {
    const teile: BufferGeometry[] = []
    for (const x of [-0.6, 0.6])
      for (const z of [-0.55, 0.45]) teile.push(kasten(F.graphit, 0.08, 2.15, 0.08, x, 1.08, z, 0, 0.01))
    for (const z of [-0.55, 0.45]) teile.push(kasten(F.graphit, 1.28, 0.08, 0.08, 0, 2.12, z, 0, 0.01))
    for (const x of [-0.6, 0.6]) {
      teile.push(kasten(F.graphit, 0.08, 0.08, 1.0, x, 2.12, -0.05, 0, 0.01))
      teile.push(kasten(F.graphit, 0.08, 0.08, 1.0, x, 0.06, -0.05, 0, 0.01))
    }
    teile.push(rohr(F.metall, 0.018, [-1.0, 1.28, 0.55], [1.0, 1.28, 0.55]))
    for (const s of [-1, 1]) {
      teile.push(scheibe(F.dunkel, 0.225, 0.07, s * 0.78, 1.28, 0.55))
      teile.push(scheibe(F.polster, 0.16, 0.05, s * 0.85, 1.28, 0.55))
      teile.push(scheibe(F.dunkel, 0.2, 0.08, s * 0.68, 0.55, -0.55))
    }
    return teile
  },
  bank: () => [
    kasten(F.polster, 0.32, 0.09, 0.5, 0, 0.46, 0.36, 0, 0.035),
    kasten(F.polster, 0.32, 0.09, 0.82, 0, 0.62, -0.26, 0.45, 0.035),
    kasten(F.graphit, 0.08, 0.08, 1.1, 0, 0.2, 0.05),
    kasten(F.graphit, 0.5, 0.06, 0.08, 0, 0.05, 0.55),
    kasten(F.graphit, 0.5, 0.06, 0.08, 0, 0.05, -0.5),
    rohr(F.graphit, 0.035, [0, 0.05, 0.55], [0, 0.42, 0.35]),
    rohr(F.graphit, 0.035, [0, 0.05, -0.5], [0, 0.55, -0.2]),
  ],
  hanteln: () => {
    const teile: BufferGeometry[] = []
    for (const x of [-0.95, 0.95]) teile.push(kasten(F.graphit, 0.07, 1.0, 0.45, x, 0.5, 0, 0, 0.02))
    for (const [i, y] of [0.25, 0.58, 0.9].entries()) {
      teile.push(kasten(F.graphit, 1.9, 0.05, 0.36, 0, y, 0.04, 0.2, 0.01))
      const n = 7 + i
      for (let k = 0; k < n; k++) {
        const x = -0.8 + (1.6 * k) / (n - 1)
        for (const z of [-0.08, 0.14])
          teile.push(
            faerben(new CylinderGeometry(0.062 - i * 0.008, 0.062 - i * 0.008, 0.09, 6), k % 2 ? F.dunkel : F.metall)
              .rotateX(Math.PI / 2)
              .translate(x, y + 0.09 - z * 0.2, z)
          )
      }
    }
    return teile
  },
  matte: () => [
    kasten(F.polster, 0.66, 0.03, 1.8, 0, 0.018, 0, 0, 0.012),
    faerben(new CylinderGeometry(0.07, 0.07, 0.34, 18), F.dunkel).rotateZ(Math.PI / 2).translate(0, 0.1, -0.78),
  ],
  pflanze: () => {
    const teile = [
      faerben(new CylinderGeometry(0.2, 0.15, 0.42, 20), F.topf).translate(0, 0.21, 0),
    ]
    for (let i = 0; i < 9; i++) {
      const g = faerben(new SphereGeometry(0.5, 8, 6), F.blatt).scale(0.14, 1, 0.05)
      g.translate(0, 0.42, 0)
      g.applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler(0.25 + (i % 3) * 0.2, (i * Math.PI * 2) / 9, 0, "YXZ")))
      teile.push(g.translate(0, 0.42, 0))
    }
    return teile
  },
  person: () => [
    faerben(new CapsuleGeometry(0.075, 0.62, 4, 10), F.gips).translate(-0.095, 0.42, 0),
    faerben(new CapsuleGeometry(0.075, 0.62, 4, 10), F.gips).translate(0.095, 0.42, 0.05),
    faerben(new CapsuleGeometry(0.155, 0.4, 6, 14), F.gips).scale(1.12, 1, 0.8).translate(0, 1.12, 0.02),
    faerben(new CapsuleGeometry(0.05, 0.46, 4, 8), F.gips).rotateZ(0.12).translate(-0.24, 1.08, 0),
    faerben(new CapsuleGeometry(0.05, 0.46, 4, 8), F.gips).rotateZ(-0.12).translate(0.24, 1.08, 0.04),
    faerben(new SphereGeometry(0.115, 18, 14), F.gips).translate(0, 1.66, 0.02),
  ],
}

function dielen() {
  const c = document.createElement("canvas")
  c.width = c.height = 512
  const k = c.getContext("2d")!
  const toene = ["#dcc7a4", "#d6bf9a", "#e0ccab", "#d2ba94", "#dac5a0"]
  const h = 512 / 8
  for (let r = 0; r < 8; r++) {
    const versatz = (r * 197) % 512
    for (const [i, x] of [versatz - 512, versatz].entries()) {
      k.fillStyle = toene[(r * 3 + i * 2) % toene.length]
      k.fillRect(x, r * h, 512, h)
      k.fillStyle = "rgba(110,80,40,.28)"
      k.fillRect(x, r * h, 2, h)
    }
    k.fillStyle = "rgba(110,80,40,.24)"
    k.fillRect(0, r * h, 512, 1.5)
  }
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.wrapS = t.wrapT = RepeatWrapping
  t.anisotropy = 8
  return t
}

/* ------------------------------ Szene ------------------------------ */

type Zustand = { x: number; z: number; y: number; r: number; s: number }
type Figur = { mesh: Mesh; ist: Zustand; von: Zustand; nach: Zustand; verzug: number; hub: number; art: Geraet }

export type PlanerSzene = {
  raum: (id: RaumId, masse: [number, number], sofort?: boolean) => void
  ansicht: (grundriss: boolean, sofort?: boolean) => void
  /** Zeiger über der Bühne, je -1 bis 1. 0, 0 heißt: Zeiger ist weg. */
  neigen: (x: number, y: number) => void
  /** Gerät unter dem Punkt (Pixel in der Bühne) hervorheben */
  waehlen: (x: number, y: number) => boolean
  abwaehlen: () => void
  greifen: () => void
  drehen: (rad: number) => void
  loslassen: () => void
  ende: () => void
}

const weich = (t: number) => 1 - Math.pow(1 - t, 4)
const DAUER = 620
const GRENZE = 0.55

export type Melder = {
  bereit: () => void
  /** Grafikkontext weg: Das Bild unter der Szene soll wieder erscheinen */
  verloren: () => void
  /** Gewähltes Gerät mit Anzahl im Raum, null ohne Auswahl */
  geraet: (g: { name: string; anzahl: number } | null) => void
  /** Ort des Schilds in Pixeln, bei jedem Bild mit Auswahl */
  ort: (x: number, y: number) => void
}

export function planerSzene(buehne: HTMLElement, ruhig: boolean, melder: Melder): PlanerSzene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  // Schatten nur neu rechnen, wenn sich im Raum etwas bewegt, nicht bei jeder Kamerabewegung
  renderer.shadowMap.autoUpdate = false
  renderer.domElement.setAttribute("aria-hidden", "true")
  buehne.append(renderer.domElement)

  const szene = new Scene()
  const kamera = new PerspectiveCamera(24, 1, 0.5, 200)

  szene.add(new HemisphereLight("#ffffff", "#c9d6c4", 1.75))
  const sonne = new DirectionalLight("#fff3df", 2.2)
  sonne.position.set(-4.5, 13, -3)
  sonne.castShadow = true
  sonne.shadow.mapSize.set(2048, 2048)
  sonne.shadow.radius = 5
  sonne.shadow.bias = -0.0004
  sonne.shadow.normalBias = 0.03
  Object.assign(sonne.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 })
  const fuell = new DirectionalLight("#eaf3ff", 0.9)
  fuell.position.set(9, 7, 10)
  szene.add(sonne, fuell)

  // Raumhülle
  const einheit = new BoxGeometry(1, 1, 1)
  const holz = dielen()
  const boden = new Mesh(einheit, [
    new MeshStandardMaterial({ color: "#c3ab82" }), new MeshStandardMaterial({ color: "#c3ab82" }),
    new MeshStandardMaterial({ map: holz, roughness: 0.75 }), new MeshStandardMaterial({ color: "#c3ab82" }),
    new MeshStandardMaterial({ color: "#c3ab82" }), new MeshStandardMaterial({ color: "#c3ab82" }),
  ])
  boden.receiveShadow = true
  const gips = new MeshStandardMaterial({ color: "#f8faf6", roughness: 0.95 })
  const glas = new MeshStandardMaterial({ color: "#bcd8cf", transparent: true, opacity: 0.26, roughness: 0.1, depthWrite: false })
  const west = new Mesh(einheit, gips)
  const nordSockel = new Mesh(einheit, gips)
  const nordSturz = new Mesh(einheit, gips)
  const nordGlas = new Mesh(einheit, glas)
  const pfosten = Array.from({ length: 6 }, () => new Mesh(einheit, gips))
  const spiegel = new Mesh(einheit, new MeshStandardMaterial({ color: "#d3e2dc", roughness: 0.15, metalness: 0.25 }))
  for (const m of [west, nordSockel, nordSturz, ...pfosten]) {
    m.castShadow = true
    m.receiveShadow = true
  }
  const grund = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.13 }))
  grund.rotation.x = -Math.PI / 2
  grund.position.y = -0.21
  grund.receiveShadow = true
  szene.add(boden, west, nordSockel, nordSturz, nordGlas, spiegel, ...pfosten, grund)

  // Maßketten
  const strich = new MeshBasicMaterial({ color: "#575d5a" })
  const linien = Array.from({ length: 6 }, () => new Mesh(einheit, strich))
  const schild = () => {
    const c = document.createElement("canvas")
    c.width = 512
    c.height = 128
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 8
    const m = new Mesh(new PlaneGeometry(2.4, 0.6), new MeshBasicMaterial({ map: t, transparent: true, side: DoubleSide }))
    m.rotation.x = -Math.PI / 2
    return { c, t, m }
  }
  const schildB = schild()
  const schildT = schild()
  schildT.m.rotation.z = Math.PI / 2
  szene.add(...linien, schildB.m, schildT.m)
  const schrift = getComputedStyle(buehne).fontFamily
  const beschriften = (s: ReturnType<typeof schild>, text: string) => {
    const k = s.c.getContext("2d")!
    k.clearRect(0, 0, 512, 128)
    k.fillStyle = "#575d5a"
    k.font = `600 76px ${schrift}`
    k.textAlign = "center"
    k.textBaseline = "middle"
    k.fillText(text, 256, 68)
    s.t.needsUpdate = true
  }

  // Geräte
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.05 })
  const hell = material.clone()
  hell.emissive.set("#71ab2b")
  hell.emissiveIntensity = 0.22
  const vorrat = new Map<Geraet, Figur[]>()
  const gruppe = new Group()
  szene.add(gruppe)
  const geometrien = new Map<Geraet, BufferGeometry>()
  for (const art of Object.keys(BAU) as Geraet[]) {
    const g = mergeGeometries(BAU[art]())
    if (!g) throw new Error(`Geometrie fehlt: ${art}`)
    g.computeBoundingBox()
    geometrien.set(art, g)
    const anzahl = Math.max(...Object.values(GRUNDRISSE).map((p) => p.filter((q) => q[0] === art).length))
    vorrat.set(
      art,
      Array.from({ length: anzahl }, () => {
        const mesh = new Mesh(g, material)
        mesh.castShadow = mesh.receiveShadow = true
        mesh.visible = false
        gruppe.add(mesh)
        const leer = () => ({ x: 0, z: 0, y: 0, r: 0, s: 0 })
        return { mesh, ist: leer(), von: leer(), nach: leer(), verzug: 0, hub: 0, art }
      })
    )
  }

  // Zustand
  const mass = { ist: [8, 6.25], von: [8, 6.25], nach: [8, 6.25] }
  const blick = { ist: 0, von: 0, nach: 0 }
  const dreh = { ist: 0, von: 0, nach: 0, griff: 0, tempo: 0, zeit: 0 }
  // Die Kamera folgt dem Zeiger leicht und gedämpft
  const neig = { x: 0, y: 0, zx: 0, zy: 0 }
  let gewaehlt: Figur | null = null
  let tRaum = 1
  let tBlick = 1
  let tDreh = 1
  let tWink = 1
  let zuletzt = 0
  let bild = 0
  let sichtbar = true
  let erstes = true

  const legen = () => {
    const [b, t] = mass.ist
    boden.scale.set(b + 0.24, 0.2, t + 0.24)
    boden.position.set(-0.0, -0.1, 0)
    holz.repeat.set((b + 0.24) / 2.6, (t + 0.24) / 1.5)
    const h = 2.35
    west.scale.set(0.12, h, t + 0.24)
    west.position.set(-b / 2 - 0.06, h / 2, 0)
    spiegel.scale.set(0.02, 1.35, t * 0.5)
    spiegel.position.set(-b / 2 + 0.015, 1.2, t * 0.12)
    nordSockel.scale.set(b, 0.28, 0.12)
    nordSockel.position.set(0, 0.14, -t / 2 - 0.06)
    nordSturz.scale.set(b + 0.12, 0.14, 0.12)
    nordSturz.position.set(0.06, h - 0.07, -t / 2 - 0.06)
    nordGlas.scale.set(b, h - 0.42, 0.03)
    nordGlas.position.set(0, 0.28 + (h - 0.42) / 2, -t / 2 - 0.06)
    pfosten.forEach((p, i) => {
      p.scale.set(i === 5 ? 0.12 : 0.06, h, 0.12)
      p.position.set(-b / 2 + (b * i) / 5 + (i === 5 ? 0.06 : 0), h / 2, -t / 2 - 0.06)
    })
    const vz = t / 2 + 0.42
    const vx = b / 2 + 0.42
    const d = 0.025
    const satz: [number, number, number, number][] = [
      [0, vz, b, d], [-b / 2, vz, d, 0.24], [b / 2, vz, d, 0.24],
      [vx, 0, d, t], [vx, -t / 2, 0.24, d], [vx, t / 2, 0.24, d],
    ]
    satz.forEach(([x, z, sx, sz], i) => {
      linien[i].position.set(x, -0.19, z)
      linien[i].scale.set(sx, 0.01, sz)
    })
    schildB.m.position.set(0, -0.18, vz + 0.4)
    schildT.m.position.set(vx + 0.4, -0.18, 0)
  }

  const groesse = { b: 1, h: 1 }
  const ecke = new Vector3()
  const ziel = new Vector3()
  const kameraStellen = () => {
    const [b, t] = mass.ist
    const k = blick.ist
    // Einmal nach dem Laden kurz hin und zurück: zeigt, dass sich der Raum drehen lässt
    const wink = tWink < 1 ? Math.sin(tWink * Math.PI * 2) * (1 - tWink) * 0.2 : 0
    const hoehe = MathUtils.lerp(0.66 - neig.y * 0.05, Math.PI / 2 - 0.001, k)
    const seite = MathUtils.lerp(0.62, 0, k) + (dreh.ist + neig.x * 0.09 + wink) * (1 - k)
    kamera.fov = MathUtils.lerp(24, 9, k)
    ziel.set(0, MathUtils.lerp(0.7, 0, k), 0.15)
    const r = new Vector3(Math.sin(seite) * Math.cos(hoehe), Math.sin(hoehe), Math.cos(seite) * Math.cos(hoehe))
    kamera.up.set(0, 1, 0)
    if (k > 0.98) kamera.up.set(0, 0, -1)
    // Abstand so wählen, dass Raum und Maßketten genau in die Bühne passen
    // Auf breiten Bühnen ragt die Fläche unter die Überschrift, die Draufsicht hält Abstand
    const randX = renderer.domElement.clientWidth > 640 ? MathUtils.lerp(0.985, 0.88, k) : 0.985
    // Unter 1024 px liegt der Ansichtsschalter unten auf der Bühne, der Grundriss rückt darüber
    const { b: bb, h: bh } = groesse
    const unten = window.innerWidth < 1024 ? 44 * k : 0
    if (unten) kamera.setViewOffset(bb, bh, 0, unten / 2, bb, bh)
    else kamera.clearViewOffset()
    const yMin = -0.97 + (2 * unten) / bh
    let nah = 4
    let fern = 150
    for (let i = 0; i < 18; i++) {
      const m = (nah + fern) / 2
      kamera.position.copy(ziel).addScaledVector(r, m)
      kamera.lookAt(ziel)
      kamera.updateMatrixWorld()
      kamera.updateProjectionMatrix()
      let passt = true
      for (const x of [-b / 2 - 0.15, b / 2 + 1.0])
        for (const z of [-t / 2 - 0.15, t / 2 + 1.0])
          for (const y of [-0.2, 2.4]) {
            if (y > 0 && (x > b / 2 + 0.5 || z > t / 2 + 0.5)) continue
            ecke.set(x, y, z).project(kamera)
            if (Math.abs(ecke.x) > randX || ecke.y > 0.97 || ecke.y < yMin) passt = false
          }
      if (passt) fern = m
      else nah = m
    }
    kamera.position.copy(ziel).addScaledVector(r, fern)
    kamera.lookAt(ziel)
    kamera.updateProjectionMatrix()
  }

  const kopfhoehe = new Vector3()
  let schattenAlt = true
  const strahl = new Raycaster()
  const punkt = new Vector2()
  const kasten = new Box3()
  const trefferPunkt = new Vector3()
  const auswaehlen = (f: Figur | null) => {
    if (f === gewaehlt) return
    if (gewaehlt) gewaehlt.mesh.material = material
    gewaehlt = f
    if (f) f.mesh.material = hell
    const name = f && GERAETE_NAMEN[f.art]
    melder.geraet(f && name ? { name, anzahl: vorrat.get(f.art)!.filter((x) => x.nach.s === 1).length } : null)
    start()
  }

  let tot = false
  const zeichnen = (jetzt: number) => {
    if (tot) return
    // Die Größenmessung zeichnet auch außer der Reihe, dann läuft sonst eine zweite Schleife mit
    cancelAnimationFrame(bild)
    bild = 0
    const dt = Math.min(jetzt - zuletzt, 48)
    zuletzt = jetzt
    const raumNeu = tRaum < 1 || schattenAlt
    schattenAlt = false
    if (tRaum < 1) {
      tRaum = Math.min(1, tRaum + dt / (DAUER * 1.45))
      const g = weich(Math.min(1, tRaum * 1.45))
      mass.ist = [0, 1].map((i) => MathUtils.lerp(mass.von[i], mass.nach[i], g))
      for (const figuren of vorrat.values())
        for (const f of figuren) {
          const p = weich(MathUtils.clamp(tRaum * 1.45 - f.verzug, 0, 1))
          for (const s of ["x", "y", "z", "r", "s"] as const) f.ist[s] = MathUtils.lerp(f.von[s], f.nach[s], p)
        }
    }
    if (tBlick < 1) {
      tBlick = Math.min(1, tBlick + dt / DAUER)
      blick.ist = MathUtils.lerp(blick.von, blick.nach, weich(tBlick))
    }
    if (tDreh < 1) {
      tDreh = Math.min(1, tDreh + dt / 420)
      dreh.ist = MathUtils.lerp(dreh.von, dreh.nach, weich(tDreh))
    }
    if (tWink < 1) tWink = Math.min(1, tWink + dt / 1400)
    const folgen = 1 - Math.exp(-dt / 110)
    neig.x += (neig.zx - neig.x) * folgen
    neig.y += (neig.zy - neig.y) * folgen
    const neigt = Math.abs(neig.zx - neig.x) + Math.abs(neig.zy - neig.y) > 0.002
    let hebt = false
    for (const figuren of vorrat.values())
      for (const f of figuren) {
        const { mesh, ist } = f
        const soll = f === gewaehlt ? 1 : 0
        if (f.hub !== soll) {
          f.hub = Math.abs(soll - f.hub) < 0.01 || ruhig ? soll : f.hub + (soll - f.hub) * (1 - Math.exp(-dt / 55))
          hebt = true
        }
        mesh.visible = ist.s > 0.01
        mesh.position.set(ist.x, ist.y + (1 - ist.s) * 0.5 + f.hub * 0.09, ist.z)
        mesh.rotation.y = ist.r
        mesh.scale.setScalar(Math.max(ist.s, 0.001))
      }
    legen()
    kameraStellen()
    if (raumNeu || hebt || erstes) renderer.shadowMap.needsUpdate = true
    renderer.render(szene, kamera)
    if (gewaehlt) {
      const { position } = gewaehlt.mesh
      kopfhoehe.set(position.x, position.y + (gewaehlt.mesh.geometry.boundingBox?.max.y ?? 1.4) * (1 - blick.ist), position.z).project(kamera)
      melder.ort(((kopfhoehe.x + 1) / 2) * groesse.b, ((1 - kopfhoehe.y) / 2) * groesse.h)
    }
    if (erstes) {
      erstes = false
      melder.bereit()
      if (!ruhig) tWink = 0
    }
    if (tRaum < 1 || tBlick < 1 || tDreh < 1 || tWink < 1 || neigt || hebt) anstossen()
  }
  const anstossen = () => {
    if (bild || !sichtbar) return
    bild = requestAnimationFrame(zeichnen)
  }
  const start = () => {
    if (!bild) zuletzt = performance.now()
    anstossen()
  }

  const messen = new ResizeObserver(([e]) => {
    const { width, height } = e.contentRect
    if (!width || !height) return
    groesse.b = width
    groesse.h = height
    schattenAlt = true
    renderer.setSize(width, height)
    kamera.aspect = width / height
    // Ohne Zwischenbild neu zeichnen, sonst flackert die leere Fläche
    zeichnen(performance.now())
  })
  const sehen = new IntersectionObserver(([e]) => {
    sichtbar = e.isIntersecting
    if (sichtbar) start()
  })

  const api: PlanerSzene = {
    raum(id, masse, sofort) {
      auswaehlen(null)
      const plaetze = GRUNDRISSE[id]
      mass.von = [...mass.ist]
      mass.nach = [...masse]
      let n = 0
      for (const [art, figuren] of vorrat) {
        const soll = plaetze.filter((p) => p[0] === art)
        figuren.forEach((f, i) => {
          const p = soll[i]
          f.von = { ...f.ist }
          if (p) {
            const nach = { x: p[1], z: p[2], y: p[4] ?? 0, r: MathUtils.degToRad(p[3] ?? 0), s: 1 }
            // Neue Geräte wachsen an ihrem Platz, vorhandene gleiten hin
            if (f.ist.s < 0.01) f.von = { ...nach, s: 0 }
            f.nach = nach
            f.verzug = f.ist.s < 0.01 ? 0.12 + (n++ % 12) * 0.028 : 0
          } else {
            f.nach = { ...f.ist, s: 0 }
            f.verzug = 0
          }
        })
      }
      const m = (x: number) => `${x.toLocaleString("de-DE", { maximumFractionDigits: 2 })} m`
      beschriften(schildB, m(masse[0]))
      beschriften(schildT, m(masse[1]))
      tRaum = 0
      schattenAlt = true
      if (sofort || ruhig) {
        tRaum = 1
        mass.ist = [...masse]
        for (const figuren of vorrat.values()) for (const f of figuren) f.ist = { ...f.nach }
      }
      start()
    },
    neigen(x, y) {
      if (ruhig) return
      neig.zx = x
      neig.zy = y
      start()
    },
    waehlen(x, y) {
      punkt.set((x / groesse.b) * 2 - 1, 1 - (y / groesse.h) * 2)
      strahl.setFromCamera(punkt, kamera)
      const figuren = [...vorrat.values()].flat().filter((f) => f.nach.s === 1 && GERAETE_NAMEN[f.art])
      // Großzügig über Hüllquader statt über einzelne Rohre: dünne Geräte sind sonst kaum zu treffen
      let nah = Infinity
      let treffer: Figur | null = null
      for (const f of figuren) {
        const box = f.mesh.geometry.boundingBox!
        kasten.copy(box).applyMatrix4(f.mesh.matrixWorld)
        const p = strahl.ray.intersectBox(kasten, trefferPunkt)
        if (!p) continue
        const d = p.distanceTo(strahl.ray.origin)
        if (d < nah) {
          nah = d
          treffer = f
        }
      }
      auswaehlen(treffer)
      return !!treffer
    },
    abwaehlen: () => auswaehlen(null),
    greifen() {
      tDreh = tWink = 1
      dreh.griff = dreh.ist
      dreh.tempo = 0
      dreh.zeit = performance.now()
    },
    ansicht(grundriss, sofort) {
      blick.von = blick.ist
      blick.nach = grundriss ? 1 : 0
      tBlick = sofort || ruhig ? 1 : 0
      if (tBlick === 1) blick.ist = blick.nach
      start()
    },
    drehen(rad) {
      const roh = dreh.griff + rad
      const vorher = dreh.ist
      const ueber = Math.max(0, Math.abs(roh) - GRENZE)
      // Gummiband: jenseits der Grenze nur noch ein Bruchteil des Weges
      dreh.ist = Math.sign(roh) * (Math.min(Math.abs(roh), GRENZE) + 0.22 * (1 - Math.exp(-ueber * 1.6)))
      const jetzt = performance.now()
      dreh.tempo = MathUtils.lerp(dreh.tempo, (dreh.ist - vorher) / Math.max(jetzt - dreh.zeit, 8), 0.5)
      dreh.zeit = jetzt
      start()
    },
    loslassen() {
      // Schwung läuft aus, außerhalb der Grenze federt der Raum zurück
      const schwung = ruhig || performance.now() - dreh.zeit > 80 ? 0 : dreh.tempo * 170
      dreh.von = dreh.ist
      dreh.nach = MathUtils.clamp(dreh.ist + schwung, -GRENZE, GRENZE)
      tDreh = ruhig ? 0.99 : 0
      start()
    },
    ende() {
      tot = true
      cancelAnimationFrame(bild)
      messen.disconnect()
      sehen.disconnect()
      renderer.domElement.removeEventListener("webglcontextrestored", wieder)
      renderer.domElement.removeEventListener("webglcontextlost", verloren)
      hell.dispose()
      szene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose()
          for (const m of [o.material].flat()) {
            m.map?.dispose()
            m.dispose()
          }
        }
      })
      sonne.dispose()
      renderer.dispose()
      // Sonst hält der Browser den Kontext bis zur nächsten Speicherbereinigung
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
  // Nach einem Verlust der Grafikkarte (Tab lange im Hintergrund) neu zeichnen
  const verloren = () => {
    renderer.domElement.style.visibility = "hidden"
    melder.verloren()
  }
  const wieder = () => {
    renderer.domElement.style.visibility = ""
    schattenAlt = true
    start()
    melder.bereit()
  }
  renderer.domElement.addEventListener("webglcontextlost", verloren)
  renderer.domElement.addEventListener("webglcontextrestored", wieder)
  messen.observe(buehne)
  sehen.observe(buehne)
  return api
}

