"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function AboutClient() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const renderRfidText = (text: string) => {
    return text.split('**').map((part, i) => 
      i % 2 === 1 ? <strong key={i} className="font-bold not-italic">{part}</strong> : part
    );
  };

  const backgroundImage = "/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg";
  const prov = t.about.provenance;
  const technicalFlow = t.tracking.stages;
  const flowTitle = prov.flowTitle;
  const flowSubtitle = prov.flowSubtitle;
  const proofTitle = prov.proofTitle;
  const proofLabels = prov.proofLabels;
  const proofItems = [proofLabels.origin, proofLabels.rfidUid, proofLabels.dnaHash, prov.statusVerified, proofLabels.mintDigitalTwin];
  const proofConsole = [
    { label: proofLabels.origin, value: prov.originValue },
    { label: proofLabels.rfidUid, value: "88X-GDP-LOMBOK-V01" },
    { label: proofLabels.dnaHash, value: "0xA71C...9F23" },
    { label: proofLabels.status, value: prov.statusVerified }
  ];
  const proofArtifactLabel = prov.proofArtifactLabel;

  return (
    <main className="min-h-screen bg-background relative">
      <Navbar />
      
      {/* Background Image Layer for the entire page - Opacity set to 100% for maximum visibility */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image 
          src={backgroundImage}
          alt="About Background"
          fill
          sizes="100vw"
          className="object-cover opacity-100"
          priority
        />
        {/* Very lightened gradient overlay to ensure text visibility while keeping image details */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20" />
      </div>

      <div className="relative z-10">
        {/* Page Hero with transparent background to let the image through */}
        <section className="relative pt-40 pb-20 overflow-hidden border-b border-border bg-transparent">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div className="flex justify-center animate-scale-in">
                <div className="w-56 h-56 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-2xl overflow-hidden transition-transform hover:scale-105 relative">
                  <Image 
                    src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                    alt="Genesis Digital Pearl Logo" 
                    fill
                    sizes="224px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Lencana Company Profile - Kept with slight background for badge definition */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 border border-border text-primary text-[10px] font-bold uppercase tracking-[0.3em] animate-fade-in shadow-sm mx-auto">
                <span>{t.about.legacy}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-2xl md:text-3xl font-headline font-light text-white leading-tight animate-fade-in [animation-delay:200ms] tracking-widest uppercase py-1 inline-block px-6">
                  {t.about.title}
                </h1>
                <div className="text-lg text-white leading-relaxed animate-fade-in [animation-delay:400ms] font-light tracking-wide italic text-center space-y-6 p-8 rounded-[2rem]">
                  <p>{t.about.description}</p>
                  <p>{t.about.description2}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Component Section */}
        <div className="bg-transparent">
          <About isHomePage={false} />
        </div>

        <section className="py-24 bg-primary/80 text-white backdrop-blur-md">
          <div className="container mx-auto px-6">
            <div className="grid xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] gap-16 items-start">
              <div className="space-y-8 animate-fade-in">
                <h2 className="text-2xl md:text-3xl font-light text-secondary tracking-widest uppercase">{t.about.integrationTitle}</h2>
                <div className="text-primary-foreground/90 text-lg leading-relaxed font-light italic text-justify whitespace-pre-line">
                  {renderRfidText(t.about.rfidText)}
                </div>
                <div className="rounded-[2rem] border border-white/15 bg-black/10 p-6 md:p-8 space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-secondary">{t.about.systemBadge}</p>
                    <h3 className="text-2xl font-light uppercase tracking-[0.2em] text-white">{flowTitle}</h3>
                    <p className="text-sm md:text-base leading-7 text-primary-foreground/75 font-light italic">{flowSubtitle}</p>
                  </div>

                  <div className="relative">
                    <div className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-gradient-to-b from-secondary/20 via-secondary/70 to-secondary/20 xl:left-12 xl:right-12 xl:top-[3.05rem] xl:h-px xl:w-auto" />
                    <div className="grid gap-5 xl:grid-cols-5 xl:gap-4 xl:items-start">
                      {technicalFlow.map((step, index) => (
                        <div key={step.title} className="relative pl-10 xl:pl-0 xl:pt-10">
                          <div className="absolute left-0 top-7 flex h-9 w-9 items-center justify-center rounded-full border border-secondary/40 bg-primary text-[10px] font-bold tracking-[0.18em] text-secondary shadow-[0_0_0_6px_rgba(255,255,255,0.04)] xl:left-1/2 xl:top-0 xl:-translate-x-1/2">
                            {step.stage}
                          </div>
                          <div className="rounded-[1.4rem] border border-white/15 bg-white/10 p-5 backdrop-blur-sm min-h-full">
                            <div className="mb-3 flex items-center justify-between gap-3">
                              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-secondary/80">{step.meta}</p>
                              <span className="h-px flex-1 bg-gradient-to-r from-secondary/30 to-transparent" />
                            </div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">{step.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-primary-foreground/80 font-light not-italic">{step.desc}</p>
                            {index === technicalFlow.length - 1 && (
                              <div className="mt-5 rounded-[1rem] border border-secondary/20 bg-slate-950/70 p-4 shadow-inner shadow-black/20">
                                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                                  <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">{proofArtifactLabel}</span>
                                </div>
                                <div className="mt-4 space-y-2.5 font-mono text-[11px] leading-6 text-emerald-200/90">
                                  {proofConsole.map((item) => (
                                    <div key={item.label} className="flex flex-col gap-1 border-b border-white/5 pb-2.5 last:border-b-0 last:pb-0">
                                      <span className="text-white/45 text-[10px] uppercase tracking-wider">{item.label}</span>
                                      <span className="text-emerald-200 break-words">{item.value}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8 animate-fade-in [animation-delay:200ms]">
                <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 md:p-8 backdrop-blur-sm space-y-6">
                  <div className="rounded-[1.5rem] border border-secondary/20 bg-white/10 p-5 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{proofTitle}</p>
                    <div className="flex flex-wrap gap-2">
                      {proofItems.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/15 bg-primary/30 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-2">
                    <div className="space-y-2">
                      <p className="text-3xl font-light text-secondary">2018</p>
                      <p className="text-sm uppercase tracking-widest text-primary-foreground/70 font-light">{t.about.historyTitle}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-3xl font-light text-secondary">Elite</p>
                      <p className="text-sm uppercase tracking-widest text-primary-foreground/70 font-light">{t.about.teamTitle}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6">
                  {[
                    { title: t.about.features.security.title, desc: t.about.features.security.desc },
                    { title: t.about.features.precision.title, desc: t.about.features.precision.desc }
                  ].map((item, i) => (
                    <Card key={i} className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors animate-fade-in backdrop-blur-sm" style={{ animationDelay: `${(i + 1) * 200}ms` }}>
                      <CardContent className="p-8">
                        <div>
                          <h3 className="text-xl font-light mb-2 text-secondary tracking-wider uppercase">{item.title}</h3>
                          <p className="text-primary-foreground/80 leading-relaxed font-light italic">{item.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full relative">
          <div className="w-full relative h-[80vh] min-h-[600px]">
            <Image 
              src="/media/about_bottom.png" 
              alt="Genesis Digital Pearl Infrastructure" 
              fill 
              className="object-cover"
            />
            {/* Dark overlay gradient to blend with the dark theme */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-transparent opacity-50" />
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
