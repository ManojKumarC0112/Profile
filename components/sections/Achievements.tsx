"use client";
import { useRef, useMemo } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { containerStyle } from "@/lib/styles";

const milestones = [
  {
    date: "April 2026",
    icon: "🏆",
    title: "2nd Place — Mini SIH Hackathon",
    body: "Competed against 80 teams with the Krishi Sakhi AI agriculture platform and secured 2nd place with an intelligent crop advisory system powered by machine learning.",
    badge: { label: "🚀 Mini SIH Finalist", color: "#f59e0b" },
    accent: "#f59e0b",
    highlight: true,
    metric: "80 Teams Competed",
  },
  {
    date: "May 2024",
    icon: "🏆",
    title: "3rd Place — Innovation Expo",
    body: "Smart Cane AI System ranked among the top projects out of 650 participating teams — combining IoT hardware with real-time AI inference to assist visually impaired individuals.",
    badge: { label: "🏆 Top 3 / 650 Teams", color: "#22d3ee" },
    accent: "#22d3ee",
    highlight: true,
    metric: "650 Teams Competed",
  },
  {
    date: "2024",
    icon: "📜",
    title: "Meta Backend Developer Certificate",
    body: "Completed the Meta Backend Developer Professional Certificate on Coursera covering APIs, Django, backend systems, databases, and REST architecture.",
    badge: { label: "📜 Meta Certified Backend Developer", color: "#a855f7" },
    accent: "#a855f7",
    highlight: false,
    metric: "Professional Certification",
  },
  {
    date: "2024",
    icon: "🔒",
    title: "Enterprise AI Systems Engineering",
    body: "Built advanced Zero-Trust RAG infrastructure and privacy-first AI systems from architecture to deployment.",
    badge: { label: "🔒 Zero-Trust AI Engineering", color: "#3b82f6" },
    accent: "#3b82f6",
    highlight: false,
    metric: "Production Deployed",
  },
  {
    date: "2024",
    icon: "🧠",
    title: "Zenith Intelligence Engine",
    body: "Developed a local-first AI productivity intelligence system using behavioural ML pipelines and intelligent automation.",
    badge: { label: "🧠 AI + Behavioural Intelligence", color: "#10b981" },
    accent: "#10b981",
    highlight: false,
    metric: "Offline-First System",
  },
];

const globalBadges = [
  { label: "🏆 Top 3 / 650 Teams", color: "#f59e0b" },
  { label: "🧠 AI + IoT Innovation", color: "#22d3ee" },
  { label: "⚡ Production-Grade AI Systems", color: "#3b82f6" },
  { label: "📜 Meta Certified Backend Developer", color: "#a855f7" },
  { label: "🚀 Mini SIH Finalist", color: "#10b981" },
  { label: "🔒 Zero-Trust AI Engineering", color: "#f97316" },
];

function NeuralDust() {
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-40">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white blur-[1px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Achievements() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      id="achievements"
      className="relative overflow-hidden py-32 md:py-64 bg-[#010204]"
    >
      {/* Subtle Cinematic Background Atmosphere */}
      <NeuralDust />
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div 
          className="absolute left-1/2 top-1/4 h-[1000px] w-[1200px] -translate-x-1/2 rounded-full opacity-[0.05] blur-[150px]"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent 60%)" }}
        />
        <div 
          className="absolute left-1/2 bottom-0 h-[800px] w-[1000px] -translate-x-1/2 rounded-full opacity-[0.03] blur-[120px]"
          style={{ background: "radial-gradient(circle, #f59e0b, transparent 60%)" }}
        />
      </div>

      <div className="relative z-10" style={containerStyle}>
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-4 opacity-70">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-zinc-500" />
            <span className="font-mono text-[10px] tracking-[0.5em] text-zinc-400 uppercase">Progression</span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-zinc-500" />
          </div>
          <h2 className="mb-6 text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl drop-shadow-2xl">
            Engineering{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #e2e8f0 0%, #64748b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Journey
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-400/90 md:text-lg">
            Milestones that shaped my evolution from student developer to AI systems engineer.
          </p>
        </motion.div>

        {/* ── Key Impact Metrics (Redesigned) ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mb-48 md:mb-64 mx-auto max-w-5xl relative z-20"
        >
          <div className="relative flex flex-wrap justify-center items-center gap-x-8 gap-y-4 rounded-3xl border border-white/[0.04] bg-white/[0.01] px-8 py-5 backdrop-blur-xl shadow-2xl shadow-black/50">
            {globalBadges.map((b, i) => {
              const emoji = b.label.split(' ')[0];
              const text = b.label.split(' ').slice(1).join(' ');
              return (
                <div key={b.label} className="flex items-center gap-5">
                  <span className="flex items-center gap-2.5 font-mono text-[11px] tracking-widest text-zinc-400">
                    <span className="text-sm opacity-80">{emoji}</span>
                    <span className="uppercase opacity-90">{text}</span>
                  </span>
                  {i !== globalBadges.length - 1 && i !== 2 && (
                    <div className="h-3 w-px bg-white/[0.06] hidden md:block" />
                  )}
                  {i === 2 && (
                    <div className="h-0 w-full basis-full block md:hidden" /> // Force wrap on mobile
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative mx-auto max-w-6xl">
          {/* Oversized Background Years */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:flex flex-col justify-between">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 0.03, scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute top-[2%] left-1/2 -translate-x-1/2 text-[22vw] font-bold text-white blur-[4px] select-none tracking-tighter"
            >
              2026
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 0.03, scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute top-[45%] left-1/2 -translate-x-1/2 text-[22vw] font-bold text-white blur-[4px] select-none tracking-tighter"
            >
              2024
            </motion.div>
          </div>

          {/* Static background line */}
          <div
            className="absolute left-[44px] top-4 bottom-4 w-[1px] md:left-1/2 md:-translate-x-1/2 z-10"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />

          {/* Animated growing line */}
          <div
            className="absolute left-[44px] top-4 w-[1px] overflow-hidden md:left-1/2 md:-translate-x-1/2 z-10"
            style={{ height: "100%" }}
          >
            <motion.div
              style={{ height: lineHeight }}
              className="w-full relative"
              initial={{ height: "0%" }}
            >
              <div
                className="absolute inset-0 w-full"
                style={{ 
                  background: "linear-gradient(to bottom, transparent, rgba(59,130,246,0.9) 20%, rgba(250,204,21,1) 80%, transparent)",
                  boxShadow: "0 0 16px rgba(59,130,246,0.6), 0 0 8px rgba(250,204,21,0.6)"
                }}
              />
            </motion.div>
          </div>

          {/* Items */}
          <div className="relative z-20 pt-16 md:pt-40 space-y-24 md:space-y-56">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <TimelineItem key={m.title} milestone={m} index={i} inView={inView} isLeft={isLeft} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  milestone, index, inView, isLeft,
}: {
  milestone: (typeof milestones)[0];
  index: number;
  inView: boolean;
  isLeft: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`relative w-full flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}
    >
      {/* ── Timeline Node ── */}
      <div className="absolute left-6 z-30 md:left-1/2 md:-translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 150, damping: 20 }}
          className="relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#03050a] backdrop-blur-md"
          style={{
            border: `1px solid ${milestone.accent}${milestone.highlight ? "90" : "40"}`,
            boxShadow: milestone.highlight ? `0 0 24px ${milestone.accent}40, inset 0 0 12px ${milestone.accent}20` : "none",
          }}
        >
          <span className="text-base md:text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">{milestone.icon}</span>
          
          {/* Inner static core glow */}
          {milestone.highlight && (
            <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${milestone.accent}20 0%, transparent 70%)` }} />
          )}

          {/* Subtle pulse ring 1 */}
          {milestone.highlight && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${milestone.accent}50` }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Subtle pulse ring 2 (delayed) */}
          {milestone.highlight && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${milestone.accent}30` }}
              animate={{ scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 3.5, delay: 1.75, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </motion.div>
      </div>

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -6, transition: { duration: 0.4, ease: "easeOut" } }}
        className="group relative ml-[88px] md:ml-0 w-[calc(100%-88px)] md:w-[calc(50%-64px)] overflow-hidden rounded-2xl border"
        style={{
          borderColor: milestone.highlight ? `${milestone.accent}30` : "rgba(255,255,255,0.06)",
          background: "linear-gradient(145deg, rgba(16,20,32,0.85) 0%, rgba(6,8,14,0.95) 100%)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 20px 40px -10px rgba(0,0,0,0.7), inset 0 1px 0 0 rgba(255,255,255,0.1), inset 0 0 40px 0 rgba(0,0,0,0.5)"
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = `${milestone.accent}50`;
          el.style.boxShadow = `0 30px 60px -15px rgba(0,0,0,0.8), 0 0 40px ${milestone.accent}15, inset 0 1px 0 0 rgba(255,255,255,0.15), inset 0 0 40px 0 rgba(0,0,0,0.5)`;
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = milestone.highlight ? `${milestone.accent}30` : "rgba(255,255,255,0.06)";
          el.style.boxShadow = "0 20px 40px -10px rgba(0,0,0,0.7), inset 0 1px 0 0 rgba(255,255,255,0.1), inset 0 0 40px 0 rgba(0,0,0,0.5)";
        }}
      >
        {/* Soft top edge lighting */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px] opacity-40 transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `linear-gradient(to right, transparent, ${milestone.accent}, transparent)` }}
        />
        
        {/* Soft inner gradient ambient glow */}
        <div 
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-10 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${milestone.accent}, transparent 60%)` }}
        />

        <div className="p-8 md:p-12 relative z-10">
          {/* Header Row: Date */}
          <div className="mb-8 flex items-center">
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-400 drop-shadow-sm">
              {milestone.date}
            </span>
          </div>

          {/* Title */}
          <h3 className="mb-5 text-xl md:text-[26px] font-medium tracking-tight text-white/95 drop-shadow-md leading-tight">
            {milestone.title}
          </h3>

          {/* Body */}
          <p className="mb-8 text-sm md:text-base leading-relaxed text-zinc-300/90 drop-shadow-sm">
            {milestone.body}
          </p>

          {/* Metric Footer */}
          <div className="flex items-center gap-3">
            <div 
              className="h-1.5 w-1.5 rounded-full" 
              style={{ 
                background: milestone.accent, 
                boxShadow: `0 0 10px ${milestone.accent}, 0 0 4px white` 
              }} 
            />
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase drop-shadow-sm">
              {milestone.metric}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
