"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { useLanguage } from "@/context/language-context";
import { Shield, Target, History, Users, Gem, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";

export default function AboutPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-white border-b border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <Gem className="w-4 h-4 text-secondary" />
              <span>{t.about.legacy}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
              {t.about.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t.about.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Component Section */}
      <About />

      {/* Additional Values/Vision Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">{t.about.visionTitle}</h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                {t.about.visionText}
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div className="space-y-2">
                  <p className="text-4xl font-bold text-secondary">2018</p>
                  <p className="text-sm uppercase tracking-widest text-primary-foreground/60">{t.about.historyTitle}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold text-secondary">Elite</p>
                  <p className="text-sm uppercase tracking-widest text-primary-foreground/60">{t.about.teamTitle}</p>
                </div>
              </div>
            </div>
            
            <div className="grid gap-6">
              {[
                { icon: Shield, title: "Security First", desc: "Protokol perlindungan data tingkat tinggi untuk semua ekosistem digital kami." },
                { icon: Target, title: "Precision Driven", desc: "Setiap baris kode ditulis dengan ketelitian maksimal untuk performa optimal." }
              ].map((item, i) => (
                <Card key={i} className="bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors">
                  <CardContent className="p-8 flex items-start space-x-6">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-primary-foreground/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
