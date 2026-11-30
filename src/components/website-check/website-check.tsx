"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, X, ArrowRight, Loader2, MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/site"

type Finding = { ok: boolean; title: string; text: string }
type Result = { url: string; score: number; findings: Finding[] }

function verdict(score: number) {
  if (score >= 85) return { label: "Gut aufgestellt", color: "#15803d" }
  if (score >= 60) return { label: "Ausbaufähig", color: "#b45309" }
  return { label: "Kostet Sie wahrscheinlich Gäste", color: "#b91c1c" }
}

export default function WebsiteCheck() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<Result | null>(null)

  async function run(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)
    try {
      const res = await fetch("/api/website-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()
      if (data.error) setError(data.error)
      else setResult(data)
    } catch {
      setError("Die Prüfung hat nicht geklappt. Bitte versuchen Sie es noch einmal.")
    } finally {
      setLoading(false)
    }
  }

  const problems = result?.findings.filter((f) => !f.ok).length ?? 0
  const v = result ? verdict(result.score) : null

  return (
    <>
      <section className="pt-28 pb-14 bg-white border-b border-[#0a0a0f]/5">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#0a0a0f]/40 text-xs font-semibold uppercase tracking-widest mb-6">Kostenloser Website-Check</p>
          <h1 className="text-4xl md:text-6xl font-black text-[#0a0a0f] leading-[1.05] mb-6">
            Wie gut ist Ihre Website wirklich?
          </h1>
          <p className="text-[#0a0a0f]/55 text-lg md:text-xl leading-relaxed mb-10">
            Adresse eingeben und in wenigen Sekunden sehen, ob Ihre Seite fürs Handy taugt, sicher ist, schnell
            antwortet und bei Google gut ankommt. Kostenlos, ohne Anmeldung, es wird nichts gespeichert.
          </p>
          <form onSubmit={run} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="wc-url" className="sr-only">Website-Adresse</label>
            <input
              id="wc-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              required
              placeholder="z. B. ihr-restaurant.de"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 rounded-md border border-[#0a0a0f]/15 px-4 py-4 text-lg outline-none focus:border-[#0a0a0f]/50"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0a0a0f] px-6 py-4 text-lg font-semibold text-white disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <ArrowRight className="h-5 w-5" aria-hidden />}
              {loading ? "Wird geprüft" : "Jetzt prüfen"}
            </button>
          </form>
          {error && <p role="alert" className="mt-6 rounded-md bg-red-50 p-4 text-red-800">{error}</p>}
        </div>
      </section>

      {result && v && (
        <section className="py-14 bg-white" aria-live="polite">
          <div className="max-w-3xl mx-auto px-6">
            <div className="flex flex-wrap items-end gap-6 mb-10">
              <div>
                <p className="text-sm text-[#0a0a0f]/50 mb-1">Ergebnis für {result.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>
                <p className="text-6xl font-black" style={{ color: v.color }}>{result.score}<span className="text-2xl text-[#0a0a0f]/40"> / 100</span></p>
              </div>
              <p className="text-xl font-semibold pb-2" style={{ color: v.color }}>{v.label}</p>
            </div>
            <ul className="divide-y divide-[#0a0a0f]/10 border-y border-[#0a0a0f]/10">
              {result.findings.map((f) => (
                <li key={f.title} className="flex gap-4 py-5">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${f.ok ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                    aria-label={f.ok ? "in Ordnung" : "Problem"}
                  >
                    {f.ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                  </span>
                  <div>
                    <p className="font-semibold text-[#0a0a0f]">{f.title}</p>
                    <p className="text-[#0a0a0f]/60">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[#0a0a0f]/45">
              Der Check prüft die Startseite automatisch und ersetzt keine vollständige Analyse. Er zeigt aber
              schnell, wo Gäste und Kunden hängen bleiben.
            </p>

            <div className="mt-12 rounded-lg bg-[#0a0a0f] p-8 text-white">
              <h2 className="text-2xl md:text-3xl font-black mb-3">
                {problems > 0 ? `${problems} ${problems === 1 ? "Punkt" : "Punkte"} lassen sich beheben.` : "Ihre Seite ist solide."}
              </h2>
              <p className="text-white/70 mb-6">
                {problems > 0
                  ? "Wir bauen Ihnen kostenlos eine Probe-Website, die all das richtig macht. Sie zahlen erst, wenn sie Ihnen gefällt, ab 199 €."
                  : "Wenn Sie trotzdem einen frischen Auftritt möchten: Wir bauen Ihnen kostenlos eine Probe-Website. Sie zahlen nur, wenn sie Ihnen gefällt."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappLink(`Hallo Nexuzo, ich habe den Website-Check für ${result.url} gemacht (${result.score}/100) und hätte gern eine kostenlose Probe-Website.`)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 font-semibold text-[#0a0a0f]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden /> Probe-Website per WhatsApp anfragen
                </a>
                <Link href="/anfrage" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-4 font-semibold">
                  Anfrageformular <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-14 bg-[#fafaf9]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-black text-[#0a0a0f] mb-6">Was der Check prüft</h2>
          <ul className="grid sm:grid-cols-2 gap-4 text-[#0a0a0f]/70">
            <li><strong className="text-[#0a0a0f]">Handy:</strong> passt sich die Seite dem Smartphone an?</li>
            <li><strong className="text-[#0a0a0f]">Sicherheit:</strong> läuft die Seite verschlüsselt (HTTPS)?</li>
            <li><strong className="text-[#0a0a0f]">Tempo:</strong> wie schnell antwortet der Server?</li>
            <li><strong className="text-[#0a0a0f]">Google:</strong> Titel, Beschreibung, Überschrift und Firmendaten.</li>
            <li><strong className="text-[#0a0a0f]">Kontakt:</strong> lässt sich die Nummer direkt antippen?</li>
            <li><strong className="text-[#0a0a0f]">Speisekarte:</strong> lesbar oder als PDF versteckt?</li>
          </ul>
          <p className="mt-8 text-[#0a0a0f]/60">
            Noch gar keine Website? Lesen Sie, <Link className="underline" href="/ratgeber/was-kostet-eine-restaurant-website">was eine Restaurant-Website kostet</Link>, oder schauen Sie sich unsere <Link className="underline" href="/portfolio">Projekte</Link> an.
          </p>
        </div>
      </section>
    </>
  )
}
