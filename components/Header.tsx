"use client";

import React from "react";

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#08070d]/85 backdrop-blur-2xl border-b border-fluor-primary/15">
      <div className="max-w-[1280px] mx-auto h-16 px-6 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-fluor-vibrant via-fluor-primary to-fluor-light flex items-center justify-center p-1.5 shadow-[0_0_20px_rgba(223,0,255,0.6)] animate-pulse">
            <img
              alt="Logo"
              className="w-full h-full object-contain brightness-0 invert"
              src="https://lh3.googleusercontent.com/aida/AP1WRLsA1I_W6glmGI41Vs52xV21vyYtmrDvYvn802FEus_ezT1ZsUwJhZSZGysPwKjIr6_SmcIpBqniHljBg5K_Y-RL5Hy0v7F9B-arAEbMjaCZVVGxF1j3N1JUUFJCdIQVKzVogY63kW5hGwYTprb4qrqlsFtsaX1sQaGk6yssbJrO6h51S32wWk2EEYNfg9wxDZ3fnD-46ccYbwJlAlbvHYgOAWkBj6kaEiN1lGozMGEZAKPz8FO1Em3O7Xc"
            />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-white drop-shadow-[0_0_12px_rgba(223,0,255,0.5)]">
            Casino <span className="fluor-gradient-text">Home</span>
          </span>
        </div>

        {/* Right Header Controls */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-fluor-primary/10 hover:bg-fluor-primary/20 transition-all border border-fluor-primary/30 hover:border-fluor-primary/60 group shadow-[0_0_15px_rgba(223,0,255,0.2)]">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-white/80 group-hover:text-fluor-bright transition-colors">
              Soporte VIP
            </span>
          </button>
          <div className="w-10 h-10 rounded-full bg-fluor-primary/15 border border-fluor-primary/40 flex items-center justify-center cursor-pointer hover:scale-105 transition-all hover:shadow-[0_0_20px_rgba(223,0,255,0.6)]">
            <span className="material-symbols-outlined text-fluor-primary text-[22px]">
              person
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
