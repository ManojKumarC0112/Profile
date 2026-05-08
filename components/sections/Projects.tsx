"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import { containerStyle } from "@/lib/styles";

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="projects" className="relative overflow-hidden py-32 md:py-48"
      style={{ background: "linear-gradient(to bottom, #030303, #04080f, #030303)" }}>
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(59,130,246,0.03) 0%, transparent 70%)" }} />

      <div className="relative z-10" style={containerStyle}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }} className="mb-24 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="font-mono text-xs tracking-[0.3em] text-cyan-400/60 uppercase">Engineering Showcase</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400/60" />
          </div>
          <h2 className="text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Featured{" "}
            <span style={{ background: "linear-gradient(135deg, #22d3ee, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Systems
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/45">
            Production-grade AI systems built from architecture to deployment.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, inView }: {
  project: (typeof projects)[0]; index: number; inView: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] as never }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.07]"
      style={{ background: "rgba(5,10,25,0.8)", backdropFilter: "blur(12px)" }}
    >
      {/* Animated border glow on hover */}
      <motion.div className="pointer-events-none absolute inset-0 rounded-3xl"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        style={{ boxShadow: `0 0 80px ${project.glowColor}, inset 0 0 80px ${project.glowColor}` }} />

      {/* Top accent line */}
      <motion.div className="absolute top-0 left-0 right-0 h-px"
        animate={{ opacity: hovered ? 1 : 0.3 }}
        style={{ background: `linear-gradient(to right, transparent, ${project.accentColor}, transparent)` }} />

      {/* ── Two-column layout ── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5">

        {/* ── LEFT: Project info (3/5) ── */}
        <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-3">
          <div>
            {/* Number */}
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <span className="font-mono text-6xl font-thin leading-none"
                  style={{ color: project.accentColor, opacity: 0.15 }}>
                  {project.number}
                </span>
                {project.badge && (
                  <span className="mt-1 rounded-full border border-yellow-400/30 bg-yellow-400/8 px-3 py-1 font-mono text-[10px] tracking-wider text-yellow-300">
                    {project.badge}
                  </span>
                )}
              </div>
              {/* Live indicator */}
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full" style={{ background: project.accentColor, boxShadow: `0 0 6px ${project.accentColor}` }}>
                </div>
                <span className="font-mono text-[9px] tracking-widest text-white/30 uppercase">Production</span>
              </div>
            </div>

            <h3 className="mb-1 text-2xl font-light leading-snug text-white md:text-3xl lg:text-4xl">
              {project.title}
            </h3>
            <p className="mb-5 font-mono text-[11px] tracking-[0.3em] uppercase"
              style={{ color: project.accentColor, opacity: 0.75 }}>
              {project.subtitle}
            </p>
            <p className="mb-5 border-l-2 pl-4 text-sm italic leading-relaxed"
              style={{ borderColor: `${project.accentColor}45`, color: "rgba(255,255,255,0.62)", lineHeight: 1.75 }}>
              &ldquo;{project.tagline}&rdquo;
            </p>
            <p className="mb-8 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.8 }}>{project.description}</p>

            {/* Tech badges */}
            <div className="mb-8 flex flex-wrap gap-2">
              {project.tech.map((t, ti) => (
                <motion.span key={t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 + ti * 0.05 + 0.5, duration: 0.4 }}
                  className="rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase"
                  style={{ borderColor: `${project.accentColor}35`, color: project.accentColor, background: `${project.accentColor}08` }}>
                  {t}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="group/btn flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-xs tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderColor: `${project.accentColor}40`, color: project.accentColor, background: `${project.accentColor}08` }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = project.accentColor; e.currentTarget.style.background = `${project.accentColor}18`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${project.accentColor}40`; e.currentTarget.style.background = `${project.accentColor}08`; }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                View Repository
                <span className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
              </a>
            )}
            <button onClick={() => setExpanded(!expanded)}
              className="group/btn flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-xs tracking-wider text-white/40 transition-all duration-300 hover:border-white/25 hover:text-white/70">
              {expanded ? "Hide Details" : "Architecture"}
              <span className="transition-transform duration-300 inline-block"
                style={{ transform: expanded ? "rotate(45deg)" : "rotate(0)" }}>+</span>
            </button>
          </div>
        </div>

        {/* ── RIGHT: Futuristic mockup (2/5) ── */}
        <div className="relative overflow-hidden border-t border-white/[0.05] lg:col-span-2 lg:border-l lg:border-t-0">
          <div className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${project.accentColor}06 0%, transparent 60%)` }} />
          <div className="relative z-10 flex h-full flex-col justify-between p-8">
            {/* Feature list */}
            <div>
              <p className="mb-5 font-mono text-[9px] tracking-[0.35em] uppercase"
                style={{ color: project.accentColor, opacity: 0.6 }}>
                Core Systems
              </p>
              <ul className="space-y-2.5">
                {project.features.map((feature, fi) => (
                  <motion.li key={feature}
                    initial={{ opacity: 0, x: 16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 + fi * 0.055 + 0.5, duration: 0.45, ease: "easeOut" }}
                    className="flex items-center gap-3">
                    <span className="h-px flex-1 opacity-25" style={{ background: project.accentColor }} />
                    <span className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Futuristic system visualisation */}
            <ProjectMockup type={project.mockupType} color={project.accentColor} inView={inView} delay={index * 0.1} />
          </div>
        </div>
      </div>

      {/* Expandable architecture note */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/[0.05]"
          >
            <div className="p-8 md:p-10">
              <div className="grid gap-6 md:grid-cols-3">
                {["Architecture", "Security Model", "Engineering Approach"].map((label, i) => (
                  <div key={label}>
                    <p className="mb-2 font-mono text-[9px] tracking-widest uppercase"
                      style={{ color: project.accentColor, opacity: 0.65 }}>{label}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.58)", lineHeight: 1.75 }}>
                      {i === 0 && "Microservices architecture with clearly defined boundaries. Each component is independently deployable and horizontally scalable."}
                      {i === 1 && "Zero-trust principle applied at every layer. No implicit trust, every request authenticated, authorized, and audited."}
                      {i === 2 && "Production-first engineering mindset. Built for real-world conditions: failure handling, observability, and graceful degradation."}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── CSS-based futuristic system visualizations ── */
function ProjectMockup({ type, color, inView, delay }: {
  type: "rag" | "zenith" | "smartcane" | "krishi";
  color: string;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: delay + 0.6, ease: "easeOut" }}
      className="relative mt-6 overflow-hidden rounded-xl border"
      style={{
        borderColor: `${color}20`,
        background: `rgba(0,0,0,0.4)`,
        height: "140px",
      }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b" style={{ borderColor: `${color}15` }}>
        <div className="h-1.5 w-1.5 rounded-full opacity-60" style={{ background: "#ef4444" }} />
        <div className="h-1.5 w-1.5 rounded-full opacity-60" style={{ background: "#f59e0b" }} />
        <div className="h-1.5 w-1.5 rounded-full opacity-60" style={{ background: "#10b981" }} />
        <span className="ml-2 font-mono text-[9px] tracking-widest text-white/20 uppercase">
          {type === "rag" && "secure-rag-v2.1 // active"}
          {type === "zenith" && "zenith-core // local"}
          {type === "smartcane" && "cane-os // iot"}
          {type === "krishi" && "krishi-ai // online"}
        </span>
        <div className="ml-auto h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: color }} />
      </div>

      {/* Mockup body */}
      <div className="p-3">
        {type === "rag" && <RAGMockup color={color} />}
        {type === "zenith" && <ZenithMockup color={color} />}
        {type === "smartcane" && <SmartCaneMockup color={color} />}
        {type === "krishi" && <KrishiMockup color={color} />}
      </div>
    </motion.div>
  );
}

function RAGMockup({ color }: { color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex gap-2">
        <div className="flex-1 rounded px-2 py-1 font-mono text-[8px] text-white/40" style={{ background: `${color}10`, borderLeft: `2px solid ${color}50` }}>
          QUERY → Vector Search → [CLEARANCE: L3]
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {["FastAPI", "ChromaDB", "Qwen2"].map((s, i) => (
          <div key={s} className="rounded px-1.5 py-1 text-center font-mono text-[7px]" style={{ background: `${color}${i === 1 ? "20" : "08"}`, color: i === 1 ? color : "rgba(255,255,255,0.3)" }}>
            {s}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${color}60, transparent)` }} />
        <span className="font-mono text-[7px] text-white/20">PII SANITIZED • ZERO-TRUST</span>
      </div>
    </div>
  );
}

function ZenithMockup({ color }: { color: string }) {
  const bars = [65, 82, 45, 91, 58, 74];
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-1 h-10">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${color}${i === 3 ? "90" : "30"}` }} />
        ))}
      </div>
      <div className="flex justify-between font-mono text-[7px] text-white/25">
        <span>BEHAVIOUR MODEL</span><span>UCB1 BANDIT</span><span>ACTIVE</span>
      </div>
    </div>
  );
}

function SmartCaneMockup({ color }: { color: string }) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-1.5">
        {[{ l: "OBSTACLE", v: "CLEAR", ok: true }, { l: "GPS", v: "LOCKED", ok: true },
          { l: "VOICE AI", v: "READY", ok: true }, { l: "BATTERY", v: "87%", ok: true }].map((item) => (
          <div key={item.l} className="rounded px-2 py-1 flex justify-between items-center" style={{ background: "rgba(255,255,255,0.03)" }}>
            <span className="font-mono text-[7px] text-white/30">{item.l}</span>
            <span className="font-mono text-[7px]" style={{ color: item.ok ? color : "#ef4444" }}>{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KrishiMockup({ color }: { color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="flex-1 rounded px-2 py-1.5" style={{ background: `${color}10` }}>
          <p className="font-mono text-[7px] text-white/35">CROP HEALTH INDEX</p>
          <p className="font-mono text-sm font-light mt-0.5" style={{ color }}>94.2%</p>
        </div>
        <div className="flex-1 rounded px-2 py-1.5" style={{ background: "rgba(255,255,255,0.03)" }}>
          <p className="font-mono text-[7px] text-white/35">ADVISORY</p>
          <p className="font-mono text-[8px] mt-0.5 text-white/60">AI ACTIVE</p>
        </div>
      </div>
      <div className="h-px w-full" style={{ background: `linear-gradient(to right, transparent, ${color}50, transparent)` }} />
    </div>
  );
}
