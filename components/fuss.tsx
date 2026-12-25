import Image from "next/image"
import Link from "next/link"

import { KundenWahl } from "@/components/kunden-wahl"
import { BRANCHEN } from "@/lib/inhalt/branchen"
import { FIRMA, FUSSNAVIGATION, NAVIGATION, RECHTLICHES } from "@/lib/site"

const Spalte = ({ titel, links }: { titel: string; links: { titel: string; href: string }[] }) => (
  <nav aria-label={titel}>
    <h2 className="font-semibold">{titel}</h2>
    <ul className="mt-2">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="inline-flex min-h-11 items-center text-weiss/75 transition-colors duration-150 hover:text-weiss">
            {l.titel}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)

export function Fuss() {
  return (
    <footer className="auf-dunkel bg-graphit pb-28 text-weiss lg:pb-10">
      <div className="rahmen pt-14 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Image src="/logo-hell.png" alt="Fitness Leasing" width={707} height={164} className="h-12 w-auto" sizes="220px" />
            <address className="mt-6 leading-relaxed text-weiss/75 not-italic">
              {FIRMA.name}
              <br />
              {FIRMA.strasse}
              <br />
              {FIRMA.plz} {FIRMA.ort}
            </address>
            <p className="mt-4 flex flex-col items-start">
              <a href={FIRMA.telefonLink} className="flex min-h-11 items-center font-semibold">{FIRMA.telefon}</a>
              <a href={`mailto:${FIRMA.email}`} className="flex min-h-11 items-center font-semibold">{FIRMA.email}</a>
            </p>
            <p className="mt-2 text-sm text-weiss/75">{FIRMA.zeiten}</p>
            <KundenWahl dunkel className="mt-6" />
          </div>
          <Spalte titel="Angebot" links={[...NAVIGATION]} />
          <Spalte titel="Branchen" links={BRANCHEN.map((b) => ({ titel: b.name, href: `/branchen/${b.slug}` }))} />
          <Spalte titel="Unternehmen" links={[...FUSSNAVIGATION]} />
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-linie-hell pt-6 text-sm text-weiss/75 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} {FIRMA.name}. Monatsraten netto und nur für Gewerbekunden. Privatkunden erhalten ein eigenes Angebot.</p>
          <ul className="flex flex-wrap gap-x-6">
            {RECHTLICHES.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-flex min-h-11 items-center hover:text-weiss">{r.titel}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
