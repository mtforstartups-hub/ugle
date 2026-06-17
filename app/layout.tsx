import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ugle - Search inside your videos. On your machine.",
  description: "Ugle indexes every word spoken in your archive. Search by meaning in 30ms. Nothing leaves your device.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ugle-slate font-sans relative">
        {/* Global Ambient Glows */}
        <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
          <div className="absolute top-[5%] left-[5%] w-72 h-72 rounded-full bg-ugle-green/30 blur-[60px]" />
          <div className="absolute top-[25%] right-[10%] w-80 h-80 rounded-full bg-ugle-green/25 blur-[70px]" />
          <div className="absolute top-[55%] left-[15%] w-64 h-64 rounded-full bg-ugle-green/30 blur-[60px]" />
          <div className="absolute top-[80%] right-[5%] w-96 h-96 rounded-full bg-ugle-green/20 blur-[80px]" />
        </div>
        <Header />
        <main className="flex-1 flex flex-col items-center">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
