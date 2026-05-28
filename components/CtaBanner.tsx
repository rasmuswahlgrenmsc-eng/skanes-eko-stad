"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-charcoal-dark text-white py-24 border-t border-b border-dark-border relative overflow-hidden">
      {/* Background glow in primary color accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(5,150,105,0.08),transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(5,150,105,0.04),transparent_40%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-light mb-6 leading-tight">
          Redo att förenkla din vardag? <br />
          Låt oss ta hand om <span className="font-semibold text-craft-accent">städningen</span>
        </h2>
        <p className="text-sm md:text-base text-white/70 font-light mb-10 max-w-xl mx-auto leading-relaxed">
          Gör som hundratals andra nöjda skåningar. Få ett skinande rent hem med våra miljöcertifierade metoder och RUT-avdraget direkt på fakturan.
        </p>
        <Link
          href="/offert"
          className="inline-flex items-center gap-2 bg-craft-accent hover:bg-white hover:text-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-8 py-4.5 transition-all duration-300 shadow-xl shadow-craft-accent/15"
        >
          <span>Få En Fri Offert</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
