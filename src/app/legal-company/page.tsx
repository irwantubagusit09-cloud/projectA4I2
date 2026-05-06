"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Scale, ArrowLeft, ShieldCheck, FileText, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function LegalCompanyPage() {
  const { t, language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  const legalDocumentLabel = language === "ID"
    ? "Dokumen PDF"
    : language === "ZH"
      ? "PDF 文件"
      : "PDF Document";
  const legalDocuments = [
    {
      key: "aktaPendirian",
      href: "/documents/akta-pendirian-gdp.pdf",
    },
    {
      key: "suratDomisili",
      href: "/documents/surat-domisili-gdp.pdf",
    },
    {
      key: "nib",
      href: "/documents/nib-gdp.pdf",
    },
    {
      key: "sertifikatCompliance",
      href: "/documents/sertifikat-compliance-gdp.pdf",
    },
  ] as const;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 transform translate-x-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/about">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.legalCompany.backToAbout}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/10">
                    <ShieldCheck className="w-10 h-10 text-secondary" />
                  </div>
                  <h1 className="text-3xl md:text-5xl font-light text-primary tracking-widest uppercase">
                    {t.legalCompany.title}
                  </h1>
                  <p className="text-xl text-muted-foreground font-light italic">
                    {t.legalCompany.subtitle}
                  </p>
                </div>

                <div className="grid gap-8">
                  {t.legalCompany.sections.map((section: any, i: number) => (
                    <Card key={i} className="border-none bg-primary/5 rounded-[2rem] p-8 space-y-4 group hover:bg-primary/10 transition-colors duration-500">
                      <div className="flex items-center gap-4 text-primary">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                          {i === 0 ? <FileText className="w-6 h-6 text-secondary" /> : 
                           i === 1 ? <Scale className="w-6 h-6 text-secondary" /> : 
                           <ShieldCheck className="w-6 h-6 text-secondary" />}
                        </div>
                        <h3 className="text-xl font-bold uppercase tracking-wider">{section.title}</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed font-light italic text-justify text-lg pl-16">
                        {section.content}
                      </p>
                    </Card>
                  ))}
                </div>

                <div className="rounded-[2.5rem] border border-primary/10 bg-primary/5 p-8 md:p-10 shadow-inner">
                  <div className="space-y-3 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">{t.about.legalDocuments}</p>
                    <h2 className="text-2xl md:text-3xl font-light tracking-widest uppercase text-primary">{t.about.legalDocuments}</h2>
                    <p className="text-sm md:text-base font-light italic leading-relaxed text-muted-foreground">{t.about.legalDocumentsDesc}</p>
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {legalDocuments.map((document) => {
                      const documentCopy = t.about.documents[document.key];

                      return (
                        <Card key={document.key} className="border-primary/10 bg-white text-primary shadow-lg">
                          <CardContent className="flex h-full flex-col gap-5 p-6">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-secondary/30 bg-primary/5">
                                <FileText className="h-5 w-5 text-secondary" />
                              </div>
                              <div className="space-y-2">
                                <h3 className="text-base font-semibold uppercase tracking-[0.14em] text-primary">{documentCopy.title}</h3>
                                <p className="text-sm leading-7 font-light text-muted-foreground">{documentCopy.desc}</p>
                              </div>
                            </div>

                            <div className="mt-auto flex items-center justify-between gap-3 border-t border-primary/10 pt-4">
                              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary/85">{legalDocumentLabel}</span>
                              <Button asChild variant="secondary" className="gap-2 rounded-full bg-primary text-white hover:bg-secondary hover:text-primary">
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

                  <p className="mt-6 text-center text-xs font-light leading-6 text-muted-foreground">{t.about.legalDocumentsDisclaimer}</p>
                </div>

                <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden shadow-xl text-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <p className="text-lg font-light italic leading-relaxed max-w-2xl mx-auto">
                    "{t.legalCompany.quote}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}