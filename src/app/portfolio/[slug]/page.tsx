import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react"
import { mockProjects } from "@/lib/mock-data"
import { caseStudies } from "@/lib/case-studies"
import { ogFor } from "@/lib/og"

type Props = { params: Promise<{ slug: string }> }

const SITE = "https://nexuzo.de"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = mockProjects.find((p) => p.slug === slug)
  if (!project) return { title: "Projekt nicht gefunden" }
  const title = `${project.title}: Website-Projekt`
  const description = `${project.description} So haben wir die Website umgesetzt: Ziele, Aufbau und Ergebnis.`
  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: ogFor({ title: `${title} | Nexuzo`, description, url: `/portfolio/${project.slug}` }),
  }
}

export async function generateStaticParams() {
  return mockProjects.map((p) => ({ slug: p.slug }))
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = mockProjects.find((p) => p.slug === slug)
  if (!project) notFound()
  const cs = caseStudies[project.slug]
  const others = mockProjects.filter((p) => p.slug !== project.slug)
  const pageUrl = `${SITE}/portfolio/${project.slug}`

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${pageUrl}#projekt`,
      name: `${project.title}: Website-Projekt`,
      description: project.long_description,
      url: pageUrl,
      creator: { "@id": `${SITE}/#organization` },
      about: { "@type": "Organization", name: project.client, url: project.url },
      ...(cs?.image ? { image: `${SITE}/referenzen/${cs.image}.webp` } : {}),
      inLanguage: "de-DE",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE}/portfolio` },
        { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
      ],
    },
  ]

  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-[#0a0a0f]/55 hover:text-[#0a0a0f] transition-colors mb-10 text-sm"
        >
          <ArrowLeft size={16} />
          Zurück zum Portfolio
        </Link>

        <div className="mb-10">
          <p className="text-[#0066FF] text-sm font-semibold mb-2">{project.client}</p>
          <h1 className="text-4xl md:text-5xl font-black text-[#0a0a0f] mb-4">{project.title}</h1>
          <p className="text-[#0a0a0f]/55 text-lg leading-relaxed">{project.description}</p>
        </div>

        {cs?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/referenzen/${cs.image}.webp`}
            alt={`Startseite der Website von ${project.client}`}
            width={1280}
            height={800}
            className="w-full h-auto rounded-2xl border border-[#0a0a0f]/10 mb-10 bg-white"
          />
        ) : (
          <div className="w-full h-80 rounded-2xl bg-gradient-to-br from-[#0066FF]/10 to-[#0066FF]/10 border border-[#0a0a0f]/10 flex items-center justify-center mb-10">
            <span className="text-8xl font-black text-[#0066FF]/20 select-none">
              {project.client.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-[#0a0a0f]/10 rounded-xl p-5">
            <p className="text-[#0a0a0f]/40 text-xs font-medium uppercase tracking-wider mb-1">Kunde</p>
            <p className="text-[#0a0a0f] font-semibold">{project.client}</p>
          </div>
          <div className="bg-white border border-[#0a0a0f]/10 rounded-xl p-5">
            <p className="text-[#0a0a0f]/40 text-xs font-medium uppercase tracking-wider mb-1">Jahr</p>
            <p className="text-[#0a0a0f] font-semibold">{new Date(project.created_at).getFullYear()}</p>
          </div>
          <div className="bg-white border border-[#0a0a0f]/10 rounded-xl p-5">
            <p className="text-[#0a0a0f]/40 text-xs font-medium uppercase tracking-wider mb-2">Schwerpunkte</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full bg-[#0a0a0f]/[0.04] text-[#0066FF] border border-[#0066FF]/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {cs ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 mb-10">
              <section className="bg-white border border-[#0a0a0f]/10 rounded-2xl p-7">
                <h2 className="text-[#0a0a0f] font-bold text-xl mb-3">Ausgangslage</h2>
                <p className="text-[#0a0a0f]/65 leading-relaxed">{cs.ausgangslage}</p>
              </section>
              <section className="bg-white border border-[#0a0a0f]/10 rounded-2xl p-7">
                <h2 className="text-[#0a0a0f] font-bold text-xl mb-3">Ziel</h2>
                <p className="text-[#0a0a0f]/65 leading-relaxed">{cs.ziel}</p>
              </section>
            </div>

            <section className="mb-10">
              <h2 className="text-[#0a0a0f] font-extrabold text-2xl mb-5">So haben wir es umgesetzt</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {cs.umsetzung.map((u) => (
                  <div key={u.title} className="bg-[#F6F5F1] rounded-2xl p-6">
                    <h3 className="text-[#0a0a0f] font-bold text-lg mb-2">{u.title}</h3>
                    <p className="text-[#0a0a0f]/65 leading-relaxed text-[15px]">{u.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-[#0a0a0f] text-white rounded-2xl p-7 mb-10">
              <h2 className="font-bold text-xl mb-4">Was die Website kann</h2>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {cs.funktionen.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px]">
                    <Check size={16} strokeWidth={3} className="mt-1 flex-none text-[#0066FF]" />
                    <span className="text-white/85">{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <div className="bg-white border border-[#0a0a0f]/10 rounded-2xl p-8 mb-10">
            <h2 className="text-[#0a0a0f] font-bold text-xl mb-4">Über das Projekt</h2>
            <p className="text-[#0a0a0f]/55 leading-relaxed">{project.long_description}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 mb-14">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0066FF] hover:bg-[#0066FF]/85 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Website ansehen <ExternalLink size={16} />
            </a>
          )}
          {cs?.related && (
            <Link
              href={cs.related.href}
              className="group inline-flex items-center gap-2 font-bold text-[#0a0a0f]"
            >
              <span className="border-b-2 border-[#0066FF] pb-0.5">{cs.related.label}</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        <nav aria-label="Weitere Projekte" className="border-t border-[#0a0a0f]/10 pt-8">
          <p className="text-[#0a0a0f]/45 text-xs font-medium uppercase tracking-wider mb-3">Weitere Projekte</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="text-[#0066FF] font-semibold hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
