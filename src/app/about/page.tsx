"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Download, FileText } from "lucide-react";

export default function AboutPage() {
  const { t, language } = useLanguage();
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
  const technicalFlow = language === "ID"
    ? [
        {
          stage: "01",
          title: "Asal Lombok",
          meta: "Origin Ref",
          desc: "Aset dimulai dari sumber budidaya yang jelas dan dapat dirujuk sebagai origin awal."
        },
        {
          stage: "02",
          title: "Identitas RFID",
          meta: "RFID UID",
          desc: "Setiap mutiara diberi UID RFID agar aset fisik memiliki identitas unik yang bisa dilacak."
        },
        {
          stage: "03",
          title: "Catatan Provenans",
          meta: "Event Log",
          desc: "Touchpoint penting seperti budidaya, verifikasi kualitas, dan kesiapan perdagangan dicatat konsisten."
        },
        {
          stage: "04",
          title: "Verifikasi Blockchain",
          meta: "Hash Anchor",
          desc: "Data penting di-hash dan ditautkan ke catatan digital untuk menjaga integritas riwayat aset."
        },
        {
          stage: "05",
          title: "Bukti Teknis",
          meta: "Proof Screen",
          desc: "User melihat origin, RFID-UID, DNA-HASH, dan status verifikasi pada layar proof artifact."
        }
      ]
    : [
        {
          stage: "01",
          title: "Lombok Origin",
          meta: "Origin Ref",
          desc: "The asset starts from a clear cultivation source that can be referenced as the initial origin point."
        },
        {
          stage: "02",
          title: "RFID Identity",
          meta: "RFID UID",
          desc: "Each pearl receives a unique RFID UID so the physical asset has a trackable identity."
        },
        {
          stage: "03",
          title: "Provenance Record",
          meta: "Event Log",
          desc: "Key touchpoints such as cultivation, quality verification, and trade readiness are logged consistently."
        },
        {
          stage: "04",
          title: "Blockchain Verification",
          meta: "Hash Anchor",
          desc: "Critical records are hashed and linked to a digital record to protect asset history integrity."
        },
        {
          stage: "05",
          title: "Technical Proof",
          meta: "Proof Screen",
          desc: "The user sees origin, RFID-UID, DNA-HASH, and verification status on the proof artifact screen."
        }
      ];
  const flowTitle = language === "ID" ? "Diagram Teknis Provenans" : "Technical Provenance Diagram";
  const flowSubtitle = language === "ID"
    ? "Dari sumber budidaya hingga layar bukti teknis, alur ini menunjukkan bagaimana RFID dan blockchain bekerja bersama."
    : "From cultivation source to proof screen, this flow shows how RFID and blockchain work together.";
  const proofTitle = language === "ID" ? "Output Yang Dilihat User" : "User-Facing Output";
  const proofItems = language === "ID"
    ? ["Origin", "RFID-UID", "DNA-HASH", "Authenticity Verified", "Mint Digital Twin"]
    : ["Origin", "RFID-UID", "DNA-HASH", "Authenticity Verified", "Mint Digital Twin"];
  const proofConsole = language === "ID"
    ? [
        { label: "Origin", value: "Lombok Selatan / Farm Cluster 04" },
        { label: "RFID-UID", value: "88X-GDP-LOMBOK-V01" },
        { label: "DNA-HASH", value: "0xA71C...9F23" },
        { label: "Status", value: "Keaslian Terverifikasi" }
      ]
    : [
        { label: "Origin", value: "South Lombok / Farm Cluster 04" },
        { label: "RFID-UID", value: "88X-GDP-LOMBOK-V01" },
        { label: "DNA-HASH", value: "0xA71C...9F23" },
        { label: "Status", value: "Authenticity Verified" }
      ];
  const proofArtifactLabel = language === "ID" ? "artefak bukti" : "proof artifact";
  const legalPlaceholderLabel = language === "ID"
    ? "Placeholder MVP"
    : language === "ZH"
      ? "MVP 占位文件"
      : "MVP Placeholder";
  const legalDocuments = [
    {
      key: "aktaPendirian",
      href: "/documents/akta-pendirian-gdp.txt",
    },
    {
      key: "suratDomisili",
      href: "/documents/surat-domisili-gdp.txt",
    },
    {
      key: "nib",
      href: "/documents/nib-gdp.txt",
    },
    {
      key: "sertifikatCompliance",
      href: "/documents/sertifikat-compliance-gdp.txt",
    },
  ] as const;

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

        <section className="pb-24 bg-transparent">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto rounded-[2.5rem] border border-white/15 bg-primary/75 p-8 md:p-10 backdrop-blur-md shadow-2xl">
              <div className="space-y-3 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">{t.about.legalDocuments}</p>
                <h2 className="text-2xl md:text-3xl font-light tracking-widest uppercase text-white">{t.about.legalDocuments}</h2>
                <p className="text-sm md:text-base font-light italic leading-relaxed text-white/80">{t.about.legalDocumentsDesc}</p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {legalDocuments.map((document) => {
                  const documentCopy = t.about.documents[document.key];

                  return (
                    <Card key={document.key} className="border-white/10 bg-white/10 backdrop-blur-sm text-white shadow-lg">
                      <CardContent className="flex h-full flex-col gap-5 p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-secondary/30 bg-primary/60">
                            <FileText className="h-5 w-5 text-secondary" />
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-base font-semibold uppercase tracking-[0.14em] text-white">{documentCopy.title}</h3>
                            <p className="text-sm leading-7 font-light text-white/75">{documentCopy.desc}</p>
                          </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary/85">{legalPlaceholderLabel}</span>
                          <Button asChild variant="secondary" className="gap-2 rounded-full bg-white text-primary hover:bg-secondary hover:text-primary">
                            <a href={document.href} download>
                              <Download className="h-4 w-4" />
                              {t.common.download}
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <p className="mt-6 text-center text-xs font-light leading-6 text-white/65">{t.about.legalDocumentsDisclaimer}</p>
            </div>
          </div>
        </section>

        {/* Additional Values/Vision Section */}
        <section className="py-24 bg-primary/80 text-white backdrop-blur-md">
          <div className="container mx-auto px-6">
            <div className="grid xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] gap-16 items-start">
              <div className="space-y-8 animate-fade-in">
                <h2 className="text-2xl md:text-3xl font-light text-secondary tracking-widest uppercase">{t.about.integrationTitle}</h2>
                <div className="text-primary-foreground/90 text-lg leading-relaxed font-light italic text-justify whitespace-pre-line">
                  {renderRfidText(t.about.rfidText)}
                </div>
                <div className="rounded-[2rem] border border-white/15 bg-black/10 p-6 md:p-8 space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{flowTitle}</p>
                    <p className="text-sm leading-7 text-primary-foreground/75 font-light not-italic">{flowSubtitle}</p>
                  </div>
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 md:p-6">
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    <div className="relative">
                      <div className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-gradient-to-b from-secondary/20 via-secondary/70 to-secondary/20 xl:left-12 xl:right-12 xl:top-[3.05rem] xl:h-px xl:w-auto" />
                      <div className="grid gap-5 xl:grid-cols-5 xl:gap-4">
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
                                      <div key={item.label} className="flex items-start justify-between gap-4 border-b border-white/5 pb-2 last:border-b-0 last:pb-0">
                                        <span className="text-white/45">{item.label}</span>
                                        <span className="text-right text-emerald-200">{item.value}</span>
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
                </div>
                <div className="grid grid-cols-2 gap-8 pt-8">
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
        </section>

        <Footer />
      </div>
    </main>
  );
}
