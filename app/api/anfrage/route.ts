import { alsText, betreff, pruefen, saeubern } from "@/lib/anfrage"

const FENSTER = 10 * 60_000
const HOECHSTENS = 5
const GROESSE = 32_000
const zugriffe = new Map<string, number[]>()

/** Einfache Bremse je Serverinstanz. Für hohen Andrang gehört sie vor die Anwendung (Firewall). */
function zuViele(ip: string | null) {
  const jetzt = Date.now()
  if (zugriffe.size > 5000)
    for (const [k, zeiten] of zugriffe) if (zeiten.every((t) => jetzt - t >= FENSTER)) zugriffe.delete(k)
  const schluessel = ip ?? "unbekannt"
  const liste = (zugriffe.get(schluessel) ?? []).filter((t) => jetzt - t < FENSTER)
  liste.push(jetzt)
  zugriffe.set(schluessel, liste)
  // Ohne Adresse teilen sich alle Besucher einen Zähler, dann gilt eine weitere Grenze
  return liste.length > (ip ? HOECHSTENS : HOECHSTENS * 10)
}

/** x-real-ip setzt der Hoster. In x-forwarded-for ist nur der letzte Eintrag vom eigenen Proxy. */
const adresse = (h: Headers) => h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? null

export async function POST(req: Request) {
  const herkunft = req.headers.get("origin")
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  if (herkunft && herkunft.replace(/^https?:\/\//, "") !== host) return Response.json({ grund: "herkunft" }, { status: 403 })

  if (Number(req.headers.get("content-length") ?? 0) > GROESSE) return Response.json({ grund: "groesse" }, { status: 413 })
  const text = await req.text()
  if (text.length > GROESSE) return Response.json({ grund: "groesse" }, { status: 413 })
  let roh: unknown = null
  try {
    roh = JSON.parse(text)
  } catch {
    // Kein JSON: unten als Formatfehler beantwortet
  }
  if (!roh || typeof roh !== "object") return Response.json({ grund: "format" }, { status: 400 })
  // Honigtopf: Menschen sehen das Feld nicht
  if ("hp_feld" in roh && roh.hp_feld) {
    console.warn("Anfrage verworfen: verstecktes Feld ausgefüllt.")
    return Response.json({ ok: true })
  }

  const a = saeubern(roh)
  const fehler = pruefen(a)
  if (Object.keys(fehler).length) return Response.json({ grund: "eingabe", fehler }, { status: 422 })

  if (zuViele(adresse(req.headers))) return Response.json({ grund: "zu-viele" }, { status: 429 })

  const { RESEND_API_KEY, ANFRAGE_TO, ANFRAGE_FROM } = process.env
  if (!RESEND_API_KEY || !ANFRAGE_TO || !ANFRAGE_FROM) {
    console.error("Anfrage nicht zugestellt: RESEND_API_KEY, ANFRAGE_TO oder ANFRAGE_FROM fehlt.")
    return Response.json({ grund: "nicht-eingerichtet" }, { status: 503 })
  }

  try {
    const antwort = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ANFRAGE_FROM,
        to: [ANFRAGE_TO],
        reply_to: a.email,
        subject: betreff(a),
        text: alsText(a),
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!antwort.ok) {
      console.error("Anfrage nicht zugestellt: Resend antwortet mit", antwort.status)
      return Response.json({ grund: "versand" }, { status: 502 })
    }
  } catch (e) {
    console.error("Anfrage nicht zugestellt:", e instanceof Error ? e.name : "unbekannt")
    return Response.json({ grund: "versand" }, { status: 502 })
  }
  return Response.json({ ok: true })
}
