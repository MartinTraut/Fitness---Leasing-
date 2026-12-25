"use client"

import { useId } from "react"

import { KUNDEN_WAHL } from "@/lib/anfrage"
import { kundeSetzen, useGewechselt, useKunde } from "@/lib/auswahl"
import { cn } from "@/lib/utils"

const ZUSATZ = { firma: "Hotel, Praxis, Behörde", privat: "Training zuhause" }

/** „Ich bin Firma“ oder „Ich bin privat“. Überall derselbe Baustein mit demselben Zustand.
 *  gross: zwei Felder mit Erklärung. klein: Kurzform für die Kopfleiste.
 *  Schieber und Schriftfarbe hängen per CSS an html[data-kunde] und stimmen ab dem ersten Bild. */
export function KundenWahl({ className, dunkel, groesse = "normal" }: { className?: string; dunkel?: boolean; groesse?: "klein" | "normal" | "gross" }) {
  const kunde = useKunde()
  const name = useId()
  const gross = groesse === "gross"
  return (
    <fieldset className={className}>
      <legend className="sr-only">Sind Sie Firma oder Privatkunde?</legend>
      <div
        className={cn("kunden-wahl rund relative grid grid-cols-2 p-1", gross ? "w-full max-w-md" : "w-fit", dunkel ? "bg-weiss/12 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]" : "bg-weiss shadow-[inset_0_0_0_1px_var(--linie)]")}
        data-dunkel={dunkel}
      >
        <span aria-hidden className="schieber marke rund-innen absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] bg-laub transition-transform duration-300 ease-griff" />
        {KUNDEN_WAHL.map((k) => (
          <label
            key={k.wert}
            data-wert={k.wert}
            className={cn(
              "rund-innen relative flex cursor-pointer flex-col items-center justify-center text-center leading-tight font-semibold transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-graphit",
              gross ? "min-h-15 min-w-0 px-2 text-[1.0625rem]" : "min-h-11 px-4 text-[0.9375rem] whitespace-nowrap",
              dunkel && "has-focus-visible:outline-laub"
            )}
          >
            <input type="radio" name={name} value={k.wert} checked={kunde === k.wert} onChange={(e) => kundeSetzen(k.wert, e.currentTarget.closest(".kunden-wahl") ?? undefined)} className="sr-only" />
            <span className={cn(groesse === "klein" && "capitalize")}>
              <span className={cn(groesse === "klein" && "sr-only")}>Ich bin </span>
              {k.titel}
            </span>
            {gross && <span className="mt-0.5 text-[0.8125rem] font-normal">{ZUSATZ[k.wert]}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Sagt den Wechsel an, statt jede geänderte Stelle einzeln. Beim Seitenaufruf bleibt sie leer.
 *  Steht zusätzlich im Menü, weil der offene Dialog alles außerhalb stummschaltet. */
export function KundenAnsage() {
  const kunde = useKunde()
  const gewechselt = useGewechselt()
  return (
    <p role="status" className="sr-only">
      {gewechselt && (kunde === "privat" ? "Ansicht für Privatkunden. Preise nach Geräteauswahl." : "Ansicht für Firmen. Monatsraten netto.")}
    </p>
  )
}
