"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const GOLD = "#D4AF37";
const EMERALD = "#0A261D";

function useCountUp(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(elapsed * target));
      if (elapsed < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [progressStarted, setProgressStarted] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const progress = useCountUp(92, 1600, progressStarted);

  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setProgressStarted(true); },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{
        background: `radial-gradient(ellipse at 60% 0%, #0d3326 0%, ${EMERALD} 45%, #050f0b 100%)`,
        color: "#f0f0f0",
      }}
    >
      {/* ── Header ── */}
      <header className="w-full flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0"
            style={{ border: `1.5px solid ${GOLD}55` }}
          >
            <Image
              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg"
              alt="GDP Pearl"
              width={32}
              height={32}
              className="object-cover w-full h-full"
            />
          </div>
          <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: GOLD }}>
            GDP Pearl
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-8">
          {["Our Vision", "Investor Relations", "Contact"].map((item) => (
            <span
              key={item}
              className="text-xs font-light tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors cursor-pointer"
            >
              {item}
            </span>
          ))}
        </nav>

        <a
          href="mailto:partnership@gdppearl.com"
          className="hidden sm:inline-flex items-center px-5 py-2 text-xs font-bold tracking-widest uppercase transition-all"
          style={{ border: `1px solid ${GOLD}`, color: GOLD, borderRadius: 2 }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = GOLD;
            (e.currentTarget as HTMLElement).style.color = EMERALD;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.color = GOLD;
          }}
        >
          Notify Me
        </a>
      </header>

      {/* ── Hero ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        {/* Logo */}
        <div className="relative mb-10 animate-[fade-in_0.8s_ease-out_forwards]">
          <div className="absolute -inset-6 rounded-full" style={{ border: `1px solid ${GOLD}15` }} />
          <div className="absolute -inset-12 rounded-full" style={{ border: `1px solid ${GOLD}08` }} />
          <div
            className="w-28 h-28 rounded-full overflow-hidden relative z-10"
            style={{ border: `2px solid ${GOLD}`, boxShadow: `0 0 60px ${GOLD}20` }}
          >
            <Image
              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg"
              alt="Genesis Digital Pearl"
              width={112}
              height={112}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        <div
          className="mb-3 text-xs tracking-[0.4em] uppercase font-light animate-[fade-in_0.8s_ease-out_0.2s_forwards] opacity-0"
          style={{ color: `${GOLD}99` }}
        >
          Excellence Reimagined
        </div>
        <div
          className="text-[10px] tracking-[0.5em] uppercase font-bold animate-[fade-in_0.8s_ease-out_0.3s_forwards] opacity-0"
          style={{ color: `${GOLD}60` }}
        >
          Genesis &nbsp;|&nbsp; Digital &nbsp;|&nbsp; Pearl
        </div>

        <h1
          className="mt-8 text-4xl sm:text-5xl md:text-6xl font-light leading-tight max-w-3xl animate-[fade-in_0.8s_ease-out_0.5s_forwards] opacity-0"
          style={{ color: GOLD }}
        >
          Something Exceptional<br />
          <span className="text-white/90">is Coming Soon</span>
        </h1>

        <p className="mt-6 text-sm sm:text-base font-light leading-relaxed max-w-xl text-white/50 animate-[fade-in_0.8s_ease-out_0.7s_forwards] opacity-0">
          Building the future of digital pearl identity, provenance, and premium
          asset commerce. Join the inner circle for exclusive early access.
        </p>

        {/* Waitlist */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full max-w-md flex flex-col sm:flex-row gap-3 animate-[fade-in_0.8s_ease-out_0.9s_forwards] opacity-0"
        >
          {!submitted ? (
            <>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 text-sm font-light bg-white/5 border text-white placeholder-white/30 outline-none focus:border-amber-400/60 transition-colors"
                style={{ borderColor: `${GOLD}30`, borderRadius: 2 }}
              />
              <button
                type="submit"
                className="px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-opacity whitespace-nowrap hover:opacity-85"
                style={{ background: GOLD, color: EMERALD, borderRadius: 2 }}
              >
                Request Early Access
              </button>
            </>
          ) : (
            <div
              className="w-full py-3.5 text-sm font-light tracking-widest text-center"
              style={{ border: `1px solid ${GOLD}30`, color: GOLD, borderRadius: 2 }}
            >
              ✓ &nbsp; You&apos;re on the list. We&apos;ll be in touch.
            </div>
          )}
        </form>

        {/* Social proof */}
        <div className="mt-5 flex items-center gap-3 text-xs font-light text-white/30 animate-[fade-in_0.8s_ease-out_1.1s_forwards] opacity-0">
          <div className="flex -space-x-1.5">
            {["#1a4a36", "#1e5240", "#163d2d"].map((bg, i) => (
              <div key={i} className="w-6 h-6 rounded-full" style={{ background: bg, border: `1px solid ${GOLD}30` }} />
            ))}
          </div>
          <span>Join 500+ investors awaiting early access</span>
        </div>
      </main>

      {/* ── Feature cards ── */}
      <section className="px-6 pb-20 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: "◈",
              title: "Digital Provenance",
              desc: "Every pearl carries an immutable digital identity — traced from ocean harvest to ownership, verified on-chain.",
            },
            {
              icon: "⬡",
              title: "Secure by Design",
              desc: "Enterprise-grade protocols ensure your digital assets remain private, authenticated, and tamper-proof.",
            },
            {
              icon: "◆",
              title: "Premium Asset Intelligence",
              desc: "A digital environment engineered for high-value asset management, seamless portfolio oversight, and executive clarity.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="p-7 flex flex-col gap-4 transition-[border-color] hover:border-amber-400/20"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 4,
              }}
            >
              <span style={{ color: GOLD, fontSize: 22 }}>{card.icon}</span>
              <h3 className="text-sm font-bold tracking-widest uppercase" style={{ color: GOLD }}>
                {card.title}
              </h3>
              <p className="text-xs font-light leading-relaxed text-white/45">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Progress card ── */}
      <section className="px-6 pb-20 max-w-5xl mx-auto w-full">
        <div
          ref={progressRef}
          className="p-10 flex flex-col items-center gap-6 text-center"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 4,
          }}
        >
          <div
            className="px-5 py-1.5 text-[10px] font-bold tracking-[0.3em] uppercase"
            style={{ background: `${GOLD}15`, color: GOLD, border: `1px solid ${GOLD}30`, borderRadius: 2 }}
          >
            In Progress
          </div>

          <div className="text-7xl font-light tabular-nums" style={{ color: GOLD }}>
            {progress}<span className="text-3xl">%</span>
          </div>

          <div className="text-xs font-bold tracking-[0.4em] uppercase text-white/40">
            Launch Readiness
          </div>

          <div className="w-full max-w-sm h-1 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-1000 ease-out"
              style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${GOLD}88, ${GOLD})` }}
            />
          </div>

          <p className="text-xs font-light text-white/30 max-w-xs">
            Platform infrastructure, provenance engine, and investor portal nearing production readiness.
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t px-6 py-16 text-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <h2 className="text-lg font-light tracking-widest uppercase text-white/70 mb-2">
          Questions? Get in touch.
        </h2>
        <p className="text-xs font-light text-white/35 mb-8 max-w-sm mx-auto">
          While we build the future, our team remains available for current partnerships and investor relations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="mailto:partnership@gdppearl.com"
            className="text-xs font-light tracking-widest hover:text-white/80 transition-colors flex items-center gap-2"
            style={{ color: `${GOLD}80` }}
          >
            ✉ partnership@gdppearl.com
          </a>
          <span className="hidden sm:block text-white/10">|</span>
          <span className="text-xs font-light tracking-widest flex items-center gap-2" style={{ color: `${GOLD}80` }}>
            ◉ gdppearl.com
          </span>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-light text-white/20 max-w-5xl mx-auto border-t"
          style={{ borderColor: "rgba(255,255,255,0.04)" }}
        >
          <span className="font-bold tracking-[0.4em] uppercase" style={{ color: `${GOLD}40` }}>
            GDP Pearl
          </span>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "LinkedIn"].map((l) => (
              <span key={l} className="hover:text-white/50 cursor-pointer transition-colors uppercase tracking-wider">
                {l}
              </span>
            ))}
          </div>
          <span>© 2026 Genesis Digital Pearl. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
