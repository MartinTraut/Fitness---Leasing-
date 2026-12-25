"use client"

import { startTransition, useState, ViewTransition } from "react"

import { Leiste } from "@/components/leiste"
import { ProjektBild } from "@/components/projekte"
import { REFERENZEN, type Kategorie, type Referenz } from "@/lib/inhalt/referenzen"
import { cn } from "@/lib/utils"

const FILTER: { titel: string; art: Kategorie | null }[] = [
  { titel: "Alle", art: null },
  { titel: "Hotels", art: "Hotel" },
  { titel: "Firmen", art: "Firma" },
  { titel: "Bildung", art: "Bildung" },
  { titel: "Feuerwehr", art: "Feuerwehr" },
  { titel: "Wohnen", art: "Wohnen" },
]

/** Drei Spalten nach echtem Seitenverhältnis, jedes Projekt in die gerade kürzeste. Eine Zeile ist 1 % der
 *  Rasterbreite. Zum Schluss werden die Spalten auf gleiche Länge gestreckt, die Fotos geben dabei etwas nach. */
function setzen(liste: Referenz[]) {
  const spalten: { nr: number; hoehe: number }[][] = [[], [], []]
  const summe = (s: { hoehe: number }[]) => s.reduce((n, x) => n + x.hoehe, 0)
  liste.forEach((r, nr) => {
    const kurz = spalten.reduce((a, b) => (summe(b) < summe(a) ? b : a))
    kurz.push({ nr, hoehe: 32 / Math.max(r.mass[0] / r.mass[1], 0.85) + 9 })
  })
  const ziel = Math.max(...spalten.map(summe))
  const ort: React.CSSProperties[] = []
  spalten.forEach((s, i) => {
    const ist = summe(s)
    const faktor = ist > ziel * 0.8 ? ziel / ist : 1
    let y = 0
    for (const x of s) {
      const von = Math.round(y)
      y += x.hoehe * faktor
      ort[x.nr] = { "--ort": `${von + 1} / ${i + 1} / ${Math.round(y) + 1} / ${i + 2}` } as React.CSSProperties
    }
  })
  return ort
}

export function ReferenzRaster({ liste = REFERENZEN, filter }: { liste?: Referenz[]; filter?: boolean }) {
  const [art, setArt] = useState<Kategorie | null>(null)
  const passend = art ? liste.filter((r) => r.kategorie === art) : liste
  // Fotos vom Gebäude statt vom Fitnessraum ans Ende
  const zeigen = filter ? [...passend].sort((a, b) => Number(!!a.gebaeude) - Number(!!b.gebaeude)) : passend
  const orte = filter ? setzen(zeigen) : []
  const reihe = zeigen.map((r) => r.id)
  return (
    <>
      {filter && (
        <Leiste className="-mx-(--rand) mb-10 px-(--rand)" role="group" aria-label="Referenzen filtern">
          <div className="flex w-max min-w-full gap-7 border-b border-linie sm:gap-9">
            {FILTER.map((f) => {
              const an = f.art === art
              return (
                <button
                  key={f.titel}
                  type="button"
                  aria-pressed={an}
                  onClick={() => startTransition(() => setArt(f.art))}
                  className={cn("t-klein relative min-h-14 transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:origin-left after:bg-laub after:transition-transform after:duration-300 after:ease-griff", an ? "text-graphit" : "text-stahl after:scale-x-0 hover:text-graphit")}
                >
                  {f.titel} <span className={"ml-0.5 align-super text-[0.65em] font-medium text-stahl"}>{f.art ? liste.filter((r) => r.kategorie === f.art).length : liste.length}</span>
                </button>
              )
            })}
          </div>
        </Leiste>
      )}
      <div className="@container">
      <ul className={cn("grid gap-x-6 sm:grid-cols-2", filter ? "lg:auto-rows-[1cqw] lg:grid-cols-3" : cn("gap-y-9", liste.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"))}>
        {zeigen.map((r, i) => (
          <ViewTransition key={r.id} update="auto" enter="auto" exit="auto">
            <li style={orte[i]} className={cn(filter && "pb-10 lg:flex lg:[grid-area:var(--ort)] lg:flex-col")}>
              <div style={filter ? { aspectRatio: `${Math.max(r.mass[0] / r.mass[1], 0.85)}` } : undefined} className={filter ? "lg:aspect-auto! lg:min-h-0 lg:flex-1" : "aspect-4/3"}>
                <ProjektBild projekt={r} reihe={reihe} sizes={filter ? "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw" : "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"} className="h-full" />
              </div>
              <h3 className="t-klein mt-3">{r.name}</h3>
              <p className="text-stahl">
                {r.ort}
                {r.jahr && `, ${r.jahr}`}
              </p>
            </li>
          </ViewTransition>
        ))}
      </ul>
      </div>
    </>
  )
}
