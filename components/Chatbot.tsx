"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Check } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  options?: string[];
  inputRequired?: "text" | "tel" | "email" | "address";
  field?: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Chat capture states
  const [chatLead, setChatLead] = useState({
    service: "",
    area: "",
    timeline: "",
    rut: "",
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [currentStep, setCurrentStep] = useState(0);

  const stepsFlow: Message[] = [
    {
      sender: "bot",
      text: "Hej! Välkommen till Skånes Eko Städ. Vad roligt att du vill veta mer om våra tjänster. Vilken typ av städning är du intresserad av?",
      options: ["Hemstädning", "Storstädning", "Flyttstädning", "Kontorsstädning", "Annat"],
      field: "service",
    },
    {
      sender: "bot",
      text: "Hur stor är ytan som ska städas ungefär?",
      options: ["Under 50 kvm", "50 - 100 kvm", "100 - 150 kvm", "Över 150 kvm"],
      field: "area",
    },
    {
      sender: "bot",
      text: "Hur ofta vill du ha städat?",
      options: ["Engångstillfälle", "Varje vecka", "Varannan vecka", "Var fjärde vecka"],
      field: "timeline",
    },
    {
      sender: "bot",
      text: "Vill du utnyttja RUT-avdraget (ger 50% rabatt på arbetskostnaden)?",
      options: ["Ja, absolut", "Nej", "Vet ej"],
      field: "rut",
    },
    {
      sender: "bot",
      text: "Tack! Vad heter du?",
      inputRequired: "text",
      field: "name",
    },
    {
      sender: "bot",
      text: "Vilket telefonnummer kan vi nå dig på?",
      inputRequired: "tel",
      field: "phone",
    },
    {
      sender: "bot",
      text: "Och din e-postadress?",
      inputRequired: "email",
      field: "email",
    },
    {
      sender: "bot",
      text: "Vilken gatuadress och ort ska städningen utföras på?",
      inputRequired: "address",
      field: "address",
    },
    {
      sender: "bot",
      text: "Perfekt! Tack för dina uppgifter. En av våra miljöstådrådgivare kommer att kontakta dig med en offert inom kort. Ha en fin dag!",
    },
  ];

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Initial bot message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      triggerBotStep(0);
    }
  }, [isOpen]);

  const triggerBotStep = (stepIdx: number) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, stepsFlow[stepIdx]]);
      setCurrentStep(stepIdx);
    }, 1000);
  };

  const handleUserSelectOption = (option: string, field: string) => {
    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: option }]);
    
    // Save state
    setChatLead((prev) => ({ ...prev, [field]: option }));

    // Advance
    const nextIdx = currentStep + 1;
    if (nextIdx < stepsFlow.length) {
      triggerBotStep(nextIdx);
    }
  };

  const handleSendInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const val = inputValue.trim();
    setInputValue("");

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: val }]);

    const currentMsg = stepsFlow[currentStep];
    const field = currentMsg.field || "";
    setChatLead((prev) => ({ ...prev, [field]: val }));

    const nextIdx = currentStep + 1;
    if (nextIdx < stepsFlow.length) {
      triggerBotStep(nextIdx);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[99] bg-craft-accent text-white w-14 h-14 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-transparent hover:border-white"
        style={{ borderRadius: "50%" }} // explicit circle as allowed
        aria-label="Öppna chattbot"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] z-[99] bg-white border border-sand-border shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal-dark text-white px-6 py-4 flex items-center gap-3 border-b border-dark-border">
              <div className="relative w-8 h-8 bg-craft-accent flex items-center justify-center font-bold text-xs" style={{ borderRadius: "50%" }}>
                SE
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border border-charcoal-dark" style={{ borderRadius: "50%" }} />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider">Eko-Boten</h4>
                <p className="text-[10px] text-white/50 font-light">Svarar direkt</p>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 no-scrollbar bg-cream-base/50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-charcoal-dark text-white font-medium"
                        : "bg-white text-charcoal-dark border border-sand-border font-light"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Bot Typing Simulation */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-sand-border px-4 py-3 flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-craft-accent animate-bounce" style={{ animationDelay: "0ms", borderRadius: "50%" }} />
                    <span className="w-1.5 h-1.5 bg-craft-accent animate-bounce" style={{ animationDelay: "150ms", borderRadius: "50%" }} />
                    <span className="w-1.5 h-1.5 bg-craft-accent animate-bounce" style={{ animationDelay: "300ms", borderRadius: "50%" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input / Options Footer */}
            <div className="p-4 border-t border-sand-border bg-white">
              {/* Show options if bot asks and has options */}
              {!isTyping && messages.length > 0 && messages[messages.length - 1].options && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {messages[messages.length - 1].options?.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        handleUserSelectOption(
                          opt,
                          messages[messages.length - 1].field || ""
                        )
                      }
                      className="bg-cream-dark hover:bg-craft-accent hover:text-white border border-sand-border/80 text-charcoal-dark text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 transition-colors duration-200"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {/* Show Text Input if required */}
              {!isTyping &&
                messages.length > 0 &&
                messages[messages.length - 1].inputRequired && (
                  <form onSubmit={handleSendInput} className="flex gap-2">
                    <input
                      type={messages[messages.length - 1].inputRequired}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Skriv ditt svar..."
                      required
                      className="flex-1 px-3 py-2 border border-sand-border focus:border-craft-accent focus:outline-none text-xs"
                    />
                    <button
                      type="submit"
                      className="bg-charcoal-dark hover:bg-craft-accent text-white p-2.5 transition-colors duration-200 flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}

              {/* Show checkmark when completed */}
              {!isTyping &&
                messages.length > 0 &&
                !messages[messages.length - 1].options &&
                !messages[messages.length - 1].inputRequired && (
                  <div className="flex items-center justify-center gap-1.5 text-craft-accent py-2 text-xs font-semibold uppercase tracking-wider">
                    <Check className="w-4 h-4" />
                    <span>Förfrågan skickad</span>
                  </div>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
