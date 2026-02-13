
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { FileText, ArrowLeft, ShieldCheck, Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function LegalPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 transform translate-x-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/about">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.legal.backToAbout}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/10">
                    <FileText className="w-10 h-10 text-secondary" />
                  </div>
                  <h1 className="text-3xl md:text-5xl font-light text-primary tracking-widest uppercase">
                    {t.legal.title}
                  </h1>
                  <p className="text-xl text-muted-foreground font-light italic">
                    {t.legal.subtitle}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="border-none bg-primary/5 rounded-[2rem] p-8 space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Scale className="w-6 h-6 text-secondary" />
                      <h3 className="text-xl font-bold uppercase tracking-wider">{t.legal.legalInfo}</h3>
                    </div>
                    <ul className="space-y-4 text-muted-foreground font-light">
                      <li><strong>{t.legal.details.entity}</strong></li>
                      <li><strong>{t.legal.details.year}</strong></li>
                      <li><strong>{t.legal.details.location}</strong></li>
                      <li><strong>{t.legal.details.association}</strong></li>
                    </ul>
                  </Card>

                  <Card className="border-none bg-primary/5 rounded-[2rem] p-8 space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      <ShieldCheck className="w-6 h-6 text-secondary" />
                      <h3 className="text-xl font-bold uppercase tracking-wider">{t.legal.compliance}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed font-light italic">
                      {t.legal.complianceDesc}
                    </p>
                  </Card>
                </div>

                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed font-light text-justify">
                  <p>{t.legal.content}</p>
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
