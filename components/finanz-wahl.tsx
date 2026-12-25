"use client"

import Link from "next/link"
import { useState } from "react"
import { Check } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { merken } from "@/lib/auswahl"
import { MODELLE, MODELLE_PRIVAT, ZIELE } from "@/lib/inhalt/finanzierung"
import { cn } from "@/lib/utils"

type Weg = {
  id: string
  ziel: string
  name: string
  kurz: string
  text: string
  zeilen: readonly (readonly [string, string])[]
}

const FIRMA: Weg[] = ZIELE.map((z) => {
  const m = MODELLE.find((x) => x.id === z.modell)!
  return {
    ...m,
    ziel: z.titel,
    zeilen: [["Liquidität", m.liquiditaet], ["Eigentum", m.eigentum], ["Steuer", m.steuer], ["Laufzeit", m.laufzeit], ["Am Ende", m.ende]],
  }
})

function Wege({ name, frage, wege, className, children }: { name: string; frage: string; wege: readonly Weg[]; className: string; children?: React.ReactNode }) {
  const [n, setN] = useState(0)
  const m = wege[n]
  return (
    <div className={className}>
    <p aria-hidden className="t-klein mb-4">{frage}</p>
    <div className="grid gap-x-3 gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[auto_1fr]">
      <fieldset>
        <legend className="sr-only">{frage}</legend>
        {/* Eine Fläche statt vier Kästen: Die Markierung wandert zur gewählten Zeile */}
        <div className="rund bg-weiss p-1.5">
          <div
            className="relative grid auto-rows-fr grid-cols-2 lg:grid-cols-1"
            style={{ "--n": n, "--mx": n % 2, "--my": Math.floor(n / 2), "--mz": Math.ceil(wege.length / 2), "--dz": wege.length } as React.CSSProperties}
          >
          <span aria-hidden className="gleiter marke rund-innen absolute top-0 left-0 bg-laub transition-transform duration-350 ease-griff" />
          {wege.map((w, i) => (
            <label
              key={w.id}
              className="rund-innen group/zeile relative flex min-h-15 cursor-pointer items-center justify-between gap-2 px-4 leading-tight font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-graphit lg:min-h-20 lg:px-7 lg:text-lg"
            >
              <input type="radio" name={name} className="sr-only" checked={n === i} onChange={() => setN(i)} />
              <span className={cn("transition-[translate] duration-300 ease-griff", n !== i && "lg:group-hover/zeile:translate-x-1.5")}>{w.ziel}</span>
              <Check aria-hidden className={cn("size-5 shrink-0 transition-[opacity,filter,scale] duration-220 max-sm:hidden", n !== i && "scale-60 opacity-0 blur-[4px]")} />
            </label>
          ))}
          </div>
        </div>
      </fieldset>
      <div className="rund bg-weiss p-6 sm:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-14">
        <div key={m.id} className="animate-[einblenden_260ms_var(--ease)]">
          <h3 className="t-zwischen lg:text-[2.25rem]">{m.name}</h3>
          <p className="t-klein mt-2 text-stahl">{m.kurz}</p>
          <p className="mt-4 max-w-[58ch] lg:min-h-[4lh]">{m.text}</p>
          <dl className="mt-6">
            {m.zeilen.map(([titel, wert]) => (
              <div key={titel} className="grid gap-x-6 border-t py-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                <dt className="font-semibold">{titel}</dt>
                <dd className="text-stahl">{wert}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="sr-only" aria-live="polite">{m.name}: {m.kurz}</p>
        <Link href="#anfrage" onClick={() => merken({ modell: m.id })} className={cn(buttonVariants(), "mt-6 max-sm:w-full")}>
          {m.name} anfragen
        </Link>
      </div>
      {children}
    </div>
    </div>
  )
}

/** Vom Ziel zum Modell: erst fragen, was wichtig ist, dann das passende Modell zeigen. */
export function FinanzWahl({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <Wege name="ziel-firma" frage="Was ist Ihnen am wichtigsten?" wege={FIRMA} className="nur-firma">{children}</Wege>
      <Wege name="ziel-privat" frage="Wie möchten Sie bezahlen?" wege={MODELLE_PRIVAT} className="nur-privat" />
    </>
  )
}
