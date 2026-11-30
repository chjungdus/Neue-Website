import type { Metadata } from "next"
import Link from "next/link"
import { MessageCircle, ArrowRight } from "lucide-react"
import { whatsappLink } from "@/lib/site"

// Prämie und Rabatt an einer Stelle, damit Änderungen nur hier nötig sind.
const PRAEMIE = "50 €"
const RABATT = "10 %"

export const metadata: Metadata = {
  title: "Nexuzo weiterempfehlen | 50 € Dankeschön",
  description: `Empfehlen Sie Nexuzo weiter: ${PRAEMIE} Dankeschön für Sie, ${RABATT} Rabatt für Ihren Bekannten. Ohne Anmeldung, einfach Namen nennen.`,
  alternates: { canonical: "https://nexuzo.de/empfehlen" },
}

const schritte = [
  { t: "Weitersagen", d: "Sie kennen jemanden, der eine Website braucht? Ein Restaurant in Ihrer Straße, ein Café, ein Handwerker? Geben Sie ihm diesen Link oder unsere Nummer." },
  { t: "Ihr Bekannter meldet sich", d: `Er schreibt uns per WhatsApp oder über das Formular und nennt Ihren Namen. Dafür bekommt er ${RABATT} Rabatt auf sein Paket.` },
  { t: "Sie bekommen Ihr Dankeschön", d: `Sobald die neue Website online und bezahlt ist, überweisen wir Ihnen ${PRAEMIE}. Ohne Höchstgrenze: Jede Empfehlung zählt.` },
]

export default function Page() {
  return (
    <>
      <section className="pt-28 pb-14 bg-white border-b border-[#0a0a0f]/5">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#0a0a0f]/40 text-xs font-semibold uppercase tracking-widest mb-6">Empfehlen lohnt sich</p>
          <h1 className="text-4xl md:text-6xl font-black text-[#0a0a0f] leading-[1.05] mb-6">
            {PRAEMIE} für Sie, {RABATT} für Ihre Bekannten
          </h1>
          <p className="text-[#0a0a0f]/55 text-lg md:text-xl leading-relaxed">
            Sie sind mit Ihrer Website von Nexuzo zufrieden? Dann sagen Sie es gern weiter. Für jeden neuen Kunden, der
            über Sie kommt, bedanken wir uns mit {PRAEMIE}. Ohne Anmeldung und ohne Kleingedrucktes.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <ol className="grid gap-8">
            {schritte.map((s, i) => (
              <li key={s.t} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a0a0f] text-white font-bold">{i + 1}</span>
                <div>
                  <h2 className="text-xl font-bold text-[#0a0a0f] mb-1">{s.t}</h2>
                  <p className="text-[#0a0a0f]/60 leading-relaxed">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-lg bg-[#0a0a0f] p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-black mb-3">Jemanden im Kopf?</h2>
            <p className="text-white/70 mb-6">
              Geben Sie Ihrem Bekannten einfach diesen Link oder unsere Nummer +49 176 8025 7270 weiter. Er meldet sich
              selbst und nennt Ihren Namen. Fragen zur Empfehlung beantworten wir gern per WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink("Hallo Nexuzo, ich habe eine Frage zum Empfehlungsprogramm: ")}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 font-semibold text-[#0a0a0f]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> Frage per WhatsApp
              </a>
              <Link href="/anfrage" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-4 font-semibold">
                Ich wurde empfohlen <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>

          <h2 className="mt-14 text-2xl font-black text-[#0a0a0f] mb-4">Gut zu wissen</h2>
          <ul className="space-y-3 text-[#0a0a0f]/65 leading-relaxed list-disc pl-5">
            <li>Das Dankeschön gibt es, sobald der neue Kunde seine Website bezahlt hat.</li>
            <li>Sie müssen kein Kunde von Nexuzo sein, um jemanden zu empfehlen.</li>
            <li>Der Rabatt gilt für alle Pakete und lässt sich nicht mit anderen Aktionen kombinieren.</li>
            <li>Wir sprechen Ihre Bekannten nicht von uns aus an. Sie melden sich selbst, wenn sie Interesse haben.</li>
          </ul>
        </div>
      </section>
    </>
  )
}
