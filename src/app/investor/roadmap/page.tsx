"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Milestone, ArrowLeft, Calendar, Rocket, Globe, Zap, Shield, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function RoadmapPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const milestones = [
    {
      year: "2018 - 2020",
      title: t.roadmap?.items?.[0]?.title || "Foundation & Cultivation",
      desc: t.roadmap?.items?.[0]?.desc || "Establishing our pearl cultivation centers in Lombok and developing our core partnership network across the archipelago.",
      icon: Shield
    },
    {
      year: "2021 - 2023",
      title: t.roadmap?.items?.[1]?.title || "Digital Transformation",
      desc: t.roadmap?.items?.[1]?.desc || "Launching the NFT-based provenance system and AI-driven monitoring for sustainable farm management.",
      icon: Zap
    },
    {
      year: "2024 - 2025",
      title: t.roadmap?.items?.[2]?.title || "Global Ecosystem Expansion",
      desc: t.roadmap?.items?.[2]?.desc || "Expanding our digital trade platform to European markets and launching the elite concierge services in Singapore.",
      icon: Globe
    },
    {
      year: "2025 - 2026",
      title: t.roadmap?.items?.[3]?.title || "Digital Currency Integration",
      desc: t.roadmap?.items?.[3]?.desc || "Implementing our native utility token to facilitate seamless global transactions and loyalty rewards within the pearl ecosystem.",
      icon: Coins
    },
    {
      year: "2026 & Beyond",
      title: t.roadmap?.items?.[4]?.title || "Future Innovation",
      desc: t.roadmap?.items?.[4]?.desc || "Pioneering the next generation of luxury digital assets and fully integrating sustainable ocean-tech with global finance.",
      icon: Rocket
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/about">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.governance.backToIRDeck}
              </Link>
            </Button>
            
            <div className="text-center space-y-8 mb-20">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-[0.2em]">
                <Milestone className="w-4 h-4" />
                <span>{t.roadmap?.badge || "Strategic Roadmap"}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary tracking-widest uppercase">
                {t.roadmap?.title || "Navigating the Future"}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light italic">
                {t.roadmap?.description || "Our journey from Indonesian heritage to a global digital ecosystem of luxury and trust."}
              </p>
            </div>

            <div className="space-y-12 max-w-3xl mx-auto relative">
              {/* Vertical Line */}
              <div className="absolute left-[2.25rem] md:left-1/2 top-4 bottom-4 w-px bg-primary/10 -translate-x-1/2 hidden md:block" />
              
              {milestones.map((item, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row items-center gap-8 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Icon Node */}
                  <div className="absolute left-[2.25rem] md:left-1/2 w-10 h-10 rounded-full bg-white border-4 border-secondary shadow-lg flex items-center justify-center -translate-x-1/2 z-20">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-[45%]">
                    <Card className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                      <CardContent className="p-8 space-y-4">
                        <div className="flex items-center gap-2 text-secondary font-light text-xs tracking-widest uppercase">
                          <Calendar className="w-4 h-4" />
                          {item.year}
                        </div>
                        <h3 className="text-xl font-light text-primary group-hover:text-secondary transition-colors tracking-wide">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed font-light italic">
                          {item.desc}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Spacer for MD screens */}
                  <div className="hidden md:block w-[45%]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}