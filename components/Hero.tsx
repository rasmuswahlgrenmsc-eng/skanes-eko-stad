"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight, ShieldCheck, Heart, Sparkles, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Cover scale & fade animations on scroll
  const bgScale = useTransform(scrollY, [0, 800], [1.0, 1.12]);
  const introOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const introY = useTransform(scrollY, [0, 450], [0, -60]);
  const overlayOpacity = useTransform(scrollY, [0, 800], [0.65, 0.45]);

  const trustBadges = [
    { Icon: Sparkles, title: "100% Miljövänligt", subtext: "Svanenmärkta produkter" },
    { Icon: ShieldCheck, title: "Ansvarsförsäkring", subtext: "Trygghet hos Trygg-Hansa" },
    { Icon: CheckCircle2, title: "Nöjd Kund-Garanti", subtext: "Vi åtgärdar eventuella brister" },
    { Icon: Heart, title: "RUT-Avdrag direkt", subtext: "50% rabatt på arbetskostnaden" },
  ];

  return (
    <div className="relative bg-cream-base">
      {/* Layer 1: Fullscreen Landing Cover (Sticky) */}
      <div className="relative h-screen w-full overflow-hidden sticky top-0 z-0">
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 bg-charcoal-dark">
          <Image
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop"
            alt="Miljövänlig städning hemma"
            fill
            priority
            className="object-cover opacity-85"
          />
        </motion.div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-charcoal-dark/75 z-10" />
        
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
        >
          {/* Logo / Name */}
          <div className="relative w-80 h-24 mb-6 brightness-0 invert">
            <Image
              src="/logo.png"
              alt="Skånes Eko Städ Logo White"
              fill
              priority
              className="object-contain"
            />
          </div>
          <h2 className="text-sm sm:text-base font-semibold uppercase tracking-[0.25em] text-craft-accent mb-4">
            Professionell & Miljövänlig Städning i Skåne
          </h2>
          <p className="text-white/80 text-xs sm:text-sm font-light max-w-lg tracking-wider leading-relaxed">
            Vi brinner för den där härliga känslan av ett skinande rent hem med respekt för miljön.
          </p>

          {/* Scroll hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">
              Utforska
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-craft-accent" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Layer 2: Content Section (slides up over cover) */}
      <section className="relative z-10 bg-cream-base border-t border-sand-border py-24 md:py-32 shadow-[0_-15px_30px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left: Headline & Description */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1px] bg-craft-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                  Eko-städning för hem & kontor
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
                Ett skinande rent hem <br />
                <span className="font-semibold text-craft-accent">med gott samvete</span>
              </h1>

              <p className="text-base md:text-lg text-charcoal-light/80 font-light leading-relaxed mb-8 max-w-xl">
                Vi på Skånes Eko Städ erbjuder städtjänster av högsta kvalitet med 100% fokus på miljö och noggrannhet. Vi skräddarsyr våra lösningar så att de passar just dig och ditt hushåll eller företag.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/offert"
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-sm font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-xl hover:shadow-craft-accent/15"
                >
                  <span>Få Fri Offert</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projekt"
                  className="border border-charcoal-dark/30 hover:border-craft-accent text-charcoal-dark hover:text-craft-accent text-sm font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>Se Våra Projekt</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-8 border-t border-sand-border pt-8">
                {trustBadges.map((badge, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <badge.Icon className="w-5 h-5 text-craft-accent shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold text-charcoal-dark uppercase tracking-wide">
                        {badge.title}
                      </h4>
                      <p className="text-[11px] text-charcoal-light/75 font-light">
                        {badge.subtext}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Feature Image Panel with glassmorphism overlay badge */}
            <div className="lg:col-span-5 relative w-full h-[400px] md:h-[500px]">
              <div className="w-full h-full relative border border-sand-border shadow-2xl overflow-hidden group bg-charcoal-light">
                <Image
                  src="https://images.unsplash.com/photo-1627905646269-7f03bd0f8bc0?q=80&w=1000&auto=format&fit=crop"
                  alt="Modernt rent hem i Skåne"
                  fill
                  className="object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 right-6 glassmorphism-dark text-white p-5">
                  <p className="text-[10px] uppercase tracking-wider text-craft-accent font-semibold mb-1">
                    Premium städtjänst
                  </p>
                  <h3 className="font-display font-medium text-base mb-1">
                    Skånes Grönaste Städning
                  </h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed">
                    Vi använder uteslutande certifierade ekologiska och giftfria städprodukter. Safe for kids & pets.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
