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
  const gridRef = useRef<HTMLDivElement>(null);
  const icon1Ref = useRef<HTMLDivElement>(null);
  const icon2Ref = useRef<HTMLDivElement>(null);
  const icon3Ref = useRef<HTMLDivElement>(null);
  const particleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Measure icon centers relative to the grid wrapper and build the timeline.
    // We do this inside a requestAnimationFrame so layout is complete.
    let ctx = gsap.context(() => {});
    let masterTl: gsap.core.Timeline;

    const buildTimeline = () => {
      if (masterTl) masterTl.kill();

      const grid = gridRef.current;
      const i1 = icon1Ref.current;
      const i2 = icon2Ref.current;
      const i3 = icon3Ref.current;
      const dot = particleRef.current;

      if (!grid || !i1 || !i2 || !i3 || !dot) return;

      // Only animate on desktop (grid becomes 3-col at md = 768px)
      if (window.innerWidth < 768) return;

      const gridRect = grid.getBoundingClientRect();
      const dotRadius = dot.offsetWidth / 2; // 8px

      // Center x of each icon, relative to the grid's left edge, minus dot radius
      // so the dot's center lands on the icon's center.
      const x1 = i1.getBoundingClientRect().left - gridRect.left + i1.offsetWidth / 2 - dotRadius;
      const x2 = i2.getBoundingClientRect().left - gridRect.left + i2.offsetWidth / 2 - dotRadius;
      const x3 = i3.getBoundingClientRect().left - gridRect.left + i3.offsetWidth / 2 - dotRadius;

      masterTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
        },
      });

      // Reset
      masterTl
        .set(dot, { x: x1, opacity: 0 })
        .set(".icon-circle", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A" })
        .set(".step-icon", { scale: 1 });

      // Step 1 — appear on icon 1
      masterTl
        .to(dot, { opacity: 1, duration: 0.3 })
        .to(".icon-1", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 })
        .to(".icon-1 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<");

      // Step 2 — travel to icon 2
      masterTl
        .to(dot, { x: x2, duration: 1.5, ease: "power1.inOut" }, "+=0.8")
        .to(".icon-2", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 }, "-=0.2")
        .to(".icon-2 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<")
        .to(".icon-1", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "-=0.2");

      // Step 3 — travel to icon 3
      masterTl
        .to(dot, { x: x3, duration: 1.5, ease: "power1.inOut" }, "+=0.8")
        .to(".icon-3", { borderColor: "#75C043", backgroundColor: "#75C043", color: "#fff", duration: 0.3 }, "-=0.2")
        .to(".icon-3 .step-icon", { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 }, "<")
        .to(".icon-2", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "-=0.2");

      // Fade out
      masterTl
        .to(dot, { opacity: 0, duration: 0.3 }, "+=1.5")
        .to(".icon-3", { borderColor: "#EAEAEA", backgroundColor: "#fff", color: "#6B6D7A", duration: 0.5 }, "<");
    };

    const init = () => {
      ctx.revert();
      ctx = gsap.context(() => {
        // Scroll fade-in for step cards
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

        buildTimeline();
      });
    };

    // Wait one frame for layout to settle before measuring
    const raf = requestAnimationFrame(init);

    const handleResize = () => {
      requestAnimationFrame(init);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      if (masterTl) masterTl.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      className="w-full max-w-7xl mx-auto mt-12 pt-16 border-t border-ugle-light/60 pb-16 px-6 md:px-12"
      ref={containerRef}
    >
      <div className="flex flex-col items-start text-left mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-ugle-slate mb-4 tracking-tight">
          How it works
        </h2>
      </div>

      <div className="relative">
        {/* Horizontal Connection Line */}
        <div className="absolute top-10 left-0 right-0 h-[2px] bg-ugle-light hidden md:block z-0" />

        {/* The Moving Particle — positioned inside grid wrapper via ref, driven by gsap x */}
        <div
          ref={particleRef}
          className="particle absolute top-10 w-4 h-4 -mt-[7px] rounded-full bg-ugle-green shadow-[0_0_16px_#75C043] hidden md:block z-10 opacity-0"
          style={{ left: 0 }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-20" ref={gridRef}>
          {/* Step 1 */}
          <div className="step-content flex flex-col items-start text-left">
            <div
              ref={icon1Ref}
              className="icon-circle icon-1 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300"
            >
              <FileVideo className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">
                Step 01
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-ugle-slate mt-1">Drop a file</h3>
            </div>
            <p className="text-sm md:text-base text-ugle-gray leading-relaxed mt-3 max-w-xs">
              Drag any video or audio file into Ugle. MP4, MOV, MP3, WAV, M4A — all natively supported.
            </p>
          </div>

          {/* Step 2 */}
          <div className="step-content flex flex-col items-start text-left">
            <div
              ref={icon2Ref}
              className="icon-circle icon-2 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300"
            >
              <Activity className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">
                Step 02
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-ugle-slate mt-1">Ugle indexes it</h3>
            </div>
            <p className="text-sm md:text-base text-ugle-gray leading-relaxed mt-3 max-w-xs">
              Speech transcribed entirely on-device. Your index builds locally at ~4 mins per hour of footage.
            </p>
          </div>

          {/* Step 3 */}
          <div className="step-content flex flex-col items-start text-left">
            <div
              ref={icon3Ref}
              className="icon-circle icon-3 w-20 h-20 rounded-full border-[3px] border-ugle-light bg-white text-ugle-gray flex items-center justify-center mb-8 shadow-sm transition-colors duration-300"
            >
              <Search className="step-icon w-8 h-8" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="font-mono text-xs text-ugle-gray/70 font-bold uppercase tracking-widest">
                Step 03
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-ugle-slate mt-1">Search anything</h3>
            </div>
            <p className="text-sm md:text-base text-ugle-gray leading-relaxed mt-3 max-w-xs">
              Type a word, phrase, or concept. Every matching moment is returned instantly with exact timestamps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
