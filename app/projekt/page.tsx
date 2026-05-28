"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeforeAfter from "@/components/BeforeAfter";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  { id: "alla", name: "Alla Projekt" },
  { id: "hemstad", name: "Hemstädning" },
  { id: "storstad", name: "Storstädning" },
  { id: "flyttstad", name: "Flyttstädning" },
  { id: "kontor", name: "Kontor" },
];

const PROJECTS = [
  {
    title: "Eco Hemstädning i Limhamn",
    location: "Limhamn, Malmö",
    category: "hemstad",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop",
    desc: "Regelbunden hemstädning av en tvåplansvilla med Svanenmärkta produkter.",
  },
  {
    title: "Kontorsstädning i Dockan",
    location: "Västra Hamnen, Malmö",
    category: "kontor",
    image: "https://images.unsplash.com/photo-1627905646269-7f03bd0f8bc0?q=80&w=600&auto=format&fit=crop",
    desc: "Ren och giftfri kontorsmiljö för ett tech-bolag med 45 anställda.",
  },
  {
    title: "Grundlig Storstädning i Lund",
    location: "Centrum, Lund",
    category: "storstad",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop",
    desc: "Djupgående rengöring av sekelskifteslägenhet inför födelsedagsfirande.",
  },
  {
    title: "Flyttstädning i Staffanstorp",
    location: "Staffanstorp",
    category: "flyttstad",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=600&auto=format&fit=crop",
    desc: "Tömning och besiktad städning av en radhuslägenhet med 100% godkänt betyg.",
  },
];

export default function ProjektPage() {
  const [activeTab, setActiveTab] = useState("alla");

  const filteredProjects =
    activeTab === "alla"
      ? PROJECTS
      : PROJECTS.filter((proj) => proj.category === activeTab);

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
                Våra Arbeten
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-light text-charcoal-dark leading-tight">
              Se skillnaden med <span className="font-semibold text-craft-accent">våra ögon</span>
            </h1>
          </div>

          {/* Section: Before/After Slider */}
          <div className="mb-24">
            <div className="mb-8">
              <h2 className="text-xl font-display font-medium text-charcoal-dark mb-2">
                Före / Efter Jämförelse
              </h2>
              <p className="text-xs text-charcoal-light/60 font-light max-w-lg leading-relaxed">
                Dra i reglaget för att se städresultatet efter en av våra storstädningar. Vi tar bort tuff kalk, fett och damm.
              </p>
            </div>
            <BeforeAfter
              beforeImage="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1200&auto=format&fit=crop"
              afterImage="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop"
            />
          </div>

          {/* Filter Tabs */}
          <div className="border-t border-sand-border pt-16 mb-12">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeTab === tab.id
                      ? "bg-charcoal-dark text-white"
                      : "bg-white border border-sand-border/70 text-charcoal-dark hover:border-craft-accent hover:text-craft-accent"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, idx) => (
                <motion.article
                  key={proj.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white border border-sand-border p-6 flex flex-col justify-between group hover:border-craft-accent hover:shadow-xl hover:shadow-craft-accent/5 transition-all duration-300"
                >
                  <div>
                    {/* Image frame */}
                    <div className="relative w-full h-64 overflow-hidden border border-sand-border bg-charcoal-light mb-6">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="object-cover w-full h-full transition-transform duration-[4000ms] group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 glassmorphism text-charcoal-dark text-[10px] font-semibold uppercase tracking-wider px-3 py-1">
                        {CATEGORIES.find((c) => c.id === proj.category)?.name}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-1.5 text-craft-accent text-[11px] font-semibold uppercase tracking-wider mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{proj.location}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-charcoal-dark mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed mb-6">
                      {proj.desc}
                    </p>
                  </div>

                  <Link
                    href="/offert"
                    className="inline-flex items-center justify-between pt-4 border-t border-sand-border/40 text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors w-full"
                  >
                    <span>Få Liknande Offert</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </main>
      <Footer />
    </>
  );
}
