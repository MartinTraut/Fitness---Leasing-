"use client"

import { useId, useState } from "react"
import { Plus } from "lucide-react"

import { useKunde } from "@/lib/auswahl"
import type { Frage } from "@/lib/inhalt/faq"
import { cn } from "@/lib/utils"

export function Faq({ fragen, titel = "Häufige Fragen", text }: { fragen: Frage[]; titel?: string; text?: React.ReactNode }) {
  // undefined: noch nichts angetippt, dann steht die erste Frage offen
  const [gewaehlt, setGewaehlt] = useState<string | null>()
  const id = useId()
  const kunde = useKunde()
  const liste = kunde === "privat" ? [...fragen].sort((a, b) => Number(b.nur === "privat") - Number(a.nur === "privat")) : fragen
  const offen = gewaehlt === undefined ? liste[0]?.frage : gewaehlt
  return (
    <section className="abschnitt" aria-labelledby={`${id}-t`}>
      <div className="rahmen grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <div className="lg:sticky lg:top-[calc(var(--kopf)+3rem)] lg:self-start">
          <h2 id={`${id}-t`} className="t-titel">{titel}</h2>
          {text && <p className="mt-5 max-w-[42ch] text-stahl">{text}</p>}
        </div>
        <ul className="border-t border-graphit">
          {liste.map((f, i) => {
            const an = offen === f.frage
            return (
              <li key={f.frage} className={cn("border-b", f.nur === "firma" && "nur-firma")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={an}
                    aria-controls={`${id}-${i}`}
                    onClick={() => setGewaehlt(an ? null : f.frage)}
                    className="t-klein flex w-full wrap-anywhere text-pretty items-start justify-between gap-6 py-5 text-left"
                  >
                    {f.frage}
                    <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center transition-[rotate,color] duration-300 ease-griff", an ? "rotate-45 text-laub" : "text-stahl")}>
                      <Plus className="size-6" strokeWidth={1.75} aria-hidden />
                    </span>
                  </button>
                </h3>
                <div id={`${id}-${i}`} className="klappe" data-offen={an}>
                  <div>
                    <p className="max-w-[68ch] pr-10 pb-6 text-stahl">{f.antwort}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
