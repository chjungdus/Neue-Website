import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FadeIn from "@/components/ui/fade-in"
import SectionHead from "@/components/home/section-head"

// Startseite -> Branchen- und Ratgeberseiten. Beschreibende Linktexte, damit
// Google die Unterseiten von der stärksten Seite aus findet und einordnet.
const links = [
  {
    href: "/webdesign-duesseldorf",
    title: "Webdesign in Düsseldorf",
    body: "Ihre Website zum Festpreis, persönlich betreut aus Düsseldorf.",
  },
  {
    href: "/website-gastronomie-duesseldorf",
    title: "Websites für Gastronomie",
    body: "Speisekarte, Öffnungszeiten und Anfahrt, gemacht fürs Handy.",
  },
  {
    href: "/restaurant-website-erstellen-lassen",
    title: "Restaurant-Website erstellen lassen",
    body: "Vom ersten Entwurf bis online in 1–2 Wochen.",
  },
  {
    href: "/imbiss-doener-website",
    title: "Website für Imbiss, Döner und Kiosk",
    body: "Schnell gefunden, wenn jemand in der Nähe Hunger hat.",
  },
  {
    href: "/foodtruck-website",
    title: "Foodtruck-Website",
    body: "Standorte, Termine und Karte an einem Ort.",
  },
  {
    href: "/cafe-friseur-website",
    title: "Website für Café und Friseur",
    body: "Öffnungszeiten, Termine und Kontakt mit einem Tipp.",
  },
  {
    href: "/webdesign/reinigungsfirma",
    title: "Website für Reinigungsfirmen",
    body: "Leistungen klar erklärt, Anfrage ohne Umwege.",
  },
  {
    href: "/webdesign/friseur-kosmetik",
    title: "Website für Friseure und Kosmetik",
    body: "Leistungen, Preise und Terminbuchung übersichtlich.",
  },
  {
    href: "/ratgeber/was-kostet-eine-restaurant-website",
    title: "Ratgeber: Was kostet eine Restaurant-Website?",
    body: "Preise, Laufzeiten und worauf Sie achten sollten.",
  },
  {
    href: "/website-check",
    title: "Kostenloser Website-Check",
    body: "In Sekunden sehen, ob Ihre Seite fürs Handy taugt und bei Google ankommt.",
  },
  {
    href: "/ratgeber/speisekarte-online-stellen",
    title: "Ratgeber: Speisekarte online stellen",
    body: "HTML statt PDF, Google-Profil und QR-Code am Tisch.",
  },
  {
    href: "/ratgeber/google-unternehmensprofil-restaurant",
    title: "Ratgeber: Google-Profil für Restaurants",
    body: "Einrichten, bestätigen und Bewertungen bekommen.",
  },
]

export default function BranchenLinks() {
  return (
    <section className="bg-white py-20 md:py-24" aria-labelledby="branchen-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          id="branchen-heading"
          title="Websites für Ihre Branche."
          lead="Jede Branche braucht andere Dinge auf der Website. Hier sehen Sie, worauf es bei Ihnen ankommt."
        />
        <FadeIn className="mt-10">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full flex-col rounded-2xl border border-[#0a0a0f]/10 bg-[#F6F5F1] p-5 transition-colors hover:border-[#0066FF]/40"
                >
                  <span className="flex items-center justify-between gap-3 text-[17px] font-extrabold tracking-[-0.01em] text-[#0a0a0f]">
                    {l.title}
                    <ArrowRight size={16} className="flex-none text-[#0066FF] transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-2 text-[15px] leading-relaxed text-[#0a0a0f]/65">{l.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
