"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, ShieldCheck, Globe, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function InvestorPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section for Investor */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span>{t.investor.badge}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
              {t.investor.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t.investor.description}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 h-auto text-lg">
                {t.investor.cta}
              </Button>
              <Link href="/">
                <Button size="lg" variant="outline" className="rounded-full px-10 py-7 h-auto text-lg gap-2">
                  <ArrowLeft className="w-5 h-5" />
                  {t.investor.backToHome}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: Globe, 
                label: t.investor.stats.growth, 
                value: "12+ Nations", 
                desc: "Strategic presence in key global luxury markets." 
              },
              { 
                icon: ShieldCheck, 
                label: t.investor.stats.security, 
                value: "A+ Rated", 
                desc: "Unwavering commitment to digital asset protection." 
              },
              { 
                icon: TrendingUp, 
                label: t.investor.stats.returns, 
                value: "22% Annually", 
                desc: "Strong historical and projected performance." 
              }
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-none text-center group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-primary/10">
                    <stat.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</h3>
                  <p className="text-4xl font-bold text-primary">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Info / CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-primary mb-6">Transparency & Trust</h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            We provide our investors with monthly performance reports, quarterly stakeholder briefings, and direct access to our leadership team. We believe that true luxury is built on a foundation of absolute clarity and integrity.
          </p>
          <div className="p-12 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-700" />
            <h3 className="text-2xl font-bold mb-4">Interested in more details?</h3>
            <p className="text-primary-foreground/70 mb-8">Download our latest Investor Relations summary for a comprehensive look at our financial roadmap.</p>
            <Button size="lg" variant="secondary" className="rounded-full px-8 gap-2 font-bold">
              Download IR Deck <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}