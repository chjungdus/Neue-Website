import type { Metadata } from "next"

// Gemeinsame Open-Graph-Basis. Next.js ersetzt das openGraph-Objekt einer
// Seite komplett statt es zu mischen, deshalb jede Seite mit eigenem Titel
// über ogFor() bauen, damit Bild, Sprache und Name nicht verloren gehen.
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Nexuzo – Webdesign aus Düsseldorf. Festpreis ab 199 €, Zahlung nach Freigabe.",
}

export const baseOpenGraph = {
  type: "website" as const,
  locale: "de_DE",
  siteName: "Nexuzo",
  images: [OG_IMAGE],
}

export function ogFor(opts: { title: string; description: string; url: string; article?: boolean }): Metadata["openGraph"] {
  return {
    ...baseOpenGraph,
    type: opts.article ? "article" : "website",
    title: opts.title,
    description: opts.description,
    url: opts.url,
  }
}
