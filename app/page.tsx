import React from "react";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { TrustProof } from "@/components/TrustProof";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-fluor-bg font-body text-white flex flex-col min-h-screen relative overflow-x-hidden selection:bg-fluor-primary/40 selection:text-white">
      {/* Fixed Ambient Fluor Purpure Lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1100px] h-[850px] bg-fluor-primary/20 rounded-full blur-[150px] opacity-70 animate-pulse-electric"></div>
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-fluor-vibrant/15 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-fluor-deep/20 rounded-full blur-[130px]"></div>
      </div>

      {/* Main Content Container */}
      <main className="flex-grow flex flex-col relative w-full pt-8 z-10">
        <div className="max-w-[1100px] mx-auto w-full flex flex-col items-center">
          <Hero />
          <BentoGrid />
          <TrustProof />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
