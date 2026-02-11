"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Shield, BookOpen, Scale, Award, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function GovernancePage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const icons = [BookOpen, Scale, Shield, Award];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/investor/ir-deck">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.governance.backToIRDeck}
              </Link>
            </Button>
            
            <div className="text-center space-y-8 mb-20">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-light uppercase tracking-widest">
                <Shield className="w-4 h-4 text-secondary" />
                <span>{t.governance.badge}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary">
                {t.governance.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                {t.governance.description}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {t.governance.items.map((item: any, i: number) => {
              const Icon = icons[i];
              return (
                <Card key={i} className="border-none shadow-lg bg-white rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                  <CardContent className="p-10 space-y-6">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-light text-primary">{item.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
