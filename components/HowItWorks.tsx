"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileVideo, Activity, Search } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Fade in the whole section text content on scroll
      gsap.from(".step-content", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      });

      // 2. Continuous Looping Timeline for the particle and steps
      const masterTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1, // pause for 1s before restarting loop
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
        },
      });

      // Reset states at the start of loop
      masterTl.set(".particle", { left: "0%", opacity: 0 })
              .set(".icon-circle", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A" })
              .set(".step-icon", { scale: 1 });

      // Step 1: Particle appears and moves to first node
      masterTl.to(".particle", { opacity: 1, duration: 0.3 })
              .to(".particle", { left: "16.66%", duration: 1, ease: "power1.inOut" }, "<")
              .to(".icon-1", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 }, "-=0.2")
              .to(".icon-1 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<");

      // Move particle to Step 2
      masterTl.to(".particle", { left: "50%", duration: 1.5, ease: "power1.inOut" }, "+=0.8")
              .to(".icon-2", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 }, "-=0.2")
              .to(".icon-2 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<")
              // Reset Step 1 behind it
              .to(".icon-1", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "-=0.2");

      // Move particle to Step 3
      masterTl.to(".particle", { left: "83.33%", duration: 1.5, ease: "power1.inOut" }, "+=0.8")
              .to(".icon-3", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 }, "-=0.2")
              .to(".icon-3 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<")
              // Reset Step 2 behind it
              .to(".icon-2", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "-=0.2");

      // Particle disappears and line resets
      masterTl.to(".particle", { opacity: 0, duration: 0.3 }, "+=1.5")
              .to(".icon-3", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "<");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full max-w-5xl mx-auto mt-16 pt-24 border-t border-ugle-light/60 pb-32 px-6 md:px-12" ref={containerRef}>
      <div className="flex flex-col items-center text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-bold text-ugle-slate mb-6 tracking-tight">How it works</h2>
      </div>

      <div className="relative">
        {/* Horizontal Connection Line */}
        <div className="absolute top-10 left-0 right-0 h-[2px] bg-ugle-light hidden md:block z-0" />
        
        {/* The Moving Particle */}
        <div className="particle absolute top-10 left-0 w-4 h-4 -mt-[7px] -ml-[8px] rounded-full bg-ugle-green shadow-[0_0_16px_#75C043] hidden md:block z-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-20">
          
          {/* Step 1 */}
          <div className="step-content flex flex-col items-center text-center">
            <div className="icon-circle icon-1 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300 relative">
              {/* Optional background glow for active state handled by CSS/GSAP */}
              <FileVideo className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">Step 01</div>
              <h3 className="text-xl font-bold text-ugle-slate mt-1">Drop a file</h3>
            </div>
            <p className="text-ugle-gray leading-relaxed text-sm mt-3 max-w-xs">
              Drag any video or audio file into Ugle. MP4, MOV, MP3, WAV, M4A — all natively supported.
            </p>
          </div>

          {/* Step 2 */}
          <div className="step-content flex flex-col items-center text-center">
            <div className="icon-circle icon-2 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300 relative">
              <Activity className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">Step 02</div>
              <h3 className="text-xl font-bold text-ugle-slate mt-1">Ugle indexes it</h3>
            </div>
            <p className="text-ugle-gray leading-relaxed text-sm mt-3 max-w-xs">
              Speech transcribed entirely on-device. Your index builds locally at ~4 mins per hour of footage.
            </p>
          </div>

          {/* Step 3 */}
          <div className="step-content flex flex-col items-center text-center">
            <div className="icon-circle icon-3 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300 relative">
              <Search className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">Step 03</div>
              <h3 className="text-xl font-bold text-ugle-slate mt-1">Search anything</h3>
            </div>
            <p className="text-ugle-gray leading-relaxed text-sm mt-3 max-w-xs">
              Type a word, phrase, or concept. Every matching moment is returned instantly with exact timestamps.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
