import { NextRequest, NextResponse } from "next/server"
import { lookup } from "node:dns/promises"
import { isIP } from "node:net"

// Kostenloser Website-Check: lädt eine öffentliche Seite und prüft typische Schwächen.
// Es werden keine Daten gespeichert. Schutz gegen Missbrauch: nur http/https, nur Port 80/443,
// keine privaten oder lokalen Adressen, max. 3 Weiterleitungen, Zeit- und Größenlimit.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_BYTES = 1_500_000
const TIMEOUT_MS = 10_000
const hits = new Map<string, { n: number; t: number }>()

function rateLimited(ip: string) {
  const now = Date.now()
  const e = hits.get(ip)
  if (!e || now - e.t > 60_000) {
    hits.set(ip, { n: 1, t: now })
    return false
  }
  e.n++
  return e.n > 8
}

function privateIp(ip: string): boolean {
  if (ip.includes(":")) {
    const v = ip.toLowerCase()
    if (v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80")) return true
    const m = v.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/)
    return m ? privateIp(m[1]) : false
  }
  const [a, b] = ip.split(".").map(Number)
  return (
    a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224
  )
}

async function assertPublic(u: URL) {
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("Nur http- und https-Adressen.")
  if (u.port && u.port !== "80" && u.port !== "443") throw new Error("Ungewöhnlicher Port.")
  if (u.username || u.password) throw new Error("Ungültige Adresse.")
  const host = u.hostname.replace(/^\[|\]$/g, "")
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("Ungültige Adresse.")
  const ips = isIP(host) ? [host] : (await lookup(host, { all: true })).map((r) => r.address)
  if (!ips.length || ips.some(privateIp)) throw new Error("Diese Adresse kann nicht geprüft werden.")
}

async function fetchPublic(start: URL) {
  let url = start
  const chain: string[] = []
  for (let i = 0; i < 4; i++) {
    await assertPublic(url)
    const t0 = Date.now()
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Nexuzo-Website-Check/1.0; +https://nexuzo.de/website-check)" },
    })
    const loc = res.headers.get("location")
    if (res.status >= 300 && res.status < 400 && loc) {
      chain.push(url.toString())
      url = new URL(loc, url)
      continue
    }
    const reader = res.body?.getReader()
    let size = 0
    const parts: Uint8Array[] = []
    if (reader) {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        size += value.byteLength
        if (size > MAX_BYTES) { await reader.cancel(); break }
        parts.push(value)
      }
    }
    const html = new TextDecoder("utf-8", { fatal: false }).decode(Buffer.concat(parts))
    return { finalUrl: url, status: res.status, html, ms: Date.now() - t0, bytes: size, chain }
  }
  throw new Error("Zu viele Weiterleitungen.")
}

type Finding = { ok: boolean; title: string; text: string; weight: number }

function analyse(r: Awaited<ReturnType<typeof fetchPublic>>, inputHttps: boolean) {
  const h = r.html
  const f: Finding[] = []
  const add = (ok: boolean, weight: number, title: string, good: string, bad: string) =>
    f.push({ ok, weight, title, text: ok ? good : bad })

  const https = r.finalUrl.protocol === "https:"
  add(https, 15, "Sichere Verbindung (HTTPS)",
    "Die Seite läuft verschlüsselt.",
    "Die Seite läuft ohne Verschlüsselung. Browser zeigen dann „Nicht sicher“, das schreckt Gäste ab.")
  if (!inputHttps && https) {
    // eingegebene http-Adresse wurde korrekt weitergeleitet
  }
  add(/<meta[^>]+name=["']?viewport/i.test(h), 20, "Fürs Handy gebaut",
    "Die Seite passt sich dem Handy-Bildschirm an.",
    "Es fehlt die Handy-Einstellung (viewport). Auf dem Smartphone wird die Seite wahrscheinlich winzig angezeigt.")
  add(r.ms < 2500, 10, "Ladezeit",
    `Die Seite hat in ${(r.ms / 1000).toFixed(1)} Sekunden geantwortet.`,
    `Die Seite brauchte ${(r.ms / 1000).toFixed(1)} Sekunden für die erste Antwort. Viele Besucher springen nach wenigen Sekunden ab.`)
  const title = (h.match(/<title[^>]*>([^<]*)/i) || [])[1]?.trim() || ""
  add(title.length >= 10 && title.length <= 70, 8, "Seitentitel für Google",
    `Titel vorhanden: „${title.slice(0, 70)}“.`,
    title ? `Der Titel „${title.slice(0, 70)}“ ist zu kurz oder zu lang für Google.` : "Die Seite hat keinen Titel. Google weiß dann nicht, wie es Sie anzeigen soll.")
  add(/<meta[^>]+name=["']?description["']?[^>]+content=["'][^"']{50,}/i.test(h) || /<meta[^>]+content=["'][^"']{50,}["'][^>]+name=["']?description/i.test(h), 7, "Beschreibung für Google",
    "Es gibt eine Beschreibung, die Google im Suchergebnis zeigen kann.",
    "Es fehlt eine Beschreibung (meta description). Google wählt dann selbst einen Textschnipsel aus.")
  add(/href=["']tel:/i.test(h), 10, "Anruf mit einem Tipp",
    "Die Telefonnummer lässt sich auf dem Handy direkt antippen.",
    "Keine antippbare Telefonnummer gefunden. Gäste müssen die Nummer abtippen.")
  const pdf = /href=["'][^"']+\.pdf(["'?#])/i.test(h)
  add(!pdf, 8, "Speisekarte oder Infos ohne PDF",
    "Keine PDF-Dateien als Hauptinhalt gefunden.",
    "Die Seite verlinkt PDF-Dateien, oft die Speisekarte. Auf dem Handy sind PDFs mühsam zu lesen.")
  add(/application\/ld\+json/i.test(h) && /(LocalBusiness|Restaurant|FoodEstablishment|CafeOrCoffeeShop|Organization)/i.test(h), 7, "Firmendaten für Google (strukturierte Daten)",
    "Die Seite liefert Google Firmendaten wie Adresse oder Öffnungszeiten in maschinenlesbarer Form.",
    "Keine strukturierten Firmendaten gefunden. Damit kann Google Adresse, Öffnungszeiten oder Speisekarte besser zuordnen.")
  add(/<h1[\s>]/i.test(h), 5, "Hauptüberschrift",
    "Die Seite hat eine Hauptüberschrift (H1).",
    "Keine Hauptüberschrift (H1) gefunden. Die ist für Google und Besucher ein wichtiger Anker.")
  const years = [...h.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(20\d{2}|19\d{2})/gi)].map((m) => +m[1])
  const year = years.length ? Math.max(...years) : null
  const thisYear = new Date().getFullYear()
  if (year) add(year >= thisYear - 2, 5, "Aktualität",
    `Das Copyright-Jahr ${year} wirkt aktuell.`,
    `Im Fußbereich steht ${year}. Das wirkt für Besucher veraltet.`)
  add(/property=["']og:(title|image)/i.test(h), 5, "Vorschau beim Teilen",
    "Beim Teilen in WhatsApp oder Facebook erscheint eine Vorschau.",
    "Beim Teilen in WhatsApp oder Facebook fehlt eine schöne Vorschau mit Bild und Titel.")

  const max = f.reduce((s, x) => s + x.weight, 0)
  const got = f.reduce((s, x) => s + (x.ok ? x.weight : 0), 0)
  const score = Math.round((got / max) * 100)
  return { score, findings: f.sort((a, b) => Number(a.ok) - Number(b.ok) || b.weight - a.weight) }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unbekannt"
  if (rateLimited(ip)) return NextResponse.json({ error: "Zu viele Prüfungen. Bitte in einer Minute erneut versuchen." }, { status: 429 })
  let raw = ""
  try {
    raw = String((await req.json())?.url || "").trim()
  } catch {
    return NextResponse.json({ error: "Bitte eine Adresse eingeben." }, { status: 400 })
  }
  if (!raw || raw.length > 300) return NextResponse.json({ error: "Bitte eine gültige Adresse eingeben." }, { status: 400 })
  const inputHttps = /^https:\/\//i.test(raw)
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return NextResponse.json({ error: "Das sieht nicht nach einer Website-Adresse aus." }, { status: 400 })
  }
  try {
    let r
    try {
      r = await fetchPublic(url)
    } catch (e) {
      if (url.protocol === "https:" && !inputHttps) {
        url = new URL(url.toString().replace(/^https:/, "http:"))
        r = await fetchPublic(url)
      } else throw e
    }
    if (r.status >= 400) {
      return NextResponse.json({ error: `Die Seite antwortet mit Fehler ${r.status}. Für Besucher ist sie so nicht erreichbar.` }, { status: 200 })
    }
    const result = analyse(r, inputHttps)
    return NextResponse.json({ url: r.finalUrl.toString(), ...result })
  } catch (e) {
    const msg = e instanceof Error && /Adresse|Port|http|Weiterleitungen/.test(e.message)
      ? e.message
      : "Die Seite war nicht erreichbar. Ist die Adresse richtig geschrieben?"
    return NextResponse.json({ error: msg }, { status: 200 })
  }
}
