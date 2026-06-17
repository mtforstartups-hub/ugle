"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film, CloudOff, Database } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Card = ({ num, icon: Icon, title, desc }: { num: number; icon: any; title: string; desc: string }) => {
  return (
    <div className="problem-card-anim group relative w-full h-full min-h-[320px] rounded-2xl border border-ugle-light overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500">
      
      {/* Base Layer (White/Light Theme) */}
      <div className="absolute inset-0 bg-[#fafafa] p-8 flex flex-col z-0 transition-colors">
        <div className="absolute top-6 left-6 font-mono text-xs text-ugle-gray/50">[0{num}]</div>
        <div className="w-12 h-12 mt-4 rounded-xl bg-white border border-ugle-light shadow-sm flex items-center justify-center mb-8">
          <Icon className="w-6 h-6 text-ugle-slate" />
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-ugle-slate mb-4">{title}</h3>
        <p className="text-sm md:text-base text-ugle-gray leading-relaxed">{desc}</p>
      </div>

      {/* Hover Clip-Path Layer (Green/Dark Theme) */}
      {/* Circle expands from bottom right corner up to 150% size */}
      <div className="absolute inset-0 bg-ugle-green p-8 flex flex-col z-10 [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)] transition-all duration-[600ms] ease-out">
        <div className="absolute top-6 left-6 font-mono text-xs text-white/70">[0{num}]</div>
        <div className="w-12 h-12 mt-4 rounded-xl bg-white/20 border border-white/30 backdrop-blur-sm shadow-sm flex items-center justify-center mb-8">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-sm md:text-base text-white/95 leading-relaxed font-medium">{desc}</p>
      </div>

    </div>
  );
};

export default function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".problem-card-anim", {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full max-w-7xl mx-auto mt-16 pt-16 border-t border-ugle-light/60 px-6 md:px-12" ref={sectionRef}>
      <div className="flex flex-col items-start text-left mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-ugle-slate mb-4 tracking-tight">The problem</h2>
        <p className="text-lg md:text-xl text-ugle-gray max-w-2xl leading-relaxed">
          Why existing media workflows are fundamentally broken.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8" ref={cardsRef}>
        <Card 
          num={1} 
          icon={Film} 
          title="You have the footage." 
          desc="Scrubbing three hours of tape to find a 40-second soundbite is not a workflow. It's a deadline tax." 
        />
        <Card 
          num={2} 
          icon={CloudOff} 
          title="Cloud tools want your files." 
          desc="Source recordings are sensitive. The right search tool should not require handing them to a server." 
        />
        <Card 
          num={3} 
          icon={Database} 
          title="Your archive grows. Search doesn't." 
          desc="Five years of recordings. Hundreds of files. No way to search across them. Until now." 
        />
      </div>
    </section>
  );
}
