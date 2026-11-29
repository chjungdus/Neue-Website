import type { Metadata } from "next"
import { Suspense } from "react"
import { MessageCircle } from "lucide-react"
import InquiryWizard from "@/components/forms/inquiry-wizard"
import FadeIn from "@/components/ui/fade-in"

export const metadata: Metadata = {
  title: "Kostenlos anfragen",
  description: "Website anfragen bei Nexuzo in Düsseldorf: Projekt kurz beschreiben, kostenlose Probe-Website erhalten. Unverbindlich, Antwort innerhalb von 24 Stunden.",
  alternates: { canonical: "/anfrage" },
}

export default function AnfragePage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-6">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-black text-[#0a0a0f] leading-tight mb-4">
              Projekt anfragen
            </h1>
            <p className="text-[#0a0a0f]/55 text-lg mb-10 leading-relaxed">
              Schreiben Sie uns kurz, worum es geht. Wir antworten innerhalb von 24 Stunden.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Suspense fallback={null}>
              <InquiryWizard />
            </Suspense>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-8 pt-8 border-t border-[#0a0a0f]/5 text-center">
              <p className="text-[#0a0a0f]/40 text-sm mb-3">Lieber per WhatsApp schreiben?</p>
              <a
                href="https://wa.me/4917680257270"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0a0a0f]/[0.04] border border-[#0066FF]/30 text-[#0066FF] font-semibold px-5 py-3 rounded-full hover:bg-[#0a0a0f]/10 transition-colors text-sm"
              >
                <MessageCircle size={16} />
                WhatsApp: +49 176 8025 7270
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
