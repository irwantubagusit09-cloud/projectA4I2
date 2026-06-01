"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { ShieldCheck, Cpu, Waves, Database, Compass, Eye, TrendingUp, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function BabllaIdocClient() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = t.projectDetails.babllaIdoc;

  const diagnosticLogs = [
    { time: "18:42:01", msg: data.systemAuditLogs[0], status: "ok" },
    { time: "18:42:04", msg: data.systemAuditLogs[1], status: "ok" },
    { time: "18:42:15", msg: data.systemAuditLogs[2], status: "ok" },
    { time: "18:43:10", msg: data.systemAuditLogs[3], status: "ok" },
    { time: "18:43:12", msg: data.systemAuditLogs[4], status: "ok" }
  ];

  return (
    <main className="min-h-screen bg-background relative">
      <Navbar />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-border bg-primary text-white">
        <div className="absolute inset-0 z-0 opacity-15">
          <Image 
            src="/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg" 
            alt="Lombok Maritime Grid" 
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-primary/95 z-0" />
        
        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-secondary text-[10px] font-bold uppercase tracking-[0.3em] mx-auto">
            <span>{data.badge}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-headline font-light tracking-widest uppercase leading-tight">
            {data.title}
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide italic text-primary-foreground/90 max-w-2xl mx-auto">
            {data.heroDescription}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl space-y-20">
          
          {/* Back Button */}
          <div className="flex justify-start">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/projects">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.common.back}
              </Link>
            </Button>
          </div>
          
          {/* Executive Summary */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16 mt-0">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.overviewBadge}</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">{data.overviewTitle}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed text-justify">
              <p>
                {data.overviewNarrative1}
              </p>
              <p>
                {data.overviewNarrative2}
              </p>
            </div>
          </div>

          {/* Business Challenge */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.riskBadge}</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">{data.riskTitle}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 text-muted-foreground font-light text-sm">
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">{data.challenges.c1Title}</h4>
                <p className="leading-relaxed">{data.challenges.c1Desc}</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">{data.challenges.c2Title}</h4>
                <p className="leading-relaxed">{data.challenges.c2Desc}</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">{data.challenges.c3Title}</h4>
                <p className="leading-relaxed">{data.challenges.c3Desc}</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">{data.challenges.c4Title}</h4>
                <p className="leading-relaxed">{data.challenges.c4Desc}</p>
              </div>
            </div>
          </div>

          {/* Strategic Vision */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.visionBadge}</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">{data.visionTitle}</h2>
            </div>
            <div className="bg-primary text-white rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl space-y-6">
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl md:text-2xl font-light uppercase tracking-widest text-secondary">
                "{data.visionQuoteTitle}"
              </h3>
              <p className="text-base md:text-lg leading-relaxed font-light italic text-primary-foreground/90">
                {data.visionQuote}
              </p>
            </div>
          </div>

          {/* Mockup Dashboard wireframe */}
          <div className="space-y-6 border-b border-primary/10 pb-16">
            <div className="text-center space-y-2">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.systemBadge}</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">{data.systemTitle}</h2>
              <p className="text-muted-foreground font-light text-sm italic">{data.systemSubtitle}</p>
            </div>

            <div className="rounded-[3rem] border border-primary/15 bg-slate-950 p-6 md:p-10 shadow-2xl font-mono text-[11px] leading-6 text-emerald-300">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row justify-between border-b border-emerald-500/20 pb-4 mb-6 gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white font-bold tracking-widest uppercase text-xs">{data.systemNodeName}</span>
                </div>
                <div className="flex gap-4 text-emerald-400/70 text-[10px]">
                  <span>{data.systemNodeStatus}</span>
                  <span>{data.systemSecurityCode}</span>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div className="space-y-4 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5">
                  <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">{data.systemDirectoryTitle}</p>
                  <ul className="space-y-2 text-emerald-300/80">
                    <li className="flex justify-between"><span>{data.systemDirectoryLombokSouth}</span> <span className="text-emerald-400">{data.systemDirectoryOnline}</span></li>
                    <li className="pl-4 flex justify-between"><span>{data.systemDirectoryFarm01}</span> <span className="text-emerald-400">{data.systemDirectoryActive}</span></li>
                    <li className="pl-4 flex justify-between"><span>{data.systemDirectoryFarm02}</span> <span className="text-emerald-400">{data.systemDirectoryActive}</span></li>
                    <li className="flex justify-between"><span>{data.systemDirectoryVault}</span> <span className="text-emerald-400">{data.systemDirectoryVaultSecure}</span></li>
                    <li className="pl-4 flex justify-between"><span>{data.systemDirectoryVaultPortal}</span> <span className="text-emerald-400">{data.systemDirectoryMonitored}</span></li>
                  </ul>
                </div>

                <div className="space-y-4 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5">
                  <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">{data.systemTelemetryTitle}</p>
                  <ul className="space-y-2 text-emerald-300/80">
                    <li className="flex justify-between"><span>{data.systemTelemetryTemp}</span> <span className="text-white">28.2 °C ({data.systemTelemetryOptimal})</span></li>
                    <li className="flex justify-between"><span>{data.systemTelemetrySalinity}</span> <span className="text-white">34.1 ppt ({data.systemTelemetryOptimal})</span></li>
                    <li className="flex justify-between"><span>{data.systemTelemetryWaveAmp}</span> <span className="text-white">1.15 m</span></li>
                    <li className="flex justify-between"><span>{data.systemTelemetryNacreRate}</span> <span className="text-emerald-400">98% ({data.systemTelemetryExcellent})</span></li>
                  </ul>
                </div>
              </div>

              {/* Console Logs */}
              <div className="rounded-2xl border border-emerald-500/10 bg-slate-900 p-5 space-y-3">
                <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">{data.systemAuditTitle}</p>
                <div className="space-y-1 font-mono text-[10px] text-emerald-400/90">
                  {diagnosticLogs.map((log, i) => (
                    <div key={i} className="flex justify-between gap-4 border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
                      <span className="text-emerald-400/70">{log.time} -- {log.msg}</span>
                      <span className="text-emerald-400 font-bold">[{data.systemAuditVerified}]</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Relationship and Roadmap */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.integrationBadge}</span>
              <h3 className="text-xl font-headline font-light tracking-widest text-primary uppercase">{data.integrationTitle}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed text-justify">
                {data.relationshipToGdp}
              </p>
            </div>

            <div className="space-y-4 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">{data.roadmapBadge}</span>
              <h3 className="text-xl font-headline font-light tracking-widest text-primary uppercase">{data.roadmapTitle}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed text-justify">
                {data.futureCapabilities}
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
