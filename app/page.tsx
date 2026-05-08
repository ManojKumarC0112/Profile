"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import Loader from "@/components/ui/Loader";
import NavBar from "@/components/ui/NavBar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhoIAm from "@/components/sections/WhoIAm";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Vision from "@/components/sections/Vision";
import Contact from "@/components/sections/Contact";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Lenis smooth scroll
  useEffect(() => {
    if (!loaded) return;

    let lenis: import("lenis").default | null = null;
    let rafId: number;

    const initLenis = async () => {
      const Lenis = (await import("lenis")).default;
      lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.8,
        touchMultiplier: 1.5,
      });
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    initLenis();
    return () => {
      lenis?.destroy();
      cancelAnimationFrame(rafId);
    };
  }, [loaded]);

  // Prevent scroll during loader
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
  }, [loaded]);

  return (
    <>
      <CustomCursor />

      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <div
        className="relative"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
          background: "#030303",
        }}
      >
        <NavBar />

        <main>
          <Hero />

          <div className="pointer-events-none h-24" style={{ background: "linear-gradient(to bottom, #030303, #030408)" }} />
          <WhoIAm />

          <div className="pointer-events-none h-24" style={{ background: "linear-gradient(to bottom, #030408, #050810)" }} />
          <About />

          <div className="pointer-events-none h-16" style={{ background: "linear-gradient(to bottom, #050810, #030303)" }} />
          <TechStack />

          <div className="pointer-events-none h-16" style={{ background: "linear-gradient(to bottom, #030303, #04080f)" }} />
          <Projects />

          <div className="pointer-events-none h-16" style={{ background: "linear-gradient(to bottom, #04080f, #060a14)" }} />
          <Achievements />

          <div className="pointer-events-none h-16" style={{ background: "linear-gradient(to bottom, #060a14, #030303)" }} />
          <Vision />

          <div className="pointer-events-none h-16" style={{ background: "linear-gradient(to bottom, #030303, #020208)" }} />
          <Contact />
        </main>
      </div>
    </>
  );
}
