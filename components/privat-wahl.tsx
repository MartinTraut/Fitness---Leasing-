import Image from "next/image"

import { AnfrageLink } from "@/components/anfrage-link"
import { RAEUME_PRIVAT } from "@/lib/inhalt/raeume"
import { cn } from "@/lib/utils"

const p15 = RAEUME_PRIVAT[0]
const p40 = RAEUME_PRIVAT[3]

const WEGE = [
  { raum: "geraet", titel: "Ein einzelnes Gerät", text: "Laufband, Ergometer, Crosstrainer oder Kraftstation. Neu, als Leasingrückläufer oder Ausstellungsgerät.", bild: "/img/raum-rudern.webp", foto: true },
  { raum: p15.id, titel: "Ein Zimmer mit 15 m²", text: p15.ausstattung.join(", "), bild: p15.bild },
  { raum: p40.id, titel: "Ein ganzer Raum mit 40 m²", text: p40.ausstattung.join(", "), bild: p40.bild, gross: true },
]

/** Privatkunden wählen nach Umfang statt nach Branche. Ein Tipp füllt das Formular vor. */
export function PrivatWahl() {
  return (
    <section className="nur-privat licht py-(--abschnitt)" aria-labelledby="umfang">
      <div className="rahmen">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="umfang" className="t-titel max-w-[17ch]">Vom einzelnen Gerät bis zum ganzen Raum</h2>
          <p className="max-w-[44ch] text-stahl">Wählen Sie, was am ehesten passt. Die Auswahl steht dann schon im Formular und lässt sich dort ändern.</p>
        </div>
        <ul className="grid gap-3 lg:grid-cols-[1fr_1.7fr] lg:grid-rows-[1fr_1fr]">
          {WEGE.map((w) => (
            <li key={w.raum} className={cn(w.gross && "lg:col-start-2 lg:row-span-2 lg:row-start-1")}>
              <AnfrageLink roh wahl={{ raum: w.raum }} className="group relative flex h-full flex-col overflow-hidden bg-weiss">
                <span className={cn("relative block overflow-hidden licht", w.gross ? "aspect-5/4 lg:aspect-auto lg:flex-1" : cn("lg:flex-1", w.foto ? "aspect-2/1" : "aspect-3/2"))}>
                  <Image src={w.bild} alt="" fill sizes={w.gross ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 36vw, 100vw"} className={cn("transition-transform duration-450 ease-griff group-hover:scale-[1.03]", w.foto ? "object-cover object-[35%_60%]" : w.gross ? "object-contain p-3" : "object-cover")} />
                </span>
                <span className="block p-5 lg:p-6">
                  <span className="block">
                    <span className="t-zwischen block">{w.titel}</span>
                    <span className="mt-1.5 block max-w-[52ch] text-stahl">{w.text}</span>
                  </span>
                </span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-laub max-lg:hidden transition-transform duration-450 ease-griff group-hover:scale-x-100" />
              </AnfrageLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
