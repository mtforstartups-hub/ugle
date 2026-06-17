"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const useCases = [
  {
    id: "newsroom",
    who: "Newsroom editors",
    workflow:
      "Find the soundbite before the segment closes. Search 200 hours of archive in seconds.",
  },
  {
    id: "podcast",
    who: "Podcast producers",
    workflow: "Pull clips from 300 episodes without listening to any of them.",
  },
  {
    id: "journalists",
    who: "Journalists",
    workflow:
      "Private, searchable archive of every source conversation, forever.",
  },
];

export default function UseCase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // useGSAP replaces useEffect and automatically handles cleanup
  useGSAP(
    () => {
      // matchMedia still handles our responsive logic
      let mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        function activate(index: number) {
          gsap.to(".use-case-nav", {
            color: "#6B6D7A",
            opacity: 0.3,
            x: 0,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });

          gsap.to(`#nav-${index}`, {
            color: "#75C043",
            opacity: 1,
            x: 20,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        }

        useCases.forEach((_, index) => {
          ScrollTrigger.create({
            trigger: `#card-${index}`,
            start: "top center",
            end: "bottom center",
            onEnter: () => activate(index),
            onEnterBack: () => activate(index),
          });
        });

        activate(0);
      });
    },
    { scope: containerRef },
  ); // We pass the ref here to scope all selectors automatically

  return (
    <section
      className="w-full max-w-6xl mx-auto mt-16 pt-24 border-t border-ugle-light/60 pb-32 px-6 md:px-12"
      ref={containerRef}
    >
      <div className="flex flex-col md:flex-row gap-16 md:gap-32 relative items-start">
        {/* Left Column - Sticky Nav */}
        <div className="hidden md:block w-full md:w-1/3 md:sticky top-40 z-10">
          <h2 className="text-sm font-mono text-ugle-gray uppercase tracking-widest font-bold mb-12">
            Who it's for
          </h2>

          <div className="relative flex flex-col gap-10 border-l-[3px] border-ugle-light/50 pl-8">
            {useCases.map((uc, index) => (
              <div
                key={uc.id}
                id={`nav-${index}`}
                className="use-case-nav text-2xl md:text-3xl font-bold text-ugle-gray opacity-30 origin-left"
              >
                {uc.who}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Scrolling Content */}
        <div className="w-full md:w-2/3 flex flex-col pb-12 md:pb-[20vh]">
          {useCases.map((uc, index) => (
            <div
              key={uc.id}
              id={`card-${index}`}
              className="flex flex-col justify-center min-h-[50vh] py-16 md:py-24"
            >
              <div className="md:hidden text-ugle-green font-bold text-xl mb-4">
                {uc.who}
              </div>
              <p className="text-4xl md:text-5xl text-ugle-slate leading-[1.3] font-semibold tracking-tight">
                {uc.workflow}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
