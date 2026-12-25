"use client"

import Image from "next/image"
import { use, useRef, useState } from "react"
import { Expand } from "lucide-react"

import { ProjektOeffnen } from "@/components/projekte"
import { referenz } from "@/lib/inhalt/referenzen"
import { cn } from "@/lib/utils"

const KUNDEN = [
  { ref: "nokia-berlin", name: "Nokia", ort: "Berlin" },
  { ref: "boettcher-jena", name: "Böttcher AG", ort: "Jena" },
  { ref: "steigenberger-frankfurt", name: "Steigenberger", ort: "Frankfurt am Main" },
  { ref: "silvretta-klosters", name: "Parkhotel Silvretta", ort: "Klosters" },
  { ref: "legere-luxemburg", name: "Légère Hotel", ort: "Luxemburg" },
  { ref: "feuerwehr-bremen", name: "Feuerwehr Bremen", ort: "Sieben Wachen" },
].map((k) => ({ ...k, projekt: referenz(k.ref) }))
const REIHE = KUNDEN.map((k) => k.ref)

/** Kundenliste mit großem Foto. Zeiger oder Fingertipp wechselt das Foto, ein Klick auf den
 *  gewählten Namen oder auf das Foto öffnet das Projekt. */
export function Kundenliste({ children }: { children?: React.ReactNode }) {
  const oeffnen = use(ProjektOeffnen)
  const [[n, vorher], setN] = useState([0, 0])
  const buehne = useRef<HTMLSpanElement>(null)
  const zeigen = (i: number) => setN(([alt, davor]) => (i === alt ? [alt, davor] : [i, alt]))
  const auf = () => buehne.current && oeffnen(REIHE[n], REIHE, buehne.current)
  return (
    <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <h2 id="kunden" className="t-titel lg:col-start-1">Hier wird schon trainiert</h2>
      <button
        type="button"
        onClick={auf}
        aria-haspopup="dialog"
        aria-label={`Projekt ansehen: ${KUNDEN[n].projekt.name}, ${KUNDEN[n].projekt.ort}`}
        className="ring-innen group/bild relative block aspect-4/3 w-full overflow-hidden bg-estrich text-left max-lg:-mx-(--rand) max-lg:w-auto lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:aspect-auto lg:min-h-[36rem]"
      >
        <span ref={buehne} className="absolute inset-0 overflow-hidden">
          {KUNDEN.map((k, i) => (
            <span
              key={k.ref}
              // Das neue Foto zieht sich über das vorige, darunter blitzt nichts durch
              className={cn("absolute inset-0", i === n ? "z-2" : i === vorher ? "z-1" : "invisible", i === n && n !== vorher && "animate-[aufziehen_450ms_var(--ease)]")}
            >
              <Image src={k.projekt.bild} alt={i === n ? k.projekt.alt : ""} fill sizes="(min-width: 64rem) 55vw, 100vw" className="object-cover" />
            </span>
          ))}
        </span>
        <span aria-hidden className="absolute right-4 bottom-4 z-3 text-weiss drop-shadow-[0_0_5px_rgb(0_0_0/0.75)]">
          <Expand className="size-6" />
        </span>
      </button>
      <ul className="self-start lg:col-start-1">
        {KUNDEN.map((k, i) => (
          <li key={k.ref} className="border-t border-linie last:border-b">
            <button
              type="button"
              aria-pressed={i === n}
              onPointerEnter={(e) => e.pointerType === "mouse" && zeigen(i)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && zeigen(i)}
              onClick={() => (i === n ? auf() : zeigen(i))}
              className="relative flex min-h-14 w-full flex-wrap items-baseline justify-between gap-x-4 py-3 text-left lg:min-h-17 lg:py-4"
            >
              <span aria-hidden className={cn("absolute inset-x-0 -top-px h-[3px] origin-left bg-laub transition-transform duration-450 ease-griff", i !== n && "scale-x-0")} />
              <span className={cn("t-zwischen transition-[color,translate] duration-250 ease-griff", i === n ? "text-graphit lg:translate-x-3" : "text-stahl")}>{k.name}</span>
              <span className={cn("transition-colors duration-250", i === n ? "text-graphit" : "text-stahl")}>{k.ort}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="self-end lg:col-start-1">{children}</div>
    </div>
  )
}
