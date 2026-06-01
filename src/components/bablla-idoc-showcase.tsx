"use client";

import { useLanguage } from "@/context/language-context";
import { ShieldCheck, Cpu, Waves, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export function BabllaIdocShowcase() {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isIndonesian = language === "ID";

  const copy = {
    badge: isIndonesian ? "Transformasi Digital" : "Digital Transformation",
    title: isIndonesian 
      ? "Grid Bablla: Pusat Operasi Terpadu (IDOC)" 
      : "The Bablla Grid: Integrated Operations Center (IDOC)",
    subtitle: isIndonesian
      ? "Sistem Saraf dari Grid Akuakultur Lombok"
      : "The Nervous System of the Lombok Aquaculture Grid",
    desc: isIndonesian
      ? "Menghubungkan klaster budidaya lepas pantai Lombok Selatan secara langsung dengan pusat pemantauan pengawasan kubah penyimpanan. Membuktikan integritas cadangan fisik mutiara untuk transparansi audit absolut."
      : "Seamlessly linking Lombok's offshore pearl aquaculture grids with centralized live telemetry and vault-custody assurance, anchoring digital provenance in verifiable physical operations.",
    cta: isIndonesian ? "Pelajari Kapabilitas IDOC" : "Explore IDOC Capability",
    sensorTitle: isIndonesian ? "Sensor Grid Aktif" : "Active Sensor Grid",
    sensorWave: isIndonesian ? "Amplitudo Gelombang" : "Wave Amplitude",
    sensorTemp: isIndonesian ? "Suhu Permukaan Laut" : "Sea Surface Temp",
    sensorStatus: isIndonesian ? "Keamanan Vault" : "Vault Custody",
    logTitle: isIndonesian ? "Log Audit Kubah Live" : "Live Vault Audit Log",
    verified: isIndonesian ? "TERVERIFIKASI" : "VERIFIED"
  };

  const miniLogs = [
    { time: "18:42:01", msg: isIndonesian ? "Koneksi grid Lombok Selatan stabil" : "Lombok South grid connection stable" },
    { time: "18:42:04", msg: isIndonesian ? "Sensor gelombang Grid-1A aktif" : "Wave Sensor [Grid-1A] active" },
    { time: "18:43:10", msg: isIndonesian ? "Vault Gate 02 status: AMAN" : "Vault Gate 02 status: SECURE" }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-primary text-white">
      {/* Background blur decor */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Narrative & CTA */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-secondary text-[10px] font-bold uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5" />
              <span>{copy.badge}</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-headline font-light tracking-widest uppercase leading-tight text-white">
                {copy.title}
              </h2>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-secondary/80">
                {copy.subtitle}
              </p>
            </div>

            <p className="text-lg text-primary-foreground/80 leading-relaxed font-light italic text-justify">
              {copy.desc}
            </p>

            <div className="pt-4">
              <Button asChild size="lg" variant="secondary" className="rounded-full px-8 py-6 h-auto text-sm gap-2 font-bold tracking-widest uppercase">
                <Link href="/projects/bablla-idoc">
                  {copy.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Visual Telemetry Mockup */}
          <div className="animate-fade-in [animation-delay:200ms]">
            <div className="rounded-[2.5rem] border border-white/15 bg-slate-950/80 p-8 backdrop-blur-md shadow-2xl space-y-6 font-mono text-[10px] text-emerald-400">
              
              {/* Telemetry Header */}
              <div className="flex justify-between border-b border-emerald-500/20 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white font-bold tracking-widest uppercase text-[10px]">GDP LOMBOK IDOC</span>
                </div>
                <span className="text-emerald-400/60 uppercase">NODE: ONLINE</span>
              </div>

              {/* Sensor stats grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 space-y-1">
                  <span className="text-white/50 block font-bold tracking-wider text-[9px] uppercase">{copy.sensorWave}</span>
                  <span className="text-base text-white font-light">1.15 m</span>
                </div>
                <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 space-y-1">
                  <span className="text-white/50 block font-bold tracking-wider text-[9px] uppercase">{copy.sensorTemp}</span>
                  <span className="text-base text-white font-light">28.2 °C</span>
                </div>
              </div>

              {/* Status display */}
              <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 flex justify-between items-center">
                <div>
                  <span className="text-white/50 block font-bold tracking-wider text-[9px] uppercase">{copy.sensorStatus}</span>
                  <span className="text-xs text-white">Vault Gate 02 - SECURE</span>
                </div>
                <span className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider">
                  {copy.verified}
                </span>
              </div>

              {/* Console stream log */}
              <div className="p-4 rounded-xl border border-emerald-500/10 bg-slate-900/90 space-y-2">
                <span className="text-white/50 block font-bold tracking-wider text-[9px] uppercase border-b border-white/5 pb-1">{copy.logTitle}</span>
                <div className="space-y-1 text-emerald-400/80">
                  {miniLogs.map((log, i) => (
                    <div key={i} className="flex justify-between gap-3 text-[9px]">
                      <span>{log.time} -- {log.msg}</span>
                      <span className="text-emerald-500/50">[OK]</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
