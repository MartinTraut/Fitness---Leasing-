"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Phone } from "lucide-react"

import { AnfrageText } from "@/components/anfrage-link"
import { buttonVariants } from "@/components/ui/button"
import { WhatsApp } from "@/components/whatsapp"
import { anfrageZiel, FIRMA } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Daumenleiste auf dem Telefon. Verschwindet, solange das Formular im Bild ist. */
export function Mobilleiste() {
  const pfad = usePathname()
  const [da, setDa] = useState(false)

  useEffect(() => {
    let formular = false
    const zeigen = () => setDa(window.scrollY > 480 && !formular)
    const ziel = document.getElementById("anfrage")
    const io = new IntersectionObserver(
      ([e]) => {
        formular = e.isIntersecting
        zeigen()
      },
      { rootMargin: "0px 0px -25% 0px" }
    )
    if (ziel) io.observe(ziel)
    zeigen()
    window.addEventListener("scroll", zeigen, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener("scroll", zeigen)
    }
  }, [pfad])

  const symbol = "grid size-12 shrink-0 place-items-center font-semibold"
  return (
    <div
      inert={!da}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 flex items-center gap-1 bg-weiss px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-1px_0_var(--linie)] transition-[translate,opacity] duration-300 ease-griff lg:hidden [@media(max-height:500px)]:hidden",
        da ? "translate-y-0" : "translate-y-24 opacity-0"
      )}
    >
      <a href={FIRMA.telefonLink} className={symbol} aria-label="Anrufen">
        <Phone className="size-5" aria-hidden />
      </a>
      <a href={FIRMA.whatsappLink} className={symbol} aria-label="Per WhatsApp schreiben" target="_blank" rel="noreferrer">
        <WhatsApp className="size-6" />
      </a>
      <Link href={anfrageZiel(pfad)} className={cn(buttonVariants(), "ml-1 min-h-13 min-w-0 flex-1 px-4 whitespace-normal text-[1.0625rem]")}>
        <AnfrageText />
      </Link>
    </div>
  )
}
