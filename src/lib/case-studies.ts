// Ausführliche Projektbeschreibungen für /portfolio/[slug].
// Nur Fakten, die auf den Live-Seiten der Kunden nachprüfbar sind
// (Stand 30.11.2026). Keine Zahlen zu Besuchern oder Umsatz ohne Freigabe.

export type CaseStudy = {
  /** Dateistamm des Screenshots in /public/referenzen */
  image?: string
  ausgangslage: string
  ziel: string
  umsetzung: { title: string; body: string }[]
  /** Funktionen, die auf der Live-Seite zu sehen sind */
  funktionen: string[]
  /** Passende Branchenseite auf nexuzo.de */
  related: { href: string; label: string }
}

export const caseStudies: Record<string, CaseStudy> = {
  "milonga-arg": {
    image: "milonga",
    ausgangslage:
      "Milonga ist ein argentinischer Foodtruck in Düsseldorf. Ein Foodtruck steht nicht jeden Tag am selben Ort, deshalb fragen Gäste vor allem: Wo steht ihr, wann habt ihr offen und was gibt es?",
    ziel:
      "Eine Website, die genau diese drei Fragen auf dem Handy in wenigen Sekunden beantwortet und bei Suchen wie „Food Truck Düsseldorf“ oder „Empanadas Düsseldorf“ gefunden wird.",
    umsetzung: [
      {
        title: "Speisekarte direkt auf der Seite",
        body: "Sandwiches und Burger, Empanadas und Beilagen stehen als lesbare Karte auf der Startseite, nicht als PDF. Für Google ist die Karte zusätzlich als strukturierte Daten (Menu) hinterlegt.",
      },
      {
        title: "Standorte mit einem Tipp in Google Maps",
        body: "Die Standorte an der Theodor-Heuss-Brücke, an der Tonhalle und am Apollo haben je einen eigenen Kartenlink. Eine eigene Standorte-Seite fasst Orte und Öffnungszeiten zusammen.",
      },
      {
        title: "Vorbestellen per WhatsApp",
        body: "Ein Tipp öffnet WhatsApp mit einer vorbereiteten Nachricht. Gäste müssen kein Formular ausfüllen und keine App installieren.",
      },
      {
        title: "Eigene Seiten für die Klassiker",
        body: "Lomito und Empanadas haben eigene Unterseiten. So kann Google die Seite auch für Suchen nach einzelnen Gerichten zeigen.",
      },
    ],
    funktionen: [
      "Speisekarte als echte Seite mit strukturierten Daten",
      "Drei Standorte mit Google-Maps-Links",
      "Vorbestellung per WhatsApp",
      "Unterseiten für Lomito, Empanadas und Standorte",
      "Häufige Fragen, Galerie und Instagram",
    ],
    related: { href: "/foodtruck-website", label: "Foodtruck-Website erstellen lassen" },
  },
  "limpiezas-el-valle": {
    image: "limpiezas",
    ausgangslage:
      "Limpiezas El Valle ist eine Reinigungsfirma in Espinosa de los Monteros in der Region Las Merindades (Burgos, Spanien). Das Einsatzgebiet umfasst mehrere Orte der Umgebung.",
    ziel:
      "Bei Suchen nach Reinigung in den umliegenden Orten gefunden werden und Anfragen auf Spanisch, Englisch und Deutsch möglich machen.",
    umsetzung: [
      {
        title: "Drei Sprachen",
        body: "Die Website gibt es auf Spanisch, Englisch und Deutsch, mit sauberer Sprachzuordnung für Google (hreflang).",
      },
      {
        title: "Eigene Seiten pro Ort",
        body: "Las Merindades, Villarcayo, Medina de Pomar, Valle de Mena und Trespaderne haben eigene Seiten. So passt das Suchergebnis zu dem Ort, in dem jemand sucht.",
      },
      {
        title: "Leistungen einzeln erklärt",
        body: "Haushaltsreinigung, Baureinigung, Polster und Fenster sind getrennt beschrieben, dazu Vorher-nachher-Bilder.",
      },
      {
        title: "Schnell zum Angebot",
        body: "Anruf und WhatsApp sind auf jeder Seite erreichbar, dazu eine Kontaktseite. Die Seite verspricht ein Angebot innerhalb von 24 Stunden.",
      },
    ],
    funktionen: [
      "Spanisch, Englisch und Deutsch",
      "Ortsseiten für fünf Orte in Las Merindades",
      "Leistungsseiten mit Vorher-nachher-Bildern",
      "Strukturierte Daten als Reinigungsdienst mit Einsatzgebiet",
      "Anfrage per Telefon, WhatsApp oder Kontaktseite",
    ],
    related: { href: "/webdesign/reinigungsfirma", label: "Website für Reinigungsfirmen" },
  },
  cafethiopia: {
    image: "cafethiopia",
    ausgangslage:
      "Caféthiopia ist ein äthiopisch inspiriertes Café in Düsseldorf-Bilk mit Specialty Coffee und hausgemachtem Kuchen.",
    ziel:
      "Eine Website, die die Herkunft des Kaffees erzählt und trotzdem die praktischen Fragen sofort beantwortet: Was gibt es, wann ist offen, wo ist das Café?",
    umsetzung: [
      {
        title: "Herkunft als roter Faden",
        body: "Ein eigener Abschnitt erzählt, warum Äthiopien als Heimat des Kaffees gilt.",
      },
      {
        title: "Speisekarte und Öffnungszeiten",
        body: "Karte, reguläre Öffnungszeiten und Ausstattung stehen übersichtlich auf einer Seite und sind auf dem Handy gut lesbar.",
      },
      {
        title: "Für Google als Café ausgezeichnet",
        body: "Adresse, Kartenposition und Öffnungszeiten sind als strukturierte Daten (CafeOrCoffeeShop) hinterlegt.",
      },
    ],
    funktionen: [
      "Onepager mit Speisekarte und Öffnungszeiten",
      "Abschnitt zur Herkunft des Kaffees",
      "Strukturierte Daten mit Adresse und Öffnungszeiten",
      "Impressum und Datenschutz direkt auf der Seite",
    ],
    related: { href: "/cafe-friseur-website", label: "Website für Café und Friseur" },
  },
  "essah-urfa-lahmacun": {
    image: "essah",
    ausgangslage:
      "Essah Urfa Lahmacun backt Lahmacun von Hand in Düsseldorf-Wersten. Viele Gäste suchen bei Google nach „Lahmacun Düsseldorf“ und entscheiden nach der Speisekarte.",
    ziel:
      "Bei Suchen nach Lahmacun, Pide und Döner im Düsseldorfer Süden gefunden werden und Gäste direkt zum Laden oder zum Anruf bringen.",
    umsetzung: [
      {
        title: "Ganze Speisekarte auf der Seite",
        body: "Lahmacun, Döner, Pide, vegetarische Gerichte, Pizza, Toast und Suppe, Pommes und Getränke sind übersichtlich gegliedert und für Google als Menu ausgezeichnet.",
      },
      {
        title: "Drei Sprachen",
        body: "Die Website gibt es auf Deutsch, Englisch und Türkisch.",
      },
      {
        title: "Ratgeber, die Fragen beantworten",
        body: "Eigene Seiten erklären, was Lahmacun ist und was ihn von Döner und Pide unterscheidet, dazu eine Seite zu Pide in Düsseldorf. Damit erscheint die Seite auch bei Fragen, nicht nur bei der Suche nach dem Namen.",
      },
      {
        title: "Ein Tipp zum Anruf",
        body: "Telefon, Adresse und Öffnungszeiten sind sofort sichtbar, dazu der Instagram-Kanal des Ladens.",
      },
    ],
    funktionen: [
      "Speisekarte mit strukturierten Daten",
      "Deutsch, Englisch und Türkisch",
      "Ratgeber zu Lahmacun und Pide",
      "Häufige Fragen mit FAQ-Auszeichnung",
      "Anruf, Adresse und Öffnungszeiten auf einen Blick",
    ],
    related: { href: "/imbiss-doener-website", label: "Website für Imbiss, Döner und Kiosk" },
  },
  "frittenliebe-bilk": {
    image: "frittenliebe",
    ausgangslage:
      "Frittenliebe ist ein Imbiss am Kirchplatz in Düsseldorf-Bilk mit Pommes, Currywurst, Burgern und Schnitzel. Die Karte hing am Aushang im Laden, online war sie für Gäste kaum zu finden.",
    ziel:
      "Eine Seite, auf der Hungrige die komplette Karte mit Preisen, die Öffnungszeiten und die Telefonnummer zum Vorbestellen sofort sehen, und die bei Suchen nach Currywurst oder Frikandel in Düsseldorf auftaucht.",
    umsetzung: [
      {
        title: "Die komplette Karte vom Aushang",
        body: "Burger, Schnitzel, Würste, Pommes, vegane Gerichte, Soßen und Getränke stehen mit allen Preisen als lesbare Karte auf der Seite, sortiert nach Kategorien.",
      },
      {
        title: "Anrufen und vorbestellen",
        body: "Die Telefonnummer ist auf jeder Seite mit einem Tipp erreichbar. Gäste bestellen vor und holen am Pavillon ab.",
      },
      {
        title: "Echte Bewertungen sichtbar",
        body: "Die Google-Bewertungen des Ladens werden auf der Seite gezeigt, dazu eine eigene Bewertungsseite.",
      },
      {
        title: "Eigene Seiten für Currywurst und Frikandel",
        body: "Unterseiten zu Currywurst und Frikandel in Düsseldorf helfen, bei genau diesen Suchen gefunden zu werden. Dazu kommen Seiten zu Anfahrt, Bestellwegen und dem Team.",
      },
    ],
    funktionen: [
      "Komplette Speisekarte mit Preisen",
      "Anruf zum Vorbestellen mit einem Tipp",
      "Google-Bewertungen auf der Seite",
      "Unterseiten zu Currywurst, Frikandel, Anfahrt und Über uns",
      "Eigene Grafiken statt Stockfotos",
    ],
    related: { href: "/imbiss-doener-website", label: "Website für Imbiss, Döner und Kiosk" },
  },
}
