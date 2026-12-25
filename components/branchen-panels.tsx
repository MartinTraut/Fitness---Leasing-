"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import type { Branche } from "@/lib/inhalt/branchen"
import { cn } from "@/lib/utils"

/** Desktop: Das Panel unter Zeiger oder Fokus wächst. Telefon: alle Angaben stehen offen da,
 *  der erste Fingertipp führt direkt zur Seite. */
export function BranchenPanels({ branchen }: { branchen: Pick<Branche, "slug" | "name" | "panel" | "bild" | "fokus" | "fokusSchmal">[] }) {
  const [aktiv, setAktiv] = useState(0)
  return (
    <ul className="flex flex-col gap-px lg:h-[38rem] lg:flex-row">
      {branchen.map((b, i) => (
        <li
          key={b.slug}
          onMouseEnter={() => setAktiv(i)}
          onFocus={() => setAktiv(i)}
          className="min-w-0 transition-[flex-grow] duration-450 ease-griff lg:flex-[1_1_0%]"
          style={{ flexGrow: aktiv === i ? 4.2 : 1 }}
        >
          <Link href={`/branchen/${b.slug}`} className="group relative block h-52 overflow-hidden bg-graphit text-weiss sm:h-64 lg:h-full">
            <Image
              src={b.bild}
              alt=""
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              style={{ "--f": b.fokus, "--s": b.fokusSchmal ?? b.fokus } as React.CSSProperties}
              className={cn("branchen-bild object-cover object-(--f) transition-[filter,object-position] duration-450 ease-griff", aktiv !== i && "lg:object-(--s) lg:brightness-[0.62]")}
            />
            <span className="absolute inset-0 bg-linear-to-t from-[#141716]/90 via-[#141716]/30 via-45% to-transparent max-lg:via-[#141716]/60 max-lg:via-50%" />
            <span className={cn("absolute inset-x-0 bottom-0 p-5 lg:p-6", i === 0 && "lg:pl-(--rand)")}>
              <span className="block min-w-0">
                <span
                  className={cn(
                    "t-zwischen block whitespace-nowrap transition-[translate,rotate] duration-450 ease-griff",
                    aktiv !== i && "lg:origin-bottom-left lg:translate-x-7 lg:-rotate-90"
                  )}
                >
                  {b.name}
                </span>
                <span className={cn("mt-1 block transition-opacity duration-250 lg:whitespace-nowrap", aktiv === i ? "delay-150" : "lg:absolute lg:opacity-0")}>
                  {b.panel}
                </span>
              </span>
            </span>
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-1.5 origin-left bg-laub transition-transform duration-450 ease-griff max-lg:hidden", aktiv !== i && "lg:scale-x-0")} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
