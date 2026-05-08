"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { containerStyle } from "@/lib/styles";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Vision", href: "#vision" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setScrolled(v > 0.01));
    return unsub;
  }, [scrollYProgress]);

  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-[200] h-[2px] origin-left"
        style={{
          width: progressWidth,
          background: "linear-gradient(90deg, #3b82f6, #a855f7, #22d3ee)",
          boxShadow: "0 0 8px rgba(59,130,246,0.8)",
        }}
      />

      {/* Navbar shell */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.8, ease: "easeOut" }}
        className="fixed left-0 right-0 top-0 z-[100] transition-all duration-500"
        style={
          scrolled
            ? { background: "rgba(0,0,0,0.6)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }
            : { background: "transparent" }
        }
      >
        {/* Inner content — same container as sections */}
        <div
          style={{ ...containerStyle, maxWidth: "1200px" }}
          className="flex items-center justify-between py-4"
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-3 md:gap-3.5"
          >
            <div className="relative h-8 w-8 flex-shrink-0">
              <div className="absolute inset-0 rounded-full border border-blue-400/40 transition-all duration-500 group-hover:border-blue-400/80 group-hover:shadow-[0_0_12px_rgba(96,165,250,0.3)]" />
              <div className="absolute inset-1 rounded-full bg-blue-400/10 transition-colors duration-500 group-hover:bg-blue-400/20" />
            </div>
            <div className="relative flex flex-col items-start">
              <span className="font-sans text-[15px] md:text-[16px] font-medium tracking-wide text-white/90 transition-all duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
                Manoj Kumar C
              </span>
              <div className="absolute -bottom-1 left-0 h-[1px] w-0 bg-gradient-to-r from-blue-400/50 to-purple-400/50 transition-all duration-500 ease-out group-hover:w-full" />
            </div>
          </button>

          {/* Links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="group relative font-mono text-xs tracking-widest text-white/50 uppercase transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => handleNav("#contact")}
            className="group relative overflow-hidden rounded-full border border-white/10 px-5 py-2 font-mono text-xs tracking-wider text-white/70 transition-all hover:border-blue-400/50 hover:text-white"
          >
            <span className="relative z-10">Connect</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 transition-transform duration-300 group-hover:translate-x-0" />
          </button>
        </div>
      </motion.nav>
    </>
  );
}
