
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";

export function Hero() {
  const { t } = useLanguage();
  const heroImageData = PlaceHolderImages.find(img => img.id === "hero-abstract")!;

  const renderDescription = (text: string) => {
    return text.split('\n\n').map((paragraph, i) => (
      <p key={i} className="mb-4 text-justify">
        {paragraph.split('**').map((part, j) => 
          j % 2 === 1 ? <strong key={j} className="font-bold text-primary">{part}</strong> : part
        )}
      </p>
    ));
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col pt-20 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-20 hidden lg:block" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      {/* Full Width Image Container - Reduced margin bottom on mobile */}
      <div className="w-full relative group animate-scale-in [animation-delay:200ms] mb-12 md:mb-16">
        {/* Luxury Frame Decoration - subtle glow */}
        <div className="absolute -inset-2 bg-secondary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        <div className="relative w-full aspect-[16/9] md:aspect-[21/10] overflow-hidden bg-muted shadow-2xl">
          <Image
            src={heroImageData.imageUrl}
            alt={heroImageData.description}
            fill
            unoptimized
            className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
            priority
            data-ai-hint={heroImageData.imageHint}
          />
          {/* Subtle Overlay for better blending */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 pointer-events-none" />
          
          {/* Luxury Border Lines */}
          <div className="absolute inset-0 border-y border-white/10 pointer-events-none" />
        </div>
        
        {/* Floating Mission Badge - Desktop/Tablet Only */}
        <div className="absolute md:-bottom-10 lg:-bottom-6 left-12 z-20 animate-fade-in [animation-delay:1000ms] hidden md:block">
          <div className="animate-float">
            <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-secondary/20 w-fit">
              <div className="flex flex-col space-y-1">
                <p className="text-secondary font-bold text-[9px] uppercase tracking-[0.2em]">{t.hero.missionLabel}</p>
                <p className="text-primary/80 text-[10px] rounded-sm italic whitespace-pre-line font-light">
                  {t.hero.missionText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        {/* Text Content Below */}
        <div className="space-y-10 animate-fade-in flex flex-col items-center text-center max-w-4xl pt-8 md:pt-0">
          
          {/* Mobile Mission Badge - Pulled up with negative margin to be closer to image */}
          <div className="md:hidden w-full max-w-[300px] mb-4 -mt-24 relative z-20">
            <div className="animate-float">
              <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-secondary/20">
                <div className="flex flex-col space-y-1 text-left">
                  <p className="text-secondary font-bold text-[8px] uppercase tracking-[0.2em]">{t.hero.missionLabel}</p>
                  <p className="text-primary/80 text-[10px] leading-tight italic whitespace-pre-line font-light">
                    {t.hero.missionText}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em]">
            <span>{t.hero.badge}</span>
          </div>
          
          <h1 className="font-headline font-medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight tracking-tight uppercase">
            {t.hero.title1} {t.hero.title2}
          </h1>
          
          <div className="text-sm md:text-base text-muted-foreground max-w-4xl leading-relaxed font-light whitespace-pre-line">
            {renderDescription(t.hero.description)}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto pb-10">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-4 h-auto text-sm group w-full sm:w-auto transition-all duration-300 active:scale-95 shadow-xl shadow-primary/20 font-light">
              <Link href="/investor">
                {t.hero.ctaPrimary}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-8 py-4 h-auto text-sm w-full sm:w-auto transition-all duration-300 active:scale-95 font-light">
              <Link href="/investor/roadmap">
                {t.hero.ctaSecondary}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
