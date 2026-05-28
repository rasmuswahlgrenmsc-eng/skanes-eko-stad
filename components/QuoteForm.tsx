"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Send, Sparkles, Shield, User, FileText, CheckCircle2 } from "lucide-react";

const SERVICES_OPTIONS = [
  { id: "hemstadning", label: "Hemstädning" },
  { id: "storstadning", label: "Storstädning" },
  { id: "flyttstadning", label: "Flyttstädning" },
  { id: "kontorsstadning", label: "Kontorsstädning" },
  { id: "fonsterputs", label: "Fönsterputsning" },
  { id: "annat", label: "Annat / Specialstäd" },
];

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    area: "",
    frequency: "engang",
    rut: true,
    description: "",
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectService = (serviceId: string) => {
    setFormData((prev) => ({ ...prev, service: serviceId }));
    nextStep();
  };

  const handleToggleRut = () => {
    setFormData((prev) => ({ ...prev, rut: !prev.rut }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Form Main Area (8 cols) */}
      <div className="lg:col-span-8 bg-white border border-sand-border p-8 shadow-sm">
        
        {/* Progress Tracker */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] uppercase tracking-wider text-charcoal-light/60 font-semibold">
              Steg {step} av 4
            </span>
            <span className="text-[10px] uppercase tracking-wider text-craft-accent font-semibold">
              {Math.round(progressPercent)}% klart
            </span>
          </div>
          <div className="w-full h-[2px] bg-sand-border relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 h-full bg-craft-accent"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <form onSubmit={handleSubmit} key="form">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-display font-medium text-charcoal-dark mb-2">
                    Vilken städtjänst är du intresserad av?
                  </h3>
                  <p className="text-xs text-charcoal-light/60 mb-6 font-light">
                    Välj det alternativ som bäst beskriver ditt städbehov.
                  </p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {SERVICES_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectService(opt.id)}
                        className={`p-6 border text-left flex flex-col justify-between h-32 transition-all duration-300 ${
                          formData.service === opt.id
                            ? "border-craft-accent bg-cream-base text-craft-accent"
                            : "border-sand-border hover:border-craft-accent text-charcoal-dark hover:bg-cream-base/30"
                        }`}
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {opt.label}
                        </span>
                        <span className="text-xs text-right">→</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-display font-medium text-charcoal-dark mb-2">
                    Storlek & Omfattning
                  </h3>
                  <p className="text-xs text-charcoal-light/60 mb-6 font-light">
                    Fyll i boyta samt hur ofta du vill ha städat för en mer precis prisuppskattning.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        Bostadsyta (Kvm)
                      </label>
                      <input
                        type="number"
                        name="area"
                        value={formData.area}
                        onChange={handleChange}
                        placeholder="t.ex. 85"
                        required
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        Städfrekvens
                      </label>
                      <select
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm bg-white"
                      >
                        <option value="engang">Endast en gång</option>
                        <option value="varje-vecka">Varje vecka</option>
                        <option value="varannan-vecka">Varannan vecka</option>
                        <option value="var-fjarde-vecka">Var fjärde vecka</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleToggleRut}
                        className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                          formData.rut
                            ? "border-craft-accent bg-craft-accent text-white"
                            : "border-sand-border text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <span
                        className="text-xs text-charcoal-light/80 select-none cursor-pointer"
                        onClick={handleToggleRut}
                      >
                        Jag vill utnyttja RUT-avdraget (50% rabatt på arbetskostnaden)
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-12 pt-6 border-t border-sand-border">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Bakåt</span>
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.area}
                      className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 flex items-center gap-2 transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <span>Nästa</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-display font-medium text-charcoal-dark mb-2">
                    Beskrivning av uppdraget
                  </h3>
                  <p className="text-xs text-charcoal-light/60 mb-6 font-light">
                    Berätta gärna mer. Har du husdjur? Behövs fönsterputs? Särskilda känsliga material?
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        Ytterligare information
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Skriv dina önskemål eller viktig information här..."
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35 resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-12 pt-6 border-t border-sand-border">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Bakåt</span>
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 flex items-center gap-2 transition-colors duration-300"
                    >
                      <span>Nästa</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-display font-medium text-charcoal-dark mb-2">
                    Kontaktuppgifter
                  </h3>
                  <p className="text-xs text-charcoal-light/60 mb-6 font-light">
                    Sista steget! Fyll i dina kontaktuppgifter så skickar vi offertförslaget.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        För- & Efternamn
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Karl Larsson"
                        required
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        Telefonnummer
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="070-123 45 67"
                        required
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        E-postadress
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="karl.larsson@gmail.com"
                        required
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                        Gatuadress & Ort (där städningen ska utföras)
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Zenithgatan 20, 212 14 Malmö"
                        required
                        className="w-full px-4 py-3 border border-sand-border focus:border-craft-accent focus:outline-none text-sm placeholder:text-charcoal-light/35"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-12 pt-6 border-t border-sand-border">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Bakåt</span>
                    </button>
                    <button
                      type="submit"
                      disabled={!formData.name || !formData.phone || !formData.email || !formData.address}
                      className="bg-craft-accent hover:bg-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-8 py-3.5 flex items-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:shadow-xl hover:shadow-craft-accent/15"
                    >
                      <span>Skicka Offertförfrågan</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key="success"
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-cream-dark text-craft-accent border border-sand-border flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-medium text-charcoal-dark mb-3">
                Tack för din förfrågan!
              </h3>
              <p className="text-sm text-charcoal-light/75 font-light max-w-md mx-auto leading-relaxed mb-8">
                Vi har tagit emot dina uppgifter för <span className="font-semibold text-craft-accent">{formData.service}</span> på <span className="font-semibold">{formData.area} kvm</span>. Våra rådgivare kommer att kontakta dig med en offert inom 24 timmar på vardagar.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  setFormData({
                    service: "",
                    area: "",
                    frequency: "engang",
                    rut: true,
                    description: "",
                    name: "",
                    phone: "",
                    email: "",
                    address: "",
                  });
                }}
                className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Gör En Ny Förfrågan
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust Sidebar (4 cols) */}
      <div className="lg:col-span-4 bg-charcoal-dark text-white p-8 border border-dark-border shadow-sm space-y-8">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-craft-accent mb-2">
            Varför Skånes Eko Städ?
          </h4>
          <h3 className="text-xl font-display font-light leading-snug">
            Kvalitet du kan lita på, <span className="font-semibold text-craft-accent">med omtanke</span>
          </h3>
        </div>

        <div className="space-y-6 pt-4 border-t border-dark-border">
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-charcoal-light border border-dark-border flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-craft-accent" />
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Svanenmärkta metoder</h5>
              <p className="text-[11px] text-white/60 font-light leading-relaxed mt-1">
                Vi städar uteslutande med miljömärkta medel som är skonsamma för både familj, husdjur och natur.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 bg-charcoal-light border border-dark-border flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-craft-accent" />
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Fullt försäkrade</h5>
              <p className="text-[11px] text-white/60 font-light leading-relaxed mt-1">
                Vår personal är försäkrad till och från jobbet, och din egendom skyddas av vår omfattande ansvarsförsäkring.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 bg-charcoal-light border border-dark-border flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-craft-accent" />
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Fast kontaktperson</h5>
              <p className="text-[11px] text-white/60 font-light leading-relaxed mt-1">
                Vid regelbunden hemstädning får du samma certifierade städare varje gång för maximal trygghet.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-charcoal-light border border-dark-border p-5 text-center">
          <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold mb-1">
            Kundtjänst & support
          </p>
          <a href="tel:+46728303477" className="text-sm font-semibold text-craft-accent block hover:text-white transition-colors">
            072-830 34 77
          </a>
          <span className="text-[10px] text-white/50 block font-light mt-1">
            Vardagar: 08.00 – 17.00
          </span>
        </div>
      </div>
    </div>
  );
}
