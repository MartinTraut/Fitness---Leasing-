import Image from "next/image"
import Link from "next/link"
import { ViewTransition } from "react"

import type { Brotkrume } from "@/lib/schema"

export function Brotkrumen({ krumen }: { krumen: Brotkrume[] }) {
  return (
    <nav aria-label="Brotkrumen" className="text-[0.9375rem] text-stahl">
      <ol className="flex flex-wrap items-center">
        {[{ titel: "Start", href: "/" }, ...krumen].map((k, i, alle) => (
          <li key={k.href} className="flex items-center">
            {i > 0 && <span aria-hidden className="px-2">/</span>}
            {i === alle.length - 1 ? (
              <span aria-current="page" className="inline-flex min-h-11 items-center">{k.titel}</span>
            ) : (
              <Link href={k.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{k.titel}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Seitenkopf({ krumen, titel, text, bild, children }: {
  krumen: Brotkrume[]
  titel: React.ReactNode
  text: React.ReactNode
  bild?: { src: string; alt: string; fokus?: string; name?: string }
  children?: React.ReactNode
}) {
  const inhalt = (
    <>
      <Brotkrumen krumen={krumen} />
      <h1 className="t-hero mt-4 text-balance">{titel}</h1>
      <p className="t-lead mt-6 max-w-[54ch] text-stahl">{text}</p>
      {children && <div className="mt-8 flex flex-wrap gap-x-3 gap-y-7">{children}</div>}
    </>
  )
  if (!bild)
    return (
      <section className="licht">
        <div className="rahmen max-w-[88rem] pt-6 pb-14 lg:pt-10 lg:pb-20 [&>h1]:max-w-[20ch]">{inhalt}</div>
      </section>
    )
  return (
    <section className="licht">
      <div className="lg:grid lg:min-h-[36rem] lg:grid-cols-2">
        <div className="px-(--rand) pt-6 pb-10 lg:flex lg:flex-col lg:justify-center lg:py-14 lg:pr-14 lg:pl-[max(var(--rand),calc((100vw-88rem)/2))]">
          <div>{inhalt}</div>
        </div>
        <ViewTransition name={bild.name} share="foto" default="none">
          <div className="relative aspect-4/3 overflow-hidden sm:aspect-video lg:aspect-auto">
            <Image src={bild.src} alt={bild.alt} fill preload sizes="(min-width: 64rem) 50vw, 100vw" style={{ objectPosition: bild.fokus }} className="object-cover" />
          </div>
        </ViewTransition>
      </div>
    </section>
  )
}
