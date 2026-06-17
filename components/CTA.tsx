"use client";

import { Command, Monitor } from "lucide-react";
import Button from "./Button";

export default function CTA() {
  return (
    <section className="w-full max-w-7xl mx-auto mt-16 mb-24 px-6 md:px-12 text-center flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold text-ugle-slate mb-8 tracking-tight leading-tight">
        Index once.{" "}
        <span className="text-ugle-green block sm:inline">Search forever.</span>
      </h2>

      <p className="text-lg md:text-xl text-ugle-gray mb-12 max-w-2xl font-medium leading-relaxed">
        Download Ugle free. macOS and Windows. No account required.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Button
          variant="primary"
          className="py-4 px-8 text-lg w-full sm:w-auto shadow-xl shadow-ugle-green/20"
        >
          <Command className="w-5 h-5 text-white" />
          Download for macOS
        </Button>

        <Button
          variant="secondary"
          className="py-4 px-8 text-lg w-full sm:w-auto"
        >
          <Monitor className="w-5 h-5 text-ugle-slate" />
          Download for Windows
        </Button>
      </div>
    </section>
  );
}
