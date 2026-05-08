"use client";
import { useRef, useMemo } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { visionStatements } from "@/lib/data";
import { containerStyle } from "@/lib/styles";

export default function Vision() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const gradientX = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={ref} id="vision" className="relative overflow-hidden py-40 md:py-72"
      style={{ background: "#030303" }}>

      {/* Animated background gradient */}
      <motion.div className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(59,130,246,0.05) 0%, transparent 70%)" }}
        animate={{ opacity: inView ? [0.5, 1, 0.5] : 0.5 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />

      {/* Moving ambient particles */}
      <FloatingParticles />

      {/* Neural grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `linear-gradient(rgba(168,85,247,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.6) 1px, transparent 1px)`, backgroundSize: "120px 120px" }} />

      {/* Glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
      <div className="pointer-events-none absolute bottom-1/3 right-1/4 h-[600px] w-[600px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div className="relative z-10" style={containerStyle}>
        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-14 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-400/60" />
          <span className="font-mono text-xs tracking-[0.4em] text-purple-400/65 uppercase">The Vision</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-400/60" />
        </motion.div>

        {/* Parallax headline */}
        <motion.div style={{ y }} className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, filter: "blur(20px)" }} animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
            className="text-center text-5xl font-thin leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
            style={{ background: "linear-gradient(135deg, #ffffff 0%, #93c5fd 35%, #c084fc 65%, #38bdf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Building the future
            <br />
            <span className="opacity-75">of intelligent systems</span>
          </motion.h2>
        </motion.div>

        {/* Vision cards — staggered text reveal */}
        <div className="mb-20 grid gap-4 md:grid-cols-2">
          {visionStatements.map((statement, i) => (
            <motion.div key={statement}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] as never }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-purple-400/25 cursor-default"
              style={{ background: "rgba(255,255,255,0.015)" }}>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.06), transparent)" }} />
              {/* Animated left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "linear-gradient(to bottom, transparent, #a855f7, transparent)" }} />
              <p className="relative z-10 text-base font-light leading-relaxed text-white/62 transition-colors group-hover:text-white/85">
                {statement}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Vision paragraphs */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
          className="mx-auto text-center" style={{ maxWidth: "680px" }}>
          <p className="text-base leading-relaxed text-white/47 md:text-lg">
            The future I&apos;m building toward is one where AI amplifies human potential without
            compromising privacy, where intelligent infrastructure operates at the edges of
            possibility, and where the systems we create outlast the moment they&apos;re built for.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-white/28">
            Not AI for the sake of AI. Intelligent systems that solve the problems that matter —
            healthcare, agriculture, accessibility, security — with mathematical precision and human
            empathy at their core.
          </p>
        </motion.div>

        {/* Decorative animated separator */}
        <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
          className="mt-24 mx-auto h-px origin-center"
          style={{ maxWidth: "400px", background: "linear-gradient(to right, transparent, #7c3aed, #3b82f6, transparent)" }} />
      </div>
    </section>
  );
}

function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 4,
    })), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div key={p.id}
          className="absolute rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, background: p.id % 3 === 0 ? "rgba(96,165,250,0.5)" : p.id % 3 === 1 ? "rgba(192,132,252,0.5)" : "rgba(56,189,248,0.4)" }}
          animate={{ y: [0, -30, 0], opacity: [0, 0.8, 0], x: [0, (Math.random() - 0.5) * 20, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
