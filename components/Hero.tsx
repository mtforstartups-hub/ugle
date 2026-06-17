"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Download, ArrowRight } from "lucide-react";
import Button from "./Button";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Refs for number counters
  const accuracyRef = useRef<HTMLSpanElement>(null);
  const searchRef = useRef<HTMLSpanElement>(null);
  const languagesRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Left side content animation
      gsap.from(".hero-text", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Proof bar numbers snap
      if (accuracyRef.current)
        gsap.to(accuracyRef.current, {
          innerHTML: 95,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power3.out",
          delay: 0.5,
        });
      if (searchRef.current)
        gsap.to(searchRef.current, {
          innerHTML: 30,
          duration: 1.5,
          snap: { innerHTML: 1 },
          ease: "power3.out",
          delay: 0.5,
        });
      if (languagesRef.current)
        gsap.to(languagesRef.current, {
          innerHTML: 90,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power3.out",
          delay: 0.5,
        });

      // Right side SVG animations
      gsap.from(".svg-container", {
        opacity: 0,
        scale: 0.9,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
      });

      // Continuous rotations for rings
      gsap.to(".ring-1", {
        rotation: 360,
        transformOrigin: "center center",
        duration: 40,
        repeat: -1,
        ease: "linear",
      });
      gsap.to(".ring-2", {
        rotation: -360,
        transformOrigin: "center center",
        duration: 60,
        repeat: -1,
        ease: "linear",
      });

      // Pulse core
      gsap.to(".core-fill", {
        scale: 1.2,
        opacity: 0.4,
        transformOrigin: "center center",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Node lines drawing effect
      gsap.fromTo(
        ".conn-line",
        { strokeDasharray: "0 200" },
        {
          strokeDasharray: "200 200",
          duration: 2,
          ease: "power2.out",
          delay: 1,
        },
      );

      // Node pulsing
      gsap.to(".node", {
        scale: 1.3,
        transformOrigin: "center center",
        duration: "random(1.5, 3)",
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="w-full max-w-7xl mx-auto pt-10 pb-12 px-6 md:px-12"
      ref={containerRef}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        {/* Left Column: Text & Metrics */}
        <div className="flex flex-col items-start text-left z-10">
          <div className="hero-text inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ugle-green/20 bg-ugle-green/5 text-xs font-mono text-ugle-slate mb-6 shadow-[inset_0_1px_4px_rgba(117,192,67,0.1)]">
            <span className="w-2 h-2 rounded-full bg-ugle-green animate-pulse"></span>
            Ugle Desktop 1.0 is live
          </div>

          <h1 className="hero-text text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ugle-slate mb-6 leading-[1.05]">
            Search inside your videos. <br />
            On your machine.
          </h1>

          <p className="hero-text text-lg sm:text-xl text-ugle-gray mb-10 leading-relaxed max-w-lg">
            Ugle indexes every word spoken in your archive. Search by meaning in
            30ms. Nothing leaves your device.
          </p>

          <div className="hero-text flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16">
            <Button variant="primary">
              <Download className="w-5 h-5 text-white" />
              Download Ugle — Free
            </Button>

            <Button variant="secondary">
              See how it works
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Proof Bar (Integrated into left column) */}
          <div className="hero-text w-full grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-ugle-light/60">
            <div className="flex flex-col">
              <div className="text-3xl font-mono font-semibold text-ugle-slate mb-1">
                <span ref={accuracyRef}>0</span>%
              </div>
              <div className="text-xs font-bold text-ugle-slate mb-1 uppercase tracking-wider">
                Accuracy
              </div>
              <div className="text-xs text-ugle-gray">Across 90+ languages</div>
            </div>

            <div className="flex flex-col">
              <div className="text-3xl font-mono font-semibold text-ugle-slate mb-1">
                <span ref={searchRef}>0</span>ms
              </div>
              <div className="text-xs font-bold text-ugle-slate mb-1 uppercase tracking-wider">
                Search
              </div>
              <div className="text-xs text-ugle-gray">No network required</div>
            </div>

            <div className="flex flex-col">
              <div className="text-3xl font-mono font-semibold text-ugle-slate mb-1">
                <span ref={languagesRef}>0</span>+
              </div>
              <div className="text-xs font-bold text-ugle-slate mb-1 uppercase tracking-wider">
                Languages
              </div>
              <div className="text-xs text-ugle-gray">Regional variants</div>
            </div>

            <div className="flex flex-col">
              <div className="text-3xl font-mono font-semibold text-ugle-slate mb-1">
                Zero
              </div>
              <div className="text-xs font-bold text-ugle-slate mb-1 uppercase tracking-wider">
                Uploads
              </div>
              <div className="text-xs text-ugle-gray">100% local index</div>
            </div>
          </div>
        </div>

        {/* Right Column: Animated Intelligence SVG */}
        <div className="svg-container relative w-full aspect-square max-w-lg mx-auto flex items-center justify-center">
          {/* Subtle background glow specific to the graphic */}
          <div className="absolute inset-0 bg-ugle-green/5 blur-[80px] rounded-full mix-blend-multiply" />

          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="connGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75C043" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#75C043" stopOpacity="0.1" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Orbital rings */}
            <circle
              cx="200"
              cy="200"
              r="140"
              fill="none"
              stroke="#6B6D7A"
              strokeWidth="2"
              opacity="0.4"
              className="ring-1"
              strokeDasharray="6 8"
            />
            <circle
              cx="200"
              cy="200"
              r="180"
              fill="none"
              stroke="#6B6D7A"
              strokeWidth="2.5"
              opacity="0.3"
              className="ring-2"
              strokeDasharray="12 16"
            />

            {/* Connecting Lines */}
            <g stroke="url(#connGrad)" strokeWidth="2" strokeLinecap="round">
              <line x1="200" y1="200" x2="200" y2="60" className="conn-line" />
              <line x1="200" y1="200" x2="340" y2="200" className="conn-line" />
              <line x1="200" y1="200" x2="60" y2="200" className="conn-line" />
              <line x1="200" y1="200" x2="299" y2="299" className="conn-line" />
              <line x1="200" y1="200" x2="101" y2="299" className="conn-line" />
              <line x1="200" y1="200" x2="299" y2="101" className="conn-line" />
              <line x1="200" y1="200" x2="101" y2="101" className="conn-line" />
            </g>

            {/* Central Core */}
            <circle
              cx="200"
              cy="200"
              r="45"
              fill="none"
              stroke="#75C043"
              strokeWidth="1"
              opacity="0.5"
            />
            <circle
              cx="200"
              cy="200"
              r="35"
              fill="#75C043"
              className="core-fill opacity-20"
              filter="url(#glow)"
            />
            <circle cx="200" cy="200" r="12" fill="#75C043" />

            {/* Floating Nodes */}
            <g fill="#3A3A3A">
              <circle
                cx="200"
                cy="60"
                r="10"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="340"
                cy="200"
                r="12"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="60"
                cy="200"
                r="8"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="299"
                cy="299"
                r="10"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="101"
                cy="299"
                r="9"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="299"
                cy="101"
                r="7"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
              <circle
                cx="101"
                cy="101"
                r="11"
                className="node"
                stroke="#75C043"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
