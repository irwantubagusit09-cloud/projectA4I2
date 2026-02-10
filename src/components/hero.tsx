"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";

export function Hero() {
  const { t } = useLanguage();
  const heroImageData = PlaceHolderImages.find(img => img.id === "hero-abstract")!;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-20 hidden lg:block" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>{t.hero.badge}</span>
          </div>
          
          <h1 className="font-axiforma font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight tracking-tighter whitespace-nowrap">
            {t.hero.title1} <span className="italic">{t.hero.title2}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            {t.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 h-auto text-lg group w-full sm:w-auto transition-all duration-300 active:scale-95 shadow-lg shadow-primary/20">
              <Link href="/about">
                {t.hero.ctaPrimary}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-white rounded-full px-8 py-6 h-auto text-lg w-full sm:w-auto transition-all duration-300 active:scale-95">
              <Link href="/projects">
                {t.hero.ctaSecondary}
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { icon: Shield, label: t.hero.stats.stability, value: "99.9%" },
              { icon: Zap, label: t.hero.stats.performance, value: "Ultra" },
              { icon: Sparkles, label: t.hero.stats.quality, value: "Premium" },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <stat.icon className="w-5 h-5 text-secondary mb-2" />
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group animate-scale-in [animation-delay:200ms]">
          {/* Luxury Frame Decoration */}
          <div className="absolute -inset-4 bg-secondary/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-muted min-h-[400px]">
            <Image
              src={heroImageData.imageUrl}
              alt={heroImageData.description}
              fill
              unoptimized
              className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-1000"
              priority
              data-ai-hint={heroImageData.imageHint}
            />
            {/* Reduced overlay opacity to make image clearer */}
            <div className="absolute inset-0 bg-black/5 pointer-events-none group-hover:bg-black/0 transition-colors duration-500" />
          </div>
          
          {/* Floating Element */}
          <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-secondary/20 hidden md:block animate-bounce [animation-duration:5s] max-w-md z-20">
            <p className="text-primary font-bold text-sm uppercase tracking-tighter mb-1">{t.hero.missionLabel}</p>
            <p className="text-muted-foreground text-[10px] leading-relaxed italic whitespace-pre-line">{t.hero.missionText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}