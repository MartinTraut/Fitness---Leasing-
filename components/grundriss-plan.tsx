"use client"

import type { Kunde } from "@/lib/anfrage"
import { useAuswahl } from "@/lib/auswahl"
import { raumFuer, type Raum } from "@/lib/inhalt/raeume"
import { cn } from "@/lib/utils"
import { GRUNDRISSE, type Geraet } from "./planer/grundrisse"

/** Umrisse von oben in Metern, Maße wie im 3D-Modell (szene.ts) */
const kasten = (x: number, z: number, b: number, t: number) => `M${x - b / 2} ${z - t / 2}h${b}v${t}h${-b}z`
const UMRISSE: Partial<Record<Geraet, string>> = {
  laufband: kasten(0, 0, 0.84, 2) + kasten(0, 0.12, 0.56, 1.62) + "M-.42 -.78h.84",
  crosstrainer: kasten(0, 0, 0.66, 1.75) + kasten(-0.17, 0.1, 0.16, 0.9) + kasten(0.17, 0.1, 0.16, 0.9) + "M-.33 -.62h.66",
  ergometer: kasten(0, 0, 0.5, 1.1) + kasten(0, 0.3, 0.24, 0.28) + "M-.26 -.3h.52",
  ruder: kasten(0, -0.8, 0.56, 0.5) + kasten(0, 0.25, 0.14, 1.6) + kasten(0, 0.5, 0.34, 0.26),
  station: kasten(0, -0.55, 1.9, 0.34) + kasten(0, 0.2, 0.44, 0.7) + "M-.5 .42h1M-.42 -.38v.8M.42 -.38v.8",
  presse: kasten(0, -0.55, 1.1, 0.3) + kasten(0, 0.2, 0.46, 0.7) + "M-.5 -.4v.85M.5 -.4v.85",
  beinpresse: kasten(0, 0, 0.8, 1.8) + kasten(0, 0.45, 0.5, 0.8) + kasten(0, -0.72, 0.66, 0.1),
  rack: kasten(0, -0.05, 1.28, 1.08) + "M-1 .55h2M-.78 .36v.38M.78 .36v.38",
  bank: kasten(0, 0, 0.36, 1.3) + "M-.18 .1h.36",
  hanteln: kasten(0, 0, 1.96, 0.45) + "M-.95 0h1.9M-.48 -.22v.45M0 -.22v.45M.48 -.22v.45",
}
const TUER = 0.95

/** Grundriss des gewählten Raums. Zeichnet sich mit dem Scrollen: erst Wände, dann Tür und Fenster, dann Geräte. */
function Plan({ raum }: { raum: Raum }) {
  const [b, t] = raum.masse
  const [x, z] = [b / 2, t / 2]
  const rand = b * 0.012
  const tuer = -x + b * 0.14
  const plaetze = GRUNDRISSE[raum.id].filter(([g]) => g !== "person")
  return (
    <figure>
      <svg
        viewBox={`${-x - rand} ${-z - rand} ${b + 2 * rand} ${t + 2 * rand}`}
        className="ablauf-plan w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={b * 0.0042}
        role="img"
        aria-label={`Grundriss mit ${raum.flaeche} m²: ${raum.ausstattung.join(", ")}`}
      >
        <g strokeWidth={b * 0.013} strokeLinecap="square" className="p1">
          <path pathLength="1" d={`M${-x} ${-z}H${x}V${z}H${tuer + TUER}`} />
          <path pathLength="1" d={`M${tuer} ${z}H${-x}V${-z}`} />
        </g>
        <g className="p2">
          <path pathLength="1" d={`M${tuer + TUER} ${z}A${TUER} ${TUER} 0 0 0 ${tuer} ${z - TUER}V${z}`} />
          <path stroke="var(--plan-grund, #fff)" strokeWidth={b * 0.006} pathLength="1" d={`M${-x * 0.8} ${-z}H${-x * 0.05}M${x * 0.15} ${-z}H${x * 0.8}`} />
        </g>
        {plaetze.map(([g, px, pz, dreh = 0], i) => (
          <g key={i} className={cn("text-laub", g === "matte" ? "p4" : "p3")} stroke="currentColor" transform={`translate(${px} ${pz}) rotate(${-dreh})`}>
            {g === "matte" ? (
              <rect pathLength="1" x={-0.33} y={-0.9} width={0.66} height={1.8} rx={0.08} />
            ) : g === "pflanze" ? (
              <path pathLength="1" d="M-.22 0a.22 .22 0 1 0 .44 0a.22 .22 0 1 0 -.44 0M-.14 0h.28M0 -.14v.28" />
            ) : (
              <path pathLength="1" d={UMRISSE[g]} />
            )}
          </g>
        ))}
      </svg>
      <figcaption className="mt-4 text-stahl">
        Planungsbeispiel mit {raum.flaeche} m², {b.toLocaleString("de-DE")} × {t.toLocaleString("de-DE")} m
      </figcaption>
    </figure>
  )
}

export function GrundrissPlan() {
  const { raum } = useAuswahl()
  return (["firma", "privat"] as Kunde[]).map((k) => (
    // Feste Bühne: Räume sind unterschiedlich tief, beim Wechsel darf darunter nichts springen
    <div key={k} className={cn("lg:min-h-[32rem]", `nur-${k}`)}>
      <Plan raum={raumFuer(k, raum)} />
    </div>
  ))
}
