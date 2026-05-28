import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Home, Sparkles, Truck, Briefcase, Sun, Hammer, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Våra Tjänster | Skånes Eko Städ",
  description: "Läs mer om våra städtjänster: hemstädning, storstädning, flyttstädning, kontorsstädning och fönsterputsning i Skåne.",
};

const DETAILED_SERVICES = [
  {
    icon: Home,
    title: "Hemstädning",
    subtitle: "En ren och harmonisk vardag",
    desc: "Vi städar ditt hem regelbundet (t.ex. varje vecka eller varannan vecka) så att du får mer tid över till annat. Vi använder miljövänliga och skonsamma produkter.",
    bullets: [
      "Dammtorkning av alla öppna ytor",
      "Dammsugning och moppning av golv",
      "Grundlig rengöring av badrum och kök",
      "Tömning av papperskorgar",
      "Samma städare vid varje besök för trygghet",
    ],
  },
  {
    icon: Sparkles,
    title: "Storstädning",
    subtitle: "Rensning på djupet",
    desc: "När det behövs en extra grundlig genomgång av bostaden. Perfekt inför vår, höst eller festligheter. Vi rengör ytor som inte hinns med vid vardagsstädningen.",
    bullets: [
      "Rengöring bakom spisar och vitvaror",
      "Rengöring av ugn in- och utvändigt",
      "Avtorkning av dörrfoder och lister",
      "Grundlig kalkborttagning i badrum",
      "Rengöring av ventiler och fast belysning",
    ],
  },
  {
    icon: Truck,
    title: "Flyttstädning",
    subtitle: "Lämna över nycklarna med stolthet",
    desc: "En komplett flyttstädning enligt Mäklarsamfundets strikta riktlinjer. Vi garanterar att den nya ägaren blir nöjd, annars åtgärdar vi det direkt.",
    bullets: [
      "100% besiktningsgaranti",
      "Fönsterputsning ingår alltid",
      "Rengöring av ugn, kyl, frys och fläkt",
      "Avtorkning av alla garderober och skåp",
      "Kalkborttagning på kakel och kranar",
    ],
  },
  {
    icon: Briefcase,
    title: "Kontorsstädning",
    subtitle: "Trivsel & produktivitet",
    desc: "En ren arbetsplats ökar inte bara välbefinnandet utan skapar också ett gott intryck hos besökare. Vi anpassar tiderna så att städningen inte stör er verksamhet.",
    bullets: [
      "Rengöring av skrivbord och kontorsytor",
      "Desinficering av tangentbord och telefoner",
      "Städning av personalrum och pentry",
      "Tömning av papperskorgar och återvinning",
      "Moppning av golv och korridorer",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-cream-base" style={{ viewTransitionName: "page-main" } as React.CSSProperties}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Tjänsteutbud
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-light text-charcoal-dark leading-tight">
              Professionell städhjälp <br />
              <span className="font-semibold text-craft-accent">anpassad för dig</span>
            </h1>
          </div>

          {/* Detailed list */}
          <div className="space-y-16 mb-24">
            {DETAILED_SERVICES.map((serv, idx) => {
              const Icon = serv.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-sand-border p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <div className="p-3.5 bg-cream-base border border-sand-border/50 text-craft-accent inline-block">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-craft-accent font-semibold">
                        {serv.subtitle}
                      </span>
                      <h2 className="text-2xl font-display font-medium text-charcoal-dark mt-1">
                        {serv.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed">
                      {serv.desc}
                    </p>
                  </div>

                  <div className="lg:col-span-7 bg-cream-base/40 border border-sand-border/50 p-6 md:p-8 space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark">
                      Vad som alltid ingår:
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {serv.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-charcoal-light/80 font-light leading-relaxed">
                          <Check className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Offert Banner */}
          <div className="bg-charcoal-dark text-white p-12 text-center border border-dark-border relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(5,150,105,0.06),transparent_55%)] pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto space-y-6">
              <h3 className="text-xl md:text-2xl font-display font-light">
                Hittade du inte det du sökte?
              </h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Vi anpassar städningen efter dina speciella behov. Skriv dina önskemål i vår offertförfrågan så återkopplar vi med pris.
              </p>
              <div>
                <Link
                  href="/offert"
                  className="inline-flex items-center gap-2 bg-craft-accent hover:bg-white hover:text-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-6 py-4.5 transition-colors duration-300"
                >
                  <span>Gör Offertförfrågan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
