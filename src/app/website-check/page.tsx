import type { Metadata } from "next"
import WebsiteCheck from "@/components/website-check/website-check"

export const metadata: Metadata = {
  title: "Kostenloser Website-Check für Restaurants & Betriebe | Nexuzo",
  description:
    "Kostenloser Website-Check: Adresse eingeben und in Sekunden sehen, ob Ihre Website fürs Handy taugt, sicher ist, schnell lädt und bei Google gut ankommt.",
  alternates: { canonical: "https://nexuzo.de/website-check" },
  openGraph: {
    title: "Kostenloser Website-Check | Nexuzo",
    description: "In Sekunden sehen, was Ihre Website Gäste und Kunden kostet.",
    url: "https://nexuzo.de/website-check",
  },
}

export default function Page() {
  return <WebsiteCheck />
}
