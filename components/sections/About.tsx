"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { aboutCards } from "@/lib/data";
import { containerStyle } from "@/lib/styles";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as never, delay } },
});

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="about" className="relative overflow-hidden py-32 md:py-44"
      style={{ background: "linear-gradient(to bottom, #030303 0%, #050810 50%, #030303 100%)" }}>

      {/* Animated neural background dots */}
      <NeuralBackground />

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-48 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #1d4ed8, transparent)" }} />
      <div className="pointer-events-none absolute -right-48 bottom-1/4 h-[500px] w-[500px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div className="relative z-10" style={containerStyle}>
        {/* Header */}
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="mb-20 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/60" />
            <span className="font-mono text-xs tracking-[0.35em] text-blue-400/60 uppercase">Mission</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400/60" />
          </div>
          <h2 className="text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Building Technology That{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Solves Real Problems
            </span>
          </h2>
        </motion.div>

        {/* Split layout */}
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left */}
          <motion.div variants={fadeUp(0.1)} initial="hidden" animate={inView ? "visible" : "hidden"}
            className="space-y-7">
            <p
              className="text-base leading-relaxed md:text-2xl"
              style={{ color: "rgba(255,255,255,0.82)", lineHeight: 1.7 }}
            >
              I engineer intelligent systems that bridge the gap between cutting-edge AI research
              and production-grade infrastructure.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.62)", lineHeight: 1.8 }}>
              Every system I build starts with a fundamental question:{" "}
              <em className="not-italic text-blue-300/85">
                &ldquo;Does this solve a real problem, at scale, without compromising privacy?&rdquo;
              </em>{" "}
              That philosophy drives everything — from API design to ML pipeline architecture.
            </p>

            {/* Stats — animated counter feel */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                { value: "4+", label: "Production AI Systems", color: "#3b82f6" },
                { value: "2nd", label: "Mini SIH 2026", color: "#a855f7" },
                { value: "3rd", label: "Innovation Expo 2024", color: "#22d3ee" },
                { value: "100%", label: "Local-First AI", color: "#10b981" },
              ].map((stat, i) => (
                <motion.div key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}>
                  <div className="text-3xl font-light"
                    style={{ background: `linear-gradient(135deg, #fff 0%, ${stat.color} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] tracking-wider text-white/30 uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — floating cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutCards.map((card, i) => (
              <motion.div key={card.title}
                variants={fadeUp(0.15 + i * 0.1)} initial="hidden" animate={inView ? "visible" : "hidden"}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.06] p-6 backdrop-blur-sm cursor-default"
                style={{ background: "rgba(255,255,255,0.02)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(59,130,246,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Animated corner accents */}
                <div className="absolute right-0 top-0 h-12 w-12">
                  <div className="absolute right-0 top-0 h-px w-0 transition-all duration-500 group-hover:w-12"
                    style={{ background: "linear-gradient(to left, #3b82f6, transparent)" }} />
                  <div className="absolute right-0 top-0 h-0 w-px transition-all duration-500 group-hover:h-12"
                    style={{ background: "linear-gradient(to bottom, #3b82f6, transparent)" }} />
                </div>

                <div className="relative z-10">
                  <div className="mb-4 text-2xl">{card.icon}</div>
                  <h3 className="mb-2 font-mono text-xs tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.88)" }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.62)", lineHeight: 1.75 }}>{card.description}</p>
                </div>

                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.06), rgba(124,58,237,0.04))" }} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NeuralBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="neural-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="1" fill="rgba(59,130,246,0.8)" />
            <circle cx="80" cy="0" r="1" fill="rgba(59,130,246,0.8)" />
            <circle cx="0" cy="80" r="1" fill="rgba(59,130,246,0.8)" />
            <circle cx="80" cy="80" r="1" fill="rgba(59,130,246,0.8)" />
            <line x1="0" y1="0" x2="80" y2="80" stroke="rgba(59,130,246,0.15)" strokeWidth="0.5" />
            <line x1="80" y1="0" x2="0" y2="80" stroke="rgba(124,58,237,0.1)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#neural-grid)" />
      </svg>
    </div>
  );
}
