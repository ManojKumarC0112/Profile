"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { containerStyle } from "@/lib/styles";

const exploringTags = [
  "Local-First AI", "RAG Optimization", "Intelligent Automation", 
  "AI Infrastructure", "Backend Systems", "Human-Centered AI", 
  "Privacy-First ML", "Scalable Architectures"
];

const metrics = [
  "🏆 3rd Place / 650 Teams",
  "🚀 2nd Place Mini SIH",
  "🔒 Zero-Trust RAG Systems",
  "📜 Meta Certified Backend Developer",
  "🧠 AI + IoT Engineering"
];

function NeuralDust() {
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 30 + 30,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-40">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-300 blur-[1px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, Math.random() * 100 - 50, 0],
            opacity: [0, 0.7, 0],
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

function NeuralCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <div ref={containerRef} className="relative w-full h-[650px] flex items-center justify-center [perspective:1400px]">
      <motion.div 
        style={{ rotateX, rotateY, y: yParallax, transformStyle: "preserve-3d" }}
        className="relative w-[540px] h-[540px] flex items-center justify-center"
      >
        {/* Deep Atmospheric Core Glow */}
        <div className="absolute w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute w-[220px] h-[220px] bg-purple-500/25 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute w-[80px] h-[80px] bg-white/20 rounded-full blur-[30px] animate-pulse" style={{ animationDelay: '0.5s' }} />

        {/* Ring 1 - Outer Holographic */}
        <motion.div 
          animate={{ rotateZ: 360, rotateX: [0, 15, 0] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute w-[500px] h-[500px] rounded-full border border-blue-400/20"
          style={{ borderStyle: "dashed" }}
        />

        {/* Ring 2 - Middle Neural */}
        <motion.div 
          animate={{ rotateZ: -360, rotateY: [0, 20, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute w-[360px] h-[360px] rounded-full border border-purple-400/30 shadow-[inset_0_0_30px_rgba(168,85,247,0.15)]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Orbiting nodes */}
          <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full shadow-[0_0_25px_rgba(255,255,255,1)]" />
          <div className="absolute bottom-0 left-1/2 w-2 h-2 -translate-x-1/2 translate-y-1/2 bg-blue-300 rounded-full shadow-[0_0_20px_rgba(147,197,253,0.9)]" />
          <div className="absolute top-1/2 left-0 w-2 h-2 -translate-y-1/2 -translate-x-1/2 bg-purple-300 rounded-full shadow-[0_0_20px_rgba(216,180,254,0.9)]" />
        </motion.div>

        {/* Ring 3 - Inner Structure */}
        <motion.div 
          animate={{ rotateZ: 360, scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[240px] h-[240px] rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.15)]"
        >
           {/* Inner Geometric Core */}
           <div className="w-[100px] h-[100px] border border-blue-400/40 rotate-45 flex items-center justify-center shadow-[inset_0_0_25px_rgba(59,130,246,0.3)]">
             <div className="w-[50px] h-[50px] border border-purple-400/50 bg-blue-500/10 backdrop-blur-xl" />
           </div>
        </motion.div>

        {/* Cinematic Connection Lines spanning outward */}
        <div className="absolute w-[140%] h-[1px] bg-gradient-to-r from-transparent via-blue-400/20 to-transparent rotate-45" />
        <div className="absolute w-[140%] h-[1px] bg-gradient-to-r from-transparent via-purple-400/20 to-transparent -rotate-45" />

        {/* Floating Data Panes - Enlarged & Polished */}
        <motion.div 
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-16 top-16 w-44 p-5 rounded-2xl border border-white/[0.08] bg-black/60 backdrop-blur-2xl shadow-2xl"
          style={{ transform: "translateZ(80px)" }}
        >
          <div className="h-1.5 w-1/2 bg-blue-400/70 rounded-full mb-4 shadow-[0_0_12px_rgba(96,165,250,0.6)]" />
          <div className="h-1.5 w-3/4 bg-white/30 rounded-full mb-3" />
          <div className="h-1.5 w-2/3 bg-white/30 rounded-full" />
        </motion.div>

        <motion.div 
          animate={{ y: [15, -15, 15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -left-12 bottom-24 w-36 p-5 rounded-2xl border border-white/[0.08] bg-black/60 backdrop-blur-2xl shadow-2xl"
          style={{ transform: "translateZ(100px)" }}
        >
          <div className="h-1.5 w-full bg-purple-400/70 rounded-full mb-4 shadow-[0_0_12px_rgba(192,132,252,0.6)]" />
          <div className="h-1.5 w-2/3 bg-white/30 rounded-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function WhoIAm() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section 
      ref={ref}
      id="who-i-am" 
      className="relative overflow-hidden py-32 md:py-48 bg-[#030408]"
    >
      {/* Background Atmosphere & Depth */}
      <NeuralDust />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
        
        {/* Unified Composition Bridge (Horizon Glow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[600px] bg-gradient-to-r from-transparent via-purple-600/5 to-blue-600/5 rounded-full blur-[160px] opacity-70" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -translate-y-1/2" />
      </div>

      {/* CENTERED CONTAINER */}
      <div className="relative z-10" style={containerStyle}>
        
        {/* BALANCED TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Side - Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col justify-center w-full max-w-[620px]"
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-[52px] font-light tracking-tight text-white mb-16 drop-shadow-xl leading-tight">
              Who I{" "}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                Am
              </span>
            </motion.h2>

            <div className="space-y-10">
              <motion.div variants={itemVariants} className="relative pl-8 border-l border-white/10">
                <div className="absolute left-0 top-0 w-[2px] h-1/3 bg-gradient-to-b from-blue-400 to-transparent shadow-[0_0_15px_rgba(96,165,250,0.8)]" />
                <p className="text-[17px] md:text-lg font-medium text-white/95 leading-[1.8] tracking-wide drop-shadow-sm">
                  I&apos;m Manoj Kumar C — an AI systems engineer and backend developer focused on building intelligent infrastructure, privacy-first AI systems, and real-world automation platforms.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="pl-8 border-l border-white/5">
                <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.8]">
                  I believe technology should solve meaningful real-world problems — not just demonstrate complexity.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="pl-8 border-l border-white/5">
                <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.8]">
                  From zero-trust AI infrastructure and behavioural intelligence systems to assistive IoT platforms and intelligent agriculture solutions, my work focuses on engineering systems that combine scalability, intelligence, and human-centered impact.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="pl-8 border-l border-white/5">
                <p className="text-[15px] md:text-[16px] text-zinc-300 leading-[1.8] italic opacity-90">
                  My long-term vision is to build intelligent systems that transform how humans interact with technology through thoughtful engineering, scalable infrastructure, and privacy-first machine intelligence.
                </p>
              </motion.div>
            </div>
            
            {/* Engineering Metadata */}
            <motion.div variants={itemVariants} className="mt-24 pt-12 border-t border-white/10">
              <h4 className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-8 flex items-center gap-4">
                <span className="w-6 h-px bg-blue-500/30"></span>
                Engineering Core
              </h4>
              <div className="flex flex-col gap-y-5">
                {metrics.map((metric, i) => {
                  const emoji = metric.split(' ')[0];
                  const text = metric.split(' ').slice(1).join(' ');
                  return (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-sm opacity-80">{emoji}</span>
                      <span className="font-mono text-[11px] tracking-widest text-zinc-400 uppercase">{text}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Currently Exploring */}
            <motion.div variants={itemVariants} className="mt-16">
              <h4 className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-6 flex items-center gap-4">
                <span className="w-6 h-px bg-purple-500/30"></span>
                Currently Exploring
              </h4>
              <div className="flex flex-wrap gap-3">
                {exploringTags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-5 py-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] font-mono text-[10px] tracking-widest text-zinc-300 backdrop-blur-lg shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:bg-white/[0.05] hover:border-white/15 hover:text-white hover:-translate-y-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

          </motion.div>

          {/* Right Side - Neural Core (Unified Positioning) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="relative lg:-translate-x-6 w-full flex items-center justify-center min-h-[650px]"
          >
             <NeuralCore />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
