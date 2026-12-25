"use client"

import Image from "next/image"
import { useState } from "react"
import { Plus } from "lucide-react"

import { AnfrageLink } from "@/components/anfrage-link"
import type { Kunde } from "@/lib/anfrage"
import { RAEUME_FUER, preisText } from "@/lib/inhalt/raeume"
import { cn } from "@/lib/utils"

export function Preisliste({ kunde }: { kunde: Kunde }) {
  const [offen, setOffen] = useState(1)
  return (
    <ul className={`nur-${kunde} border-t border-graphit`}>
      {RAEUME_FUER[kunde].map((r, i) => {
        const an = i === offen
        return (
          <li key={r.id} className="border-b">
            <h2>
              <button type="button" aria-expanded={an} aria-controls={`raum-${r.id}`} onClick={() => setOffen(an ? -1 : i)} className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-x-4 py-6 text-left sm:grid-cols-[1fr_1fr_auto_auto] sm:gap-x-8">
                <span className="t-titel">{r.flaeche} m²</span>
                <span className="text-stahl max-sm:hidden">{r.personen} Personen gleichzeitig</span>
                {r.preis ? (
                  <span className="t-zwischen text-right">ab {preisText(r.preis)} €<span className="block text-sm font-normal tracking-normal text-stahl [font-stretch:100%]">im Monat, netto</span></span>
                ) : (
                  <span className="text-right font-semibold">Preis nach <br className="sm:hidden" />Geräteauswahl</span>
                )}
                <span className={cn("grid size-9 place-items-center transition-[rotate,color] duration-300 ease-griff", an ? "rotate-45 text-laub" : "text-stahl")}>
                  <Plus className="size-7" strokeWidth={1.75} aria-hidden />
                </span>
              </button>
            </h2>
            <div id={`raum-${r.id}`} className="klappe" data-offen={an}>
              <div>
                <div className="grid gap-8 pt-2 pb-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
                  <div className="relative aspect-2/1 overflow-hidden bg-estrich">
                    <Image src={r.bild} alt={r.bildAlt} fill sizes="(min-width: 64rem) 55vw, 100vw" className={r.preis ? "object-cover" : "object-contain p-2"} />
                  </div>
                  <div>
                    <p>{r.text}</p>
                    <p className="mt-5 font-semibold">Beispiel für die Ausstattung</p>
                    <ul className="mt-2 grid grid-cols-2 gap-x-6 text-stahl">
                      {r.ausstattung.map((a) => <li key={a} className="py-1">{a}</li>)}
                    </ul>
                    <AnfrageLink wahl={{ raum: r.id }} className="mt-7">Angebot für {r.flaeche} m²</AnfrageLink>
                  </div>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
