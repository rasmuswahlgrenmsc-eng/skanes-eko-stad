"use client";

import { motion } from "framer-motion";
import { Home, Sparkles, Truck, Briefcase, Sun, Hammer } from "lucide-react";

const SERVICES = [
  {
    icon: Home,
    title: "Hemstädning",
    description: "Regelbunden städning anpassad efter ditt schema för ett rent och trivsamt hem.",
    tag: "Populärast",
  },
  {
    icon: Sparkles,
    title: "Storstädning",
    description: "En djupgående städning där vi rengör allt från ugn till lister på djupet.",
    tag: "Miljöfokus",
  },
  {
    icon: Truck,
    title: "Flyttstädning",
    description: "Komplett städning enligt strikta checklistor med besiktningsgaranti.",
    tag: "Garanti",
  },
  {
    icon: Briefcase,
    title: "Kontorsstädning",
    description: "Professionell företagsstädning som ökar trivseln och produktiviteten på kontoret.",
    tag: "Företag",
  },
  {
    icon: Sun,
    title: "Fönsterputsning",
    description: "Kristallklara fönster utan ränder som släpper in det naturliga ljuset.",
    tag: "Express",
  },
  {
    icon: Hammer,
    title: "Byggstädning",
    description: "Bortforsling av byggdamm, tejp och rester efter renovering eller nybyggnation.",
    tag: "Special",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
} as any;

export default function Services() {
  return (
    <section className="py-24 bg-white border-t border-sand-border" id="tjanster">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Vårt Tjänsteutbud
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            Professionella städtjänster <br />
            <span className="font-semibold text-craft-accent">för alla behov</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-cream-base border border-sand-border/70 p-8 flex flex-col justify-between group transition-all duration-300 hover:border-craft-accent hover:shadow-xl hover:shadow-craft-accent/5 relative overflow-hidden"
              >
                {/* Ambient glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_top_right,rgba(5,150,105,0.06),transparent_70%)] group-hover:bg-[radial-gradient(circle_at_top_right,rgba(5,150,105,0.15),transparent_70%)] transition-all duration-500" />

                <div>
                  {/* Icon + Tag row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-3 bg-white border border-sand-border/50 text-charcoal-dark group-hover:bg-craft-accent group-hover:text-white group-hover:border-craft-accent transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent bg-white px-2.5 py-1 border border-sand-border/40">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title + Description */}
                  <h3 className="text-lg font-semibold text-charcoal-dark mb-3 group-hover:text-craft-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-charcoal-light/80 font-light leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* CTA link at bottom */}
                <a
                  href="/offert"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors pt-4 border-t border-sand-border/40 w-full"
                >
                  <span>Begär Offert</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
