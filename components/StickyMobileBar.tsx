"use client";

import React, { useEffect, useState } from "react";
import { getWhatsAppLink, trackMetaContactEvent } from "@/lib/config";

export const StickyMobileBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const whatsappUrl = getWhatsAppLink();

  const handleContactClick = () => {
    trackMetaContactEvent();
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.innerHeight + window.scrollY;
      const threshold = document.body.offsetHeight - 140;
      if (scrollPos > threshold) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 inset-x-0 z-40 px-4 md:hidden transition-all duration-300 ${
        isVisible
          ? "translate-y-0 opacity-100 scale-100"
          : "translate-y-20 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <a
        className="flex items-center justify-between gap-4 bg-fluor-neon-green/95 backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.6)] rounded-2xl py-4 px-6 border border-white/30 active:scale-95 transition-transform"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleContactClick}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#003613]/10 flex items-center justify-center">
            <span className="text-2xl">🎁</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xs text-[#003613] leading-none uppercase tracking-wide">
              SOLICITÁ ACCESO VIP
            </span>
            <span className="font-body text-[10px] text-[#003613]/80 mt-1 uppercase tracking-wider font-semibold">
              Bono activo ahora
            </span>
          </div>
        </div>
        <span className="material-symbols-outlined text-[#003613] animate-bounce-x font-bold">
          chevron_right
        </span>
      </a>
    </div>
  );
};
