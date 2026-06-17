import Image from "next/image";
import { Command, Monitor } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Use cases", href: "#use-cases" },
    { label: "Privacy", href: "#privacy" },
    { label: "Download", href: "#download" },
  ],
  Platform: [
    { label: "macOS", href: "#download" },
    { label: "Windows", href: "#download" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Press kit", href: "#" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#4a4a4a] bg-ugle-slate text-white">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">
        {/* Top: Brand + Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <Image
                src="/Ugle Logo White.png"
                alt="Ugle Logo"
                width={200}
                height={90}
                className="h-9 w-auto object-contain"
                priority
              />
            </div>

            {/* Tagline */}
            <p className="text-sm text-white/60 leading-relaxed max-w-[200px]">
              Search inside your videos.
              <br />
              On your machine.
            </p>

            {/* Download badges */}
            <div className="flex flex-col gap-2 mt-1">
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all text-xs font-semibold text-white w-fit"
              >
                <Command className="w-3.5 h-3.5 text-white/60" />
                macOS
              </a>
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all text-xs font-semibold text-white w-fit"
              >
                <Monitor className="w-3.5 h-3.5 text-white/60" />
                Windows
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-4">
              <div className="font-mono text-[11px] font-bold text-white uppercase tracking-widest">
                {group}
              </div>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/10">
          {/* Legal */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-4">
            <p className="font-mono text-xs text-white/40">
              © {year} Ugle. All rights reserved.
            </p>
            <div className="hidden sm:block w-px h-3 bg-white/10" />
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="font-mono text-xs text-white/40 hover:text-white transition-colors"
              >
                Privacy policy
              </a>
              <a
                href="#"
                className="font-mono text-xs text-white/40 hover:text-white transition-colors"
              >
                Terms
              </a>
            </div>
          </div>

          {/* Status indicator + Social */}
          <div className="flex items-center gap-5">
            {/* Live status pill */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-ugle-green/30 bg-ugle-green/10 text-[11px] font-mono font-semibold text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-ugle-green animate-pulse" />
              All systems operational
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="text-white/40 hover:text-white transition-colors"
              >
                {/* <Github className="w-4 h-4" /> */}
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-white/40 hover:text-white transition-colors"
              >
                {/* <Twitter className="w-4 h-4" /> */}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
