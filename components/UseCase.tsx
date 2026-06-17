"use client";

import { useState } from "react";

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
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full max-w-7xl mx-auto mt-12 pt-16 border-t border-ugle-light/60 pb-16 px-6 md:px-12 mb-12">
      <h2 className="text-4xl md:text-5xl font-bold text-ugle-slate tracking-tight mb-12">
        Who it's for
      </h2>
      <div className="flex flex-col md:flex-row gap-16 md:gap-32 relative items-start">
        {/* Left Column - Tab Navigation */}
        <div className="w-full md:w-1/3 z-10">
          {/* <div className="text-sm font-mono text-ugle-gray uppercase tracking-widest font-bold mb-8">
            Who it's for
          </div> */}

          <div className="relative flex flex-col gap-6 md:gap-10 border-l-[3px] border-ugle-light/50 pl-6 md:pl-8">
            {useCases.map((uc, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={uc.id}
                  onClick={() => setActiveIndex(index)}
                  className={`text-left text-xl md:text-2xl font-bold transition-all duration-300 origin-left ${
                    isActive
                      ? "text-ugle-green opacity-100 translate-x-2 md:translate-x-4"
                      : "text-ugle-gray opacity-40 hover:opacity-70"
                  }`}
                >
                  {uc.who}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column - Tab Content */}
        <div className="w-full md:w-2/3 relative min-h-[150px] flex items-center">
          {useCases.map((uc, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={uc.id}
                className={`transition-all duration-500 absolute top-0 left-0 w-full ${
                  isActive
                    ? "opacity-100 translate-y-0 pointer-events-auto relative"
                    : "opacity-0 translate-y-4 pointer-events-none absolute"
                }`}
              >
                <p className="text-2xl md:text-3xl text-ugle-slate leading-[1.3] font-semibold tracking-tight">
                  {uc.workflow}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
