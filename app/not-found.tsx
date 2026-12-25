import Link from "next/link"

import { Anfrage } from "@/components/anfrage"
import { buttonVariants } from "@/components/ui/button"

export const metadata = { title: "Seite nicht gefunden" }

export default function NichtGefunden() {
  return (
    <>
    <section className="bg-estrich">
      <div className="rahmen flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="t-hero">Diese Seite gibt es nicht</h1>
        <p className="t-lead mt-5 max-w-[46ch] text-stahl">Vielleicht ist sie mit der neuen Website umgezogen. Hier geht es weiter:</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({ size: "gross" })}>Zur Startseite</Link>
          <Link href="/geraete" className={buttonVariants({ size: "gross", variant: "linie" })}>Geräte und Marken</Link>
        </div>
      </div>
    </section>
    <Anfrage />
    </>
  )
}
