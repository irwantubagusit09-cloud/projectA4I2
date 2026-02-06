
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-abstract")!;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-20 hidden lg:block" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>Redefining Digital Elegance</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">
            Nurturing Ideas into <span className="text-secondary italic">Digital Pearls</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Genesis Digital Pearl is an elite digital consultancy dedicated to crafting stable, luxurious, and world-class technological experiences for modern enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 h-auto text-lg group">
              Explore Our Vision
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary/10 rounded-full px-8 py-6 h-auto text-lg">
              Watch Showcase
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { icon: Shield, label: "Stability", value: "99.9%" },
              { icon: Zap, label: "Performance", value: "Ultra" },
              { icon: Sparkles, label: "Quality", value: "Premium" },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <stat.icon className="w-5 h-5 text-secondary mb-2" />
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group animate-fade-in [animation-delay:200ms]">
          <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/50 shadow-2xl">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          </div>
          {/* Floating Element */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-secondary/20 hidden md:block animate-bounce [animation-duration:5s]">
            <p className="text-primary font-bold text-sm uppercase tracking-tighter mb-1">Our Mission</p>
            <p className="text-muted-foreground text-xs italic">"To illuminate the digital landscape through precision and grace."</p>
          </div>
        </div>
      </div>
    </section>
  );
}
