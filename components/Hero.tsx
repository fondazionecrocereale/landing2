"use client";

import React from "react";
import { getWhatsAppLink, trackMetaContactEvent } from "@/lib/config";

export const Hero: React.FC = () => {
  const whatsappUrl = getWhatsAppLink();

  const handleContactClick = () => {
    trackMetaContactEvent();
  };

  return (
    <section className="relative w-full px-6 pt-12 pb-16 md:pt-20 md:pb-24 flex flex-col items-center">
      {/* Central Branding Logo with Fluor Purpure Glow */}
      <div className="relative w-48 h-48 mb-10 group md:w-60 md:h-60">
        {/* Electric Fluor Glow Layers */}
        <div className="absolute inset-[-25%] rounded-full bg-fluor-primary/30 blur-[70px] animate-pulse-electric"></div>
        <div className="absolute inset-[-10%] rounded-full bg-fluor-vibrant/40 blur-[45px] scale-110 group-hover:scale-125 transition-transform duration-700"></div>
        
        {/* Logo Container */}
        <div className="relative w-full h-full rounded-full border-[3px] border-fluor-primary/60 p-2.5 bg-[#140e1e] shadow-[0_0_60px_rgba(223,0,255,0.5)] transition-transform duration-500 group-hover:scale-[1.03]">
          <img
            alt="Logo"
            className="w-full h-full object-cover rounded-full shadow-inner ring-2 ring-fluor-primary/30"
            src="/logo.jpeg"
          />
        </div>

        {/* Orbiting Verified Icon */}
        <div className="absolute bottom-2 right-2 bg-fluor-primary p-2.5 rounded-full shadow-[0_0_25px_rgba(223,0,255,0.9)] border border-white/40 animate-bounce">
          <span
            className="material-symbols-outlined text-white text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified
          </span>
        </div>
      </div>

      {/* Main Headline */}
      <div className="text-center mb-10 max-w-2xl px-4">
        <h1 className="font-display text-5xl md:text-7xl text-white font-extrabold mb-6 tracking-tight leading-[1.1]">
          Atención{" "}
          <span className="fluor-gradient-text drop-shadow-[0_0_25px_rgba(223,0,255,0.7)]">
            24/7
          </span>
        </h1>
        <p className="text-white/70 font-body text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
          retiros inmediatos las 24 horas del día.
        </p>
      </div>

      {/* WhatsApp CTA Button */}
      <a
        className="group relative w-full max-w-[420px] flex items-center justify-between gap-4 bg-fluor-neon-green py-5 px-8 rounded-full shadow-[0_15px_40px_-10px_rgba(0,254,102,0.5)] hover:shadow-[0_20px_60px_-5px_rgba(0,254,102,0.8)] transition-all hover:-translate-y-1.5 active:scale-95 overflow-hidden"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleContactClick}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] ease-in-out"></div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#003613] text-4xl">
            chat
          </span>
          <span className="font-display font-extrabold text-xl text-[#003613] uppercase tracking-tight">
            Contactar por WhatsApp
          </span>
        </div>
        <span className="material-symbols-outlined text-[#003613] text-3xl group-hover:translate-x-2 transition-transform duration-300">
          arrow_forward
        </span>
      </a>

      {/* Extra Bonus Badge */}
      <div className="mt-10 bg-fluor-primary/10 backdrop-blur-md border border-fluor-primary/30 px-8 py-3 rounded-full flex items-center gap-3.5 hover:bg-fluor-primary/20 transition-colors shadow-[0_0_20px_rgba(223,0,255,0.25)]">
        <span className="text-2xl animate-bounce">🎁</span>
        <p className="font-mono text-[12px] text-fluor-bright uppercase tracking-[0.15em] font-bold text-center">
          Bono de bienvenida del 30% por tu primera carga
        </p>
      </div>

      {/* Active Metric Badge */}
      <div className="mt-12 flex flex-col items-center gap-3">
        <p className="font-mono text-[11px] text-fluor-bright/70 uppercase tracking-[0.4em]">
          +8,372 Clientes Activos Hoy
        </p>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-fluor-neon-green shadow-[0_0_10px_#00fe66]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-fluor-neon-green/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-fluor-neon-green/20"></div>
        </div>
      </div>
    </section>
  );
};
