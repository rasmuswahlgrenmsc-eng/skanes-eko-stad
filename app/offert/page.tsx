import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Få Fri Offert | Skånes Eko Städ",
  description: "Fyll i vårt enkla formulär på 4 steg för att få en kostnadsfri, skräddarsydd offert på hemstädning eller flyttstädning i Skåne.",
};

export default function OffertPage() {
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
                Kostnadsfri förfrågan
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-light text-charcoal-dark leading-tight">
              Få en skräddarsydd <span className="font-semibold text-craft-accent">offert</span>
            </h1>
            <p className="text-sm text-charcoal-light/70 font-light mt-3 max-w-xl leading-relaxed">
              Det tar bara en minut att fylla i våra fyra steg. Vi återkommer till dig med ett förslag inom 24 timmar under vardagar.
            </p>
          </div>

          <QuoteForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
