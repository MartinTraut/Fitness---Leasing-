"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, Phone, X } from "lucide-react"

import { AnfrageText } from "@/components/anfrage-link"
import { KundenAnsage, KundenWahl } from "@/components/kunden-wahl"
import { buttonVariants } from "@/components/ui/button"
import { anfrageZiel, FIRMA, FUSSNAVIGATION, NAVIGATION } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Kopf({ branchen }: { branchen: { titel: string; href: string }[] }) {
  const pfad = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const [offen, setOffen] = useState(false)
  const [gescrollt, setGescrollt] = useState(false)
  const [unterHero, setUnterHero] = useState(false)

  useEffect(() => {
    const pruefen = () => {
      setGescrollt(window.scrollY > 12)
      setUnterHero(window.scrollY > 480)
    }
    pruefen()
    window.addEventListener("scroll", pruefen, { passive: true })
    return () => window.removeEventListener("scroll", pruefen)
  }, [])

  // Zurück im Browser wechselt die Seite, ohne dass im Menü etwas angetippt wurde
  useEffect(() => dialog.current?.close(), [pfad])

  const oeffnen = () => {
    dialog.current?.showModal()
    setOffen(true)
  }
  const schliessen = () => dialog.current?.close()
  const aktiv = (href: string) => pfad === href || pfad.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-(--kopf) transition-[background-color,box-shadow] duration-250",
        gescrollt || pfad !== "/" ? "bg-weiss" : "bg-estrich",
        gescrollt && "shadow-[0_1px_0_var(--linie)]"
      )}
    >
      <div className="rahmen flex h-full items-center gap-8">
        <Link href="/" className="flex min-h-11 min-w-0 max-w-[55vw] items-center" aria-label="Fitness Leasing, zur Startseite">
          <Image src="/logo.png" alt="" width={707} height={164} preload className="h-10 w-auto object-contain object-left sm:h-11" sizes="190px" />
        </Link>
        <nav aria-label="Hauptnavigation" className="ml-auto hidden lg:block">
          <ul className="flex">
            {NAVIGATION.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={aktiv(n.href) ? "page" : undefined}
                  className="group relative flex min-h-11 items-center px-3 text-[0.9375rem] font-medium xl:px-4"
                >
                  {n.titel}
                  <span
                    className={cn(
                      "absolute inset-x-3 bottom-1.5 h-0.5 origin-left bg-laub transition-transform duration-200 ease-griff xl:inset-x-4",
                      aktiv(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {/* Auf der Startseite steht die große Wahl schon im ersten Bild */}
          <div inert={pfad === "/" && !unterHero} className="mr-2 transition-[opacity,translate] duration-250 ease-griff max-xl:hidden inert:-translate-y-1 inert:opacity-0">
            <KundenWahl groesse="klein" className="[&_.kunden-wahl]:bg-weiss" />
          </div>
          <a href={FIRMA.telefonLink} className="hidden min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold whitespace-nowrap min-[90rem]:flex">
            <Phone className="size-4 text-laub" aria-hidden />
            {FIRMA.telefon}
          </a>
          <Link href={anfrageZiel(pfad)} className={cn(buttonVariants({ size: "klein" }), "max-lg:hidden")}>
            <AnfrageText />
          </Link>
          <button
            type="button"
            onClick={oeffnen}
            aria-haspopup="dialog"
            aria-expanded={offen}
            className="-mr-2 flex min-h-11 items-center gap-2 px-3 font-semibold lg:hidden"
          >
            Menü
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Menü"
        onClose={() => setOffen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) schliessen()
        }}
        className="menue fixed inset-x-0 top-0 m-0 max-h-dvh w-full max-w-none overflow-y-auto overscroll-contain bg-weiss text-graphit backdrop:bg-graphit/60"
      >
        <div className="px-(--rand) pb-8">
          <div className="flex h-(--kopf) items-center justify-between">
            <Image src="/logo.png" alt="Fitness Leasing" width={707} height={164} className="h-10 w-auto" sizes="190px" />
            <button type="button" onClick={schliessen} className="-mr-2 flex min-h-11 items-center gap-2 px-3 font-semibold">
              Schließen
              <span className="symbole" aria-hidden>
                <Menu data-an={!offen} className="symbol size-5" />
                <X data-an={offen} className="symbol size-5" />
              </span>
            </button>
          </div>
          <KundenWahl groesse="gross" className="mt-1 mb-3 [&_.kunden-wahl]:max-w-none [&_.kunden-wahl]:bg-weiss" />
          <KundenAnsage />
          <nav aria-label="Menü">
            <ul className="mt-2">
              {NAVIGATION.map((n) => (
                <li key={n.href} className="border-b">
                  <Link href={n.href} aria-current={aktiv(n.href) ? "page" : undefined} className="t-zwischen flex min-h-14 items-center decoration-laub decoration-3 underline-offset-8 aria-[current=page]:underline">
                    {n.titel}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-5 grid grid-cols-2 gap-x-6">
              {[...FUSSNAVIGATION, ...branchen].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="flex min-h-11 items-center text-stahl">
                    {n.titel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={FIRMA.telefonLink} className={cn(buttonVariants({ variant: "linie", size: "gross" }), "mt-6 w-full")}>
            <Phone aria-hidden />
            {FIRMA.telefon}
          </a>
          <p className="mt-3 text-center text-sm text-stahl">{FIRMA.zeiten}</p>
        </div>
      </dialog>
    </header>
  )
}
