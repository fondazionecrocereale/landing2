"use client";

import React from "react";

export const TrustProof: React.FC = () => {
  return (
    <section className="w-full px-6 flex flex-col md:flex-row gap-6 mb-24">
      {/* User Avatars Card */}
      <div className="flex-1 glass-fluor-card rounded-[2rem] p-8 flex items-center gap-6 group transition-all">
        <div className="flex -space-x-4">
          <img
            alt="Usuario VIP 1"
            className="w-12 h-12 rounded-full border-2 border-fluor-bg shadow-2xl object-cover ring-2 ring-fluor-primary/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRSUK0FKYUbaYGfxXx9KzA49QsvtCHbo9SSt4NZkBqiGBEpl1uzUvbOiyzaQq8x8SV_G6yNENE-5ViQKPRfySpZgklasq75sHDvpruCP6nwr979cqsABM-AsdP8GZrg5rXqN3Lvt55KoGcQJO6h7jMChjTTPDozA7ZHu3UEPguiAUnvtaAsg-Yh7scar9HX6xRbr5iHco2bT2JWVqoHg6UKehj9MpM-8Rd31SZp9_S1_Knt3TT4oXlvg"
          />
          <img
            alt="Usuario VIP 2"
            className="w-12 h-12 rounded-full border-2 border-fluor-bg shadow-2xl object-cover ring-2 ring-fluor-primary/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnEZax9GrB1S5rD74HLoTRvOup_79j9Ra03LUJBJAcV6BnVwR-byYPgWL_KoKN3VZXY9MkiEAYmAuGk0mat3Wi_m8sHnwbFOYtbEiWIiJwCxCUo-TMulm3Xdw8VTYmo7lMpJTJxmhzl5FNHZ3elcHsRfrplUDbzJe3o8vZ2Gkq0H5JkI5_c3WamkK4nRuw_6V38bYRifJBgXnamNjUrP43KCed-l-L5R305BJmERZ0rzzVGRddHRn5tg"
          />
          <img
            alt="Usuario VIP 3"
            className="w-12 h-12 rounded-full border-2 border-fluor-bg shadow-2xl object-cover ring-2 ring-fluor-primary/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbdvf40KpR2tDCaY_kEVcCJSJ26oH78FItKL44KaZNMdenWctig4bNC5jmUNu-6_Ov03_TA61AI6zyNi0UkDQEmxrIOQNF7xZuhpRCdd5mGvQ0_OrPHfu-5udUmdrMtBWmZoC9qLy1X7U7eLomOyn9_hrgk1UkxR-NXHSGB_exnN3-epmhh8N73Lk7_zsjJOcN838S2aiUQRViVSmIMXmN4E_ccoeo6X930dFe_x4IxoX05B6EoGdZ1Q"
          />
          <div className="w-12 h-12 rounded-full bg-fluor-primary border-2 border-fluor-bg flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_15px_rgba(223,0,255,0.7)] ring-2 ring-fluor-primary/30">
            <span className="material-symbols-outlined text-lg">add</span>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-white font-extrabold text-base font-display">
            Comunidad Ganadora
          </span>
          <span className="text-fluor-bright font-mono text-[11px] uppercase tracking-[0.15em] font-bold">
            Acceso VIP Activo
          </span>
        </div>
      </div>

      {/* Trustpilot Rating Card */}
      <div className="flex-1 glass-fluor-card rounded-[2rem] p-8 flex justify-between items-center group transition-all">
        <div className="flex flex-col gap-2">
          <span className="text-white font-extrabold text-base font-display">
            "Servicio de Excelencia"
          </span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className="w-6 h-6 bg-[#00b67a] flex items-center justify-center rounded-sm shadow-[0_0_8px_rgba(0,182,122,0.4)]"
              >
                <span
                  className="material-symbols-outlined text-[14px] text-white"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-mono mb-1 font-bold">
            Trustpilot
          </p>
          <p className="text-white font-black text-2xl tracking-tighter fluor-text-glow">
            4.9/5
          </p>
        </div>
      </div>
    </section>
  );
};
