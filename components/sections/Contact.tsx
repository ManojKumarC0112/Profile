"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { containerStyle } from "@/lib/styles";

const contactLinks = [
  {
    label: "Email",
    value: siteConfig.email,
    displayValue: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    description: "Direct line for collaboration and opportunities",
    color: "#60a5fa",
    accentColor: "#3b82f6",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/manoj-kumar-c",
    displayValue: "manoj-kumar-c-9164a3338",
    href: siteConfig.linkedin,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    description: "Professional network and career updates",
    color: "#c084fc",
    accentColor: "#a855f7",
  },
  {
    label: "GitHub",
    value: "ManojKumarC0112",
    displayValue: "ManojKumarC0112",
    href: siteConfig.github,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    description: "Open source systems and project repositories",
    color: "#67e8f9",
    accentColor: "#22d3ee",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="contact"
      className="relative overflow-hidden py-40 md:py-72"
      style={{ background: "linear-gradient(to bottom, #030303, #020510 50%, #030303)" }}
    >
      {/* Pulse rings atmosphere */}
      <PulseRings />

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 opacity-[0.05] blur-3xl"
        style={{ background: "radial-gradient(ellipse, #1d4ed8, transparent)" }}
      />

      <div className="relative z-10" style={containerStyle}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-24 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/55" />
            <span className="font-mono text-xs tracking-[0.35em] text-blue-400/60 uppercase">Initiate Contact</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400/55" />
          </div>
          <h2 className="mb-5 text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Let&apos;s Build the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Future
            </span>{" "}
            Together
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
            Open to collaboration, research partnerships, and ambitious engineering opportunities.
          </p>
        </motion.div>

        {/* Connection node visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="mb-16 flex justify-center"
        >
          <div className="relative">
            <div
              className="relative h-14 w-14 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(59,130,246,0.25), rgba(59,130,246,0.05))",
                border: "1px solid rgba(59,130,246,0.35)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full animate-ping opacity-15"
                style={{ background: "rgba(59,130,246,0.4)" }}
              />
              <div
                className="absolute inset-3 rounded-full"
                style={{
                  background: "radial-gradient(circle, #3b82f6, #1d4ed8)",
                  boxShadow: "0 0 20px rgba(59,130,246,0.5)",
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Contact cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.13, ease: [0.16, 1, 0.3, 1] as never }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-2xl border"
              style={{
                borderColor: "rgba(255,255,255,0.1)",
                background: "rgba(8,14,32,0.85)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = `${link.accentColor}55`;
                el.style.boxShadow = `0 20px 60px ${link.accentColor}20, 0 4px 24px rgba(0,0,0,0.3)`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,255,255,0.1)";
                el.style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)";
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[1.5px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `linear-gradient(to right, transparent, ${link.color}, transparent)` }}
              />

              {/* Hover glow bg */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(ellipse at top left, ${link.accentColor}0a, transparent 60%)` }}
              />

              <div className="relative z-10 p-8">
                {/* Icon */}
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105"
                  style={{
                    borderColor: `${link.accentColor}35`,
                    color: link.color,
                    background: `${link.accentColor}12`,
                  }}
                >
                  {link.icon}
                </div>

                {/* Label */}
                <p
                  className="mb-2 font-mono text-[10px] tracking-[0.3em] uppercase"
                  style={{ color: "rgba(255,255,255,0.40)" }}
                >
                  {link.label}
                </p>

                {/* Value — HIGH CONTRAST */}
                <p
                  className="mb-3 text-sm font-medium leading-snug transition-colors duration-300 group-hover:text-white"
                  style={{ color: "rgba(255,255,255,0.88)", wordBreak: "break-all" }}
                >
                  {link.displayValue}
                </p>

                {/* Description — readable */}
                <p className="mb-6 text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.52)", lineHeight: 1.7 }}>
                  {link.description}
                </p>

                {/* CTA reveal */}
                <div
                  className="flex items-center gap-2 font-mono text-xs opacity-0 transition-all duration-300 group-hover:gap-3 group-hover:opacity-100"
                  style={{ color: link.color }}
                >
                  <span>Open</span>
                  <span>→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Cinematic final signature */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.8 }}
          className="mt-36 text-center"
        >
          <p
            className="mb-2 text-2xl font-thin tracking-tight md:text-3xl"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(96,165,250,0.65), rgba(192,132,252,0.55))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Building the Future of Intelligent Systems
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.1))" }} />
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase" style={{ color: "rgba(255,255,255,0.20)" }}>
              Manoj Kumar C — {new Date().getFullYear()}
            </p>
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, rgba(255,255,255,0.1))" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PulseRings() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      {[300, 500, 700, 900].map((size, i) => (
        <motion.div
          key={size}
          className="absolute rounded-full border"
          style={{
            width: size,
            height: size,
            top: -size / 2,
            left: -size / 2,
            borderColor: "rgba(59,130,246,0.04)",
          }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 4 + i, delay: i * 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
