"use client";

import { ShieldCheck } from "lucide-react";

export default function Privacy() {
  return (
    <section className="w-full max-w-5xl mx-auto mb-32 px-6 md:px-12">
      <div className="relative overflow-hidden rounded-3xl bg-ugle-slate text-white p-10 md:p-20 shadow-2xl border border-[#4a4a4a]">
        {/* Decorative background glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ugle-green/20 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-ugle-green/10 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-[#2a2a2a] rounded-2xl flex items-center justify-center shadow-inner border border-[#3a3a3a]">
              <ShieldCheck className="w-10 h-10 text-ugle-green" />
            </div>
          </div>
          
          <div className="flex flex-col">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-[1.1] tracking-tight">
              Ugle does not have access to your files. <span className="text-ugle-green">Ever.</span>
            </h2>
            <div className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium space-y-4">
              <p>Indexing runs entirely on your device.</p>
              <p>No servers receive your recordings. No accounts store your transcripts.</p>
              <p>No telemetry collects what you search for. Your archive is yours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
