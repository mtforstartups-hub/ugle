"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Download, Menu, X } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "How it works", href: "#how-it-works" },
    { label: "Use cases", href: "#use-cases" },
    { label: "Privacy", href: "#privacy" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-ugle-light/80 shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
          : "bg-transparent"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group select-none">
          <Image
            src="/Ugle Logo.png"
            alt="Ugle Logo"
            width={180}
            height={80}
            className="h-8 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ugle-gray hover:text-ugle-slate transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#download"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-ugle-green text-white hover:bg-[#68AA3B] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
          >
            <Download className="w-3.5 h-3.5" />
            Download free
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 -mr-2 rounded-md text-ugle-gray hover:text-ugle-slate hover:bg-ugle-light/50 transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-64 border-b border-ugle-light/80" : "max-h-0"
        } bg-white/95 backdrop-blur-md`}
      >
        <nav className="w-full max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-sm font-medium text-ugle-gray hover:text-ugle-slate transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-ugle-light mt-2">
            <a
              href="#download"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-ugle-green text-white w-full justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <Download className="w-4 h-4" />
              Download free
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
