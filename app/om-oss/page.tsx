import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Leaf, Heart, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Om Oss | Skånes Eko Städ",
  description: "Läs mer om Skånes Eko Städ. Vi är det lilla städföretaget med det stora miljöfokuset, verksamt över hela Skåne.",
};

const VALUES = [
  {
    icon: Leaf,
    title: "100% Miljötänk",
    desc: "Vi använder endast Svanenmärkta, giftfria rengöringsmedel och optimerar våra transportvägar för att minimera utsläppen.",
  },
  {
    icon: ShieldCheck,
    title: "Trygghet & Garanti",
    desc: "Vi är fullt ansvarsförsäkrade och lämnar alltid en nöjd kund-garanti på samtliga utförda städuppdrag.",
  },
  {
    icon: Heart,
    title: "Schysta Arbetsvillkor",
    desc: "Vår personal har bra arbetsvillkor, är fullt försäkrade och genomgår löpande utbildningar i miljöeffektiv städteknik.",
  },
];

export default function AboutPage() {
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
                Vilka vi är
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-light text-charcoal-dark leading-tight">
              Städfirman med <span className="font-semibold text-craft-accent">grönt hjärta</span>
            </h1>
          </div>

          {/* Grid Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
            <div className="lg:col-span-7 space-y-6 text-sm text-charcoal-light/80 font-light leading-relaxed">
              <p className="text-base text-charcoal-dark font-medium">
                Skånes Eko Städ startades med en tydlig vision: att leverera städtjänster av absolut högsta kvalitet utan att kompromissa med vår planet.
              </p>
              <p>
                Vi brinner för att skapa den där speciella, härliga känslan av ett skinande rent hem. Genom att kombinera erfaren personal, noggranna checklistor och moderna miljösmarta metoder ser vi till att städningen blir perfekt utförd varje gång.
              </p>
              <p>
                Oavsett om du vill ha hjälp med hemstädning varje vecka, en rejäl storstädning inför en högtid, eller en flyttstädning med besiktningsgaranti, kan du lita på oss. Vi anpassar alltid våra upplägg efter dina specifika önskemål och förutsättningar.
              </p>
            </div>

            <div className="lg:col-span-5 relative h-[380px] border border-sand-border bg-charcoal-light">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop"
                alt="Ekologiska rengöringsprodukter"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Core Values */}
          <div className="border-t border-sand-border pt-20 mb-24">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-display font-light text-charcoal-dark">
                Våra tre <span className="font-semibold text-craft-accent">grundpelare</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {VALUES.map((val, i) => {
                const Icon = val.icon;
                return (
                  <div key={i} className="bg-white border border-sand-border/80 p-8 flex flex-col items-start">
                    <div className="p-3 bg-cream-base border border-sand-border/50 text-craft-accent mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-semibold text-charcoal-dark uppercase tracking-wide mb-3">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Banner */}
          <div className="bg-charcoal-dark text-white p-12 text-center border border-dark-border relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(5,150,105,0.06),transparent_55%)] pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto space-y-6">
              <h3 className="text-xl md:text-2xl font-display font-light">
                Upplev skillnaden med en <span className="text-craft-accent font-semibold">miljövänlig</span> städning
              </h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Kontakta oss idag för ett förutsättningslöst samtal eller gör en snabb offertförfrågan direkt på hemsidan.
              </p>
              <div>
                <Link
                  href="/offert"
                  className="inline-flex items-center gap-2 bg-craft-accent hover:bg-white hover:text-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-6 py-4.5 transition-colors duration-300"
                >
                  <span>Få En Fri Offert</span>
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
