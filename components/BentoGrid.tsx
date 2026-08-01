"use client";

import React from "react";

export const BentoGrid: React.FC = () => {
  return (
    <section className="w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
      {/* Limits Card */}
      <div className="glass-fluor-card rounded-[2rem] p-10 flex flex-col items-center justify-center gap-8 group transition-all">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold text-white/50 uppercase tracking-[0.2em]">
              Carga Mínima
            </span>
            <h3 className="font-display text-4xl text-white font-extrabold tracking-tight">
              $1.000
            </h3>
          </div>

          <div className="h-[2px] w-14 bg-fluor-primary/40 mx-auto rounded-full group-hover:w-24 group-hover:bg-fluor-primary transition-all duration-300"></div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold text-fluor-bright uppercase tracking-[0.2em]">
              Retiro Mínimo
            </span>
            <h3 className="font-display text-5xl text-fluor-bright font-extrabold fluor-text-glow">
              $4.000
            </h3>
          </div>
        </div>

        <div className="flex gap-10 mt-2">
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-fluor-primary text-3xl drop-shadow-[0_0_10px_rgba(223,0,255,0.7)]">
              verified_user
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-white/50 tracking-wider">
              Original
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-fluor-primary text-3xl drop-shadow-[0_0_10px_rgba(223,0,255,0.7)]">
              bolt
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-white/50 tracking-wider">
              Fast Retiro
            </span>
          </div>
        </div>
      </div>

      {/* Payment Methods Card */}
      <div className="glass-fluor-card rounded-[2rem] p-10 flex flex-col transition-all">
        <h4 className="font-mono text-[12px] text-fluor-bright/80 uppercase tracking-[0.25em] mb-8 text-center font-bold">
          Medios de Pago Instantáneos
        </h4>
        <div className="grid grid-cols-3 gap-6 flex-grow items-center">
          {/* Bank Icon Card */}
          <div className="bg-white/95 rounded-2xl aspect-square flex items-center justify-center p-4 shadow-[0_0_20px_rgba(223,0,255,0.2)] hover:scale-105 transition-transform group border border-fluor-primary/30">
            <span className="material-symbols-outlined text-[#08070d] text-5xl group-hover:scale-110 transition-transform">
              account_balance
            </span>
          </div>

          {/* Mercado Pago Asset 1 */}
          <div className="bg-white/95 rounded-2xl aspect-square flex items-center justify-center p-5 shadow-[0_0_20px_rgba(223,0,255,0.2)] hover:scale-105 transition-transform overflow-hidden border border-fluor-primary/30">
            <img
              alt="Medio de pago 1"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnlbPQ3pq83NzkMFcjzhZ4Yv3AfwXnX94IZmoYZp0hkeAQbQtNzKvEvRksW20XwarmUxcJcTl7NfSyuU2gbzSeCiJxLkBXqNz70Qe2WUse2uU92DPqP7FoWZ4V3y0tYntRGTI0G3RxQtuBDDjkDJw7_el5WnRMKjAczKsxp-dJYXz9KrWdvMTOQIoEJscd0iUc61uK-1j3kGsbVw4HZXw9OPyjkFfT5OGkPFg2zGCKgV7t5O7ZJHLLaw"
            />
          </div>

          {/* Mercado Pago Asset 2 */}
          <div className="bg-white/95 rounded-2xl aspect-square flex items-center justify-center p-5 shadow-[0_0_20px_rgba(223,0,255,0.2)] hover:scale-105 transition-transform overflow-hidden border border-fluor-primary/30">
            <img
              alt="Medio de pago 2"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcpVIY_K7FDZhOwP1toWucWow5a-RcpshWZ72tXOFgdw_emiBBagaWzDMXENZ0qwGT0K4PfoU4fLinTF7XHrdvCVGA4f9eRmOfTQmoobYW3UwkHhKzZUEdpQb0XiM_8bmhNKkXnYG4BVQG8WukSvEDxufJf0RpPJQqdrDYMBwYiHag5Ev8C23FGQykwbhvS7W_NDwtoUYKewWBg2Z6cFD6SxIbXiSaEtkoSKMlUxntNGc9KCYeL14LSA"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
