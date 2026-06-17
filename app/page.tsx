"use client";

import Hero from "../components/Hero";
import Problem from "../components/Problem";
import HowItWorks from "../components/HowItWorks";
import UseCase from "../components/UseCase";
import Privacy from "../components/Privacy";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      
      {/* Hero Section */}
      <Hero />

      {/* The Problem Section */}
      <Problem />

      {/* How it works Section */}
      <HowItWorks />

      {/* Use Cases Section */}
      <UseCase />

      {/* Privacy Section */}
      <Privacy />

      {/* Final CTA Section */}
      <CTA />

    </div>
  );
}
