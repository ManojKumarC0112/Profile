"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/lib/data";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

const words = siteConfig.tagline.split(" ");
const subItems = siteConfig.subtagline.split(" • ");

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};
const word = {
  hidden: { opacity: 0, y: 80, filter: "blur(16px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as never } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 140% 90% at 50% 0%, rgba(8,15,40,1) 0%, #030303 65%)" }}
    >
      {/* 3D Canvas — scales slightly on scroll for depth */}
      <motion.div className="absolute inset-0 z-0" style={{ scale: bgScale }}>
        <HeroCanvas />
      </motion.div>

      {/* ── Atmospheric layers ── */}
      {/* Vignette — hard edges darkened */}
      <div className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(3,3,3,0.6) 70%, rgba(3,3,3,0.95) 100%)" }} />

      {/* Center bloom behind text */}
      <div className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "radial-gradient(ellipse 55% 40% at 50% 50%, rgba(30,58,138,0.12) 0%, transparent 70%)" }} />

      {/* Top fog */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[2] h-32"
        style={{ background: "linear-gradient(to bottom, rgba(3,3,3,0.7), transparent)" }} />

      {/* Bottom fade to next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[2] h-56"
        style={{ background: "linear-gradient(to bottom, transparent, #030303)" }} />

      {/* Left / right edge vignette */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-24"
        style={{ background: "linear-gradient(to right, rgba(3,3,3,0.5), transparent)" }} />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-24"
        style={{ background: "linear-gradient(to left, rgba(3,3,3,0.5), transparent)" }} />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 text-center"
        style={{
          y: contentY,
          opacity: contentOpacity,
          maxWidth: "980px",
          width: "100%",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "clamp(24px, 6vw, 80px)",
          paddingRight: "clamp(24px, 6vw, 80px)",
        }}
      >
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/70" />
          <span className="font-mono text-xs tracking-[0.35em] text-blue-400/80 uppercase">
            Manoj Kumar C — AI Systems Engineer
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400/70" />
        </motion.div>

        {/* Headline — word by word */}
        <motion.h1
          variants={container} initial="hidden" animate="visible"
          className="mb-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-5xl font-light leading-tight tracking-tight md:text-[4.5rem] lg:text-[5.5rem]"
        >
          {words.map((w, i) => (
            <motion.span key={i} variants={word} className="inline-block"
              style={i >= words.length - 3 ? {
                background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 45%, #38bdf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              } : { color: "rgba(255,255,255,0.95)" }}
            >{w}</motion.span>
          ))}
        </motion.h1>

        {/* Subheadline ticker */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 4.4, duration: 1.2 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
        >
          {subItems.map((item, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase md:text-[11px]">
                {item}
              </span>
              {i < subItems.length - 1 && (
                <span className="text-blue-500/30 text-sm">·</span>
              )}
            </span>
          ))}
        </motion.div>

        {/* Intro text */}
        <motion.p
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.7, duration: 0.9, ease: "easeOut" }}
          className="mx-auto mb-14 text-sm leading-relaxed text-white/45 md:text-base"
          style={{ maxWidth: "580px" }}
        >
          {siteConfig.intro}
        </motion.p>

        {/* CTA Buttons — premium magnetic style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 5.0, duration: 0.8 }}
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <MagneticButton label="Explore Projects" primary
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })} />
          <MagneticButton label="View Research"
            onClick={() => document.querySelector("#vision")?.scrollIntoView({ behavior: "smooth" })} />
          <MagneticButton label="Connect"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })} />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 5.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] tracking-[0.5em] text-white/25 uppercase">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <motion.div className="absolute top-0 left-0 right-0"
            style={{ height: "50%", background: "linear-gradient(to bottom, transparent, #60a5fa, transparent)" }}
            animate={{ y: ["0%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      </motion.div>
    </section>
  );
}

/* ── Premium Magnetic CTA Button ── */
function MagneticButton({ label, onClick, primary = false }: { label: string; onClick: () => void; primary?: boolean }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    if (glowRef.current) {
      const gx = ((e.clientX - rect.left) / rect.width) * 100;
      const gy = ((e.clientY - rect.top) / rect.height) * 100;
      glowRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(96,165,250,0.25), transparent 60%)`;
    }
  };
  const onMouseLeave = () => {
    if (btnRef.current) btnRef.current.style.transform = "";
    if (glowRef.current) glowRef.current.style.background = "transparent";
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative overflow-hidden rounded-full font-mono text-sm tracking-wider transition-all duration-300"
      style={{
        padding: "12px 32px",
        border: primary ? "1px solid rgba(96,165,250,0.5)" : "1px solid rgba(255,255,255,0.1)",
        color: primary ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
        transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, color 0.3s",
      }}
    >
      {/* Hover glow fill */}
      <div ref={glowRef} className="absolute inset-0 transition-all duration-200" />

      {/* Slide sweep */}
      {primary && (
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/10 transition-transform duration-600 group-hover:translate-x-0" />
      )}

      {/* Label */}
      <span className="relative z-10 flex items-center gap-2">
        {label}
        {primary && (
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        )}
      </span>

      {/* Bottom glow line */}
      {primary && (
        <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-500 group-hover:w-full" />
      )}
    </button>
  );
}
