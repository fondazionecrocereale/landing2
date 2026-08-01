"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center py-12 border-t border-fluor-primary/15 bg-[#06050a]/90 backdrop-blur-xl">
      <p className="font-mono text-[11px] text-white/40 uppercase tracking-[0.3em] font-semibold">
        © 2026 GanaPremium. Todos los derechos reservados.
      </p>
      <div className="flex justify-center gap-6 mt-6">
        <span className="w-2.5 h-2.5 rounded-full bg-fluor-primary/50 shadow-[0_0_10px_rgba(223,0,255,0.7)]"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-fluor-primary/50 shadow-[0_0_10px_rgba(223,0,255,0.7)]"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-fluor-primary/50 shadow-[0_0_10px_rgba(223,0,255,0.7)]"></span>
      </div>
    </footer>
  );
};
