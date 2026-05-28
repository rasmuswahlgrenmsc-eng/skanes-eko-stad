"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, Leaf, Smile, CheckCircle } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    icon: MessageSquare,
    title: "1. Hör av dig",
    description: "Fyll i vårt enkla formulär eller ring oss för att berätta vad du behöver hjälp med.",
  },
  {
    icon: FileText,
    title: "2. Få kostnadsfri offert",
    description: "Vi återkommer med ett tydligt prisförslag anpassat efter din bostad och dina önskemål.",
  },
  {
    icon: Leaf,
    title: "3. Miljövänlig städning",
    description: "Våra utbildade medarbetare städar med giftfria, skonsamma rengöringsmedel på avtalad tid.",
  },
  {
    icon: Smile,
    title: "4. Rent & klart",
    description: "Kom hem till ett doftande, skinande rent hem. Du betalar först efter utförd städning.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
} as any;

export default function Process() {
  return (
    <section className="py-24 bg-cream-base border-t border-sand-border" id="process">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Hur Det Fungerar
            </span>
            <span className="w-8 h-[1px] bg-craft-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            Fyra enkla steg till <br />
            <span className="font-semibold text-craft-accent">ett enklare vardagsliv</span>
          </h2>
        </div>

        {/* Timeline Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative"
        >
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[1px] bg-sand-border/80 z-0" />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Icon wrapper */}
                <div className="relative w-16 h-16 bg-white border border-sand-border flex items-center justify-center mb-6 group-hover:border-craft-accent transition-colors duration-300">
                  <Icon className="w-6 h-6 text-craft-accent group-hover:scale-110 transition-transform duration-300" />
                  
                  {/* Small step number badge */}
                  <span className="absolute -top-2 -right-2 bg-charcoal-dark text-white text-[10px] font-bold w-6 h-6 flex items-center justify-center border border-sand-border">
                    {index + 1}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-charcoal-dark mb-3">
                  {step.title.split(". ")[1]}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Guarantee Banner */}
        <div className="mt-20 bg-white border border-sand-border/85 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto shadow-sm">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3 text-craft-accent">
              <CheckCircle className="w-5 h-5" />
              <h3 className="text-base font-semibold uppercase tracking-wider">
                100% Nöjd Kund-Garanti
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-charcoal-light/80 font-light leading-relaxed">
              Din trygghet är viktig för oss. Skulle du mot förmodan upptäcka något i städningen som du inte är helt nöjd med, kontakta oss inom 48 timmar så kommer vi kostnadsfritt tillbaka och åtgärdar det direkt.
            </p>
          </div>
          <Link
            href="/offert"
            className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 transition-colors duration-300 shrink-0 text-center w-full md:w-auto"
          >
            Boka städning nu
          </Link>
        </div>

      </div>
    </section>
  );
}
