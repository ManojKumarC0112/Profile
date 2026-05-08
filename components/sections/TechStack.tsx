"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { techStack } from "@/lib/data";
import { containerStyle } from "@/lib/styles";

const categoryColors: Record<string, { border: string; bg: string; text: string; glow: string }> = {
  "Core Language": { border: "rgba(59,130,246,0.55)",  bg: "rgba(59,130,246,0.08)",  text: "#60a5fa", glow: "rgba(59,130,246,0.25)" },
  "Backend":       { border: "rgba(168,85,247,0.55)",  bg: "rgba(168,85,247,0.08)",  text: "#c084fc", glow: "rgba(168,85,247,0.25)" },
  "AI/ML":         { border: "rgba(34,211,238,0.55)",  bg: "rgba(34,211,238,0.08)",  text: "#67e8f9", glow: "rgba(34,211,238,0.25)" },
  "Architecture":  { border: "rgba(251,191,36,0.45)",  bg: "rgba(251,191,36,0.06)",  text: "#fcd34d", glow: "rgba(251,191,36,0.2)" },
  "Security":      { border: "rgba(239,68,68,0.45)",   bg: "rgba(239,68,68,0.06)",   text: "#fca5a5", glow: "rgba(239,68,68,0.2)" },
  "Database":      { border: "rgba(16,185,129,0.5)",   bg: "rgba(16,185,129,0.06)",  text: "#6ee7b7", glow: "rgba(16,185,129,0.22)" },
  "Frontend":      { border: "rgba(96,165,250,0.5)",   bg: "rgba(96,165,250,0.06)",  text: "#93c5fd", glow: "rgba(96,165,250,0.22)" },
  "Tools":         { border: "rgba(148,163,184,0.35)", bg: "rgba(148,163,184,0.04)", text: "#94a3b8", glow: "rgba(148,163,184,0.15)" },
  "Hardware":      { border: "rgba(249,115,22,0.5)",   bg: "rgba(249,115,22,0.06)",  text: "#fb923c", glow: "rgba(249,115,22,0.22)" },
  "Systems":       { border: "rgba(192,132,252,0.5)",  bg: "rgba(192,132,252,0.06)", text: "#d8b4fe", glow: "rgba(192,132,252,0.22)" },
};

export default function TechStack() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="tech" className="relative overflow-hidden py-32 md:py-44"
      style={{ background: "linear-gradient(to bottom, #030303, #050810, #030303)" }}>

      {/* Animated dot grid background */}
      <AnimatedGrid />

      {/* Center ambient glow */}
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(59,130,246,0.05) 0%, transparent 70%)" }} />

      <div className="relative z-10" style={containerStyle}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }} className="mb-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-400/60" />
            <span className="font-mono text-xs tracking-[0.35em] text-purple-400/60 uppercase">Technology</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/60" />
          </div>
          <h2 className="text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Technology{" "}
            <span style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Ecosystem
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/45">
            A curated stack powering intelligent, privacy-first systems at production scale.
          </p>
        </motion.div>

        {/* Tech grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {techStack.map((tech, i) => {
            const c = categoryColors[tech.category] ?? categoryColors["Tools"];
            return (
              <motion.div key={tech.name}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.035, ease: [0.16, 1, 0.3, 1] as never }}
                whileHover={{ y: -4, scale: 1.04, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden rounded-xl border p-4 backdrop-blur-sm cursor-default"
                style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.018)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = c.border;
                  el.style.boxShadow = `0 0 24px ${c.glow}, 0 8px 32px rgba(0,0,0,0.3)`;
                  el.style.background = c.bg;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.boxShadow = "none";
                  el.style.background = "rgba(255,255,255,0.018)";
                }}
              >
                {/* Icon */}
                <div className="mb-3 text-2xl transition-transform duration-200 group-hover:scale-110">{tech.icon}</div>

                {/* Name */}
                <div className="font-mono text-xs font-medium leading-snug text-white/82 transition-colors group-hover:text-white">
                  {tech.name}
                </div>

                {/* Category tag */}
                <div className="mt-1.5 font-mono text-[8px] tracking-widest uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{ color: c.text }}>
                  {tech.category}
                </div>

                {/* Shimmer sweep */}
                <div className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AnimatedGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="h-full w-full"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(59,130,246,0.12) 1px, transparent 1px),
            radial-gradient(circle, rgba(124,58,237,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px, 120px 120px",
          opacity: 0.5,
        }}
      />
    </div>
  );
}
