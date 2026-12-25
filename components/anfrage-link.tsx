"use client"

import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "@/components/ui/button"
import { merken, useAuswahl, type Auswahl } from "@/lib/auswahl"
import { RAEUME, RAEUME_PRIVAT } from "@/lib/inhalt/raeume"
import { cn } from "@/lib/utils"

/** Springt zum Formular auf derselben Seite und nimmt die Auswahl mit. */
export function AnfrageLink({ wahl, className, variant, size, children, roh }: {
  wahl: Auswahl
  className?: string
  children: React.ReactNode
  roh?: boolean
} & VariantProps<typeof buttonVariants>) {
  return (
    <a href="#anfrage" onClick={() => merken(wahl)} className={roh ? className : cn(buttonVariants({ variant, size }), className)}>
      {children}
    </a>
  )
}

/** Knopftext in Kopf und Daumenleiste: zeigt, dass die gewählte Größe mitgenommen wird. */
export function AnfrageText() {
  const { raum } = useAuswahl()
  const r = [...RAEUME, ...RAEUME_PRIVAT].find((x) => x.id === raum)
  const text = r ? `Angebot für ${r.flaeche} m²` : "Angebot anfordern"
  return (
    <span className="inline-grid">
      <span aria-hidden className="invisible col-start-1 row-start-1">Angebot anfordern</span>
      <span key={text} className={cn("col-start-1 row-start-1", r && "animate-[einblenden_220ms_var(--ease)]")}>{text}</span>
    </span>
  )
}
