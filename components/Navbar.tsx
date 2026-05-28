"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Phone } from "lucide-react";

const NAV_LINKS = [
  { name: "Hem", href: "/" },
  { name: "Tjänster", href: "/tjanster" },
  { name: "Projekt", href: "/projekt" },
  { name: "Om Oss", href: "/om-oss" },
  { name: "Kontakt", href: "/offert" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const threshold = isHome ? 250 : 50;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= threshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  // If home page and not scrolled, hide header. If subpage, show it (but make it flat at top).
  const visible = !isHome || isScrolled;

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 transform ${
          visible
            ? "translate-y-0 opacity-100 glassmorphism py-3 shadow-sm border-b border-sand-border"
            : "-translate-y-full opacity-0 pointer-events-none py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative w-40 h-10 block">
            <Image
              src="/logo.png"
              alt="Skånes Eko Städ Logo"
              fill
              priority
              className="object-contain object-left"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-semibold uppercase tracking-wider relative py-2 transition-colors ${
                    isActive
                      ? "text-craft-accent font-bold"
                      : "text-charcoal-dark hover:text-craft-accent"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-craft-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+46728303477"
              className="flex items-center gap-2 text-xs font-semibold text-charcoal-dark hover:text-craft-accent transition-colors"
            >
              <Phone className="w-4 h-4 text-craft-accent" />
              <span>072-830 34 77</span>
            </a>
            <Link
              href="/offert"
              className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 transition-colors duration-300 flex items-center gap-2"
            >
              <span>Få Fri Offert</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
            aria-label="Öppna meny"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black z-50 lg:hidden"
            />
            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white border-l border-sand-border z-50 p-8 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-12">
                  <div className="relative w-32 h-8">
                    <Image
                      src="/logo.png"
                      alt="Skånes Eko Städ Logo"
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
                    aria-label="Stäng meny"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={`text-sm font-semibold uppercase tracking-wider py-1 ${
                          isActive
                            ? "text-craft-accent border-l-2 border-craft-accent pl-3"
                            : "text-charcoal-dark hover:text-craft-accent pl-0 hover:pl-3 transition-all duration-200"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-6 pt-8 border-t border-sand-border">
                <a
                  href="tel:+46728303477"
                  className="flex items-center gap-3 text-sm font-semibold text-charcoal-dark hover:text-craft-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-craft-accent" />
                  <span>072-830 34 77</span>
                </a>
                <Link
                  href="/offert"
                  onClick={() => setIsMobileOpen(false)}
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider py-4 text-center transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <span>Få Fri Offert</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
