"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const LOCATIONS = [
  "Malmö",
  "Lund",
  "Trelleborg",
  "Vellinge",
  "Svedala",
  "Lomma",
  "Staffanstorp",
  "Burlöv",
  "Kävlinge",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ viewTransitionName: "site-footer" }}
      className="bg-charcoal-dark text-white pt-24 pb-8 border-t border-dark-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section A: Map & Service Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-dark-border mb-16">
          {/* Map */}
          <div className="lg:col-span-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-craft-accent mb-6">
              Hitta till oss
            </h4>
            <div className="border border-dark-border relative w-full h-[280px] overflow-hidden bg-charcoal-light">
              <iframe
                title="Skånes Eko Städ Maps Location"
                src="https://maps.google.com/maps?q=Zenithgatan%2020,%20Malmo,%20Sweden&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="grayscale opacity-75 contrast-125 w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
          {/* Service Area Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-craft-accent mb-2">
                Våra Verksamhetsområden
              </h4>
              <p className="text-xs text-white/50 font-light mb-6">
                Vi utför professionell städning i följande städer och kommuner i hela Skåne.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {LOCATIONS.map((loc) => (
                <span
                  key={loc}
                  className="text-[11px] bg-charcoal-light border border-dark-border/50 py-3 px-2 text-center text-white/80 font-light hover:border-craft-accent hover:text-white transition-all duration-300 select-none"
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section B: Corporate Info (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-dark-border">
          {/* Col 1: Profile */}
          <div className="space-y-4">
            <div className="relative w-44 h-11 brightness-0 invert">
              <Image
                src="/logo.png"
                alt="Skånes Eko Städ Logo White"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Vi erbjuder professionella, miljösmarta och trygga städtjänster för både företag och privatpersoner i hela Skåne.
            </p>
            <div className="text-[10px] text-white/40 space-y-1 font-light">
              <div>Org.nr: 556123-4567</div>
              <div>F-skattsedel & momsregistrerad</div>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">
              Snabblänkar
            </h4>
            <ul className="space-y-3 text-xs font-light text-white/60">
              <li>
                <Link href="/" className="hover:text-craft-accent transition-colors">
                  Hem
                </Link>
              </li>
              <li>
                <Link href="/tjanster" className="hover:text-craft-accent transition-colors">
                  Tjänster
                </Link>
              </li>
              <li>
                <Link href="/projekt" className="hover:text-craft-accent transition-colors">
                  Projekt & Referenser
                </Link>
              </li>
              <li>
                <Link href="/om-oss" className="hover:text-craft-accent transition-colors">
                  Om Oss
                </Link>
              </li>
              <li>
                <Link href="/offert" className="hover:text-craft-accent transition-colors">
                  Få Fri Offert
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">
              Kontakt
            </h4>
            <ul className="space-y-4 text-xs font-light text-white/60">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="tel:+46728303477" className="hover:text-craft-accent transition-colors">
                  072-830 34 77
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="mailto:info@skanesekostad.se" className="hover:text-craft-accent transition-colors">
                  info@skanesekostad.se
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
                <div>
                  <span>Zenithgatan 20</span>
                  <br />
                  <span>212 14 Malmö</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Opening Hours */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">
              Öppettider
            </h4>
            <ul className="space-y-4 text-xs font-light text-white/60">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white/90">Måndag - Fredag</div>
                  <div className="text-[11px] text-white/50">08:00 – 17:00</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white/90">Lördag - Söndag</div>
                  <div className="text-[11px] text-white/50">Stängt</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Section C: Bottom Bar */}
        <div className="border-t border-dark-border pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/40">
            © {currentYear} Skånes Eko Städ. Alla rättigheter förbehållna.
          </p>
          <div className="flex gap-4 text-[10px] text-white/40">
            <Link href="#" className="hover:text-craft-accent transition-colors">
              Sitemap
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-craft-accent transition-colors">
              Integritetspolicy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
