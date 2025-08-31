"use client";

import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Professional from "@/components/landing/Professional";
import Creative from "@/components/landing/Creative";
import Passions from "@/components/landing/Passions";
import Contact from "@/components/landing/Contact";
import React from "react";

function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Professional />
      <Creative />
      <Passions />
      <Contact />
    </main>
  );
}

export default Home;
