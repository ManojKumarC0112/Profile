"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    // Counter animation
    const counterObj = { val: 0 };
    tl.to(counterObj, {
      val: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = Math.round(counterObj.val).toString().padStart(3, "0");
        }
        if (progressRef.current) {
          progressRef.current.style.width = `${counterObj.val}%`;
        }
      },
    });

    // Grid flash
    tl.to(gridRef.current, { opacity: 0.15, duration: 0.4 }, 0.3)
      .to(gridRef.current, { opacity: 0.05, duration: 0.4 }, 1.2)
      .to(gridRef.current, { opacity: 0.2, duration: 0.3 }, 1.8)
      .to(gridRef.current, { opacity: 0, duration: 0.4 }, 2.4);

    // Text stagger
    tl.from(".loader-line", {
      y: 20,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: "power3.out",
    }, 0.2);

    return () => {
      tl.kill();
    };
  }, [mounted, onComplete]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
      style={{ background: "#030303" }}
    >
      {/* Grid background */}
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(59,130,246,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo / Brand */}
        <div className="loader-line flex items-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400" />
          <span className="font-mono text-xs tracking-[0.4em] text-blue-400/80 uppercase">
            System Initializing
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400" />
        </div>

        {/* Main counter */}
        <div className="loader-line text-center">
          <span
            ref={counterRef}
            className="font-mono text-8xl font-thin tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #3b82f6 50%, #a855f7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            000
          </span>
        </div>

        {/* Progress bar */}
        <div className="loader-line h-px w-64 overflow-hidden rounded-full bg-white/10">
          <div
            ref={progressRef}
            className="h-full rounded-full transition-none"
            style={{
              width: "0%",
              background: "linear-gradient(90deg, #3b82f6, #a855f7)",
              boxShadow: "0 0 10px rgba(59,130,246,0.8)",
            }}
          />
        </div>

        {/* System lines */}
        <div className="loader-line flex flex-col items-center gap-1">
          <p className="font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase">
            MK.C // AI Systems Portfolio
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/20 uppercase">
            Loading experience modules...
          </p>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute left-6 top-6 h-8 w-8 border-l border-t border-blue-400/30" />
      <div className="absolute right-6 top-6 h-8 w-8 border-r border-t border-blue-400/30" />
      <div className="absolute bottom-6 left-6 h-8 w-8 border-b border-l border-blue-400/30" />
      <div className="absolute bottom-6 right-6 h-8 w-8 border-b border-r border-blue-400/30" />
    </div>
  );
}
