
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function PearlDetailsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const luxuryShowcaseImage = PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")!;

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
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.pearlDetails.backToHome}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="w-56 h-56 rounded-full bg-white flex items-center justify-center mx-auto animate-fade-in border-2 border-secondary shadow-2xl overflow-hidden relative">
                    <Image 
                      src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                      alt="GDP Logo" 
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-light text-primary leading-tight animate-fade-in [animation-delay:200ms] tracking-widest uppercase">
                    {t.pearlDetails.title}
                  </h1>
                  <p className="text-xl text-secondary font-light tracking-[0.2em] uppercase animate-fade-in [animation-delay:400ms]">
                    {t.pearlDetails.subtitle}
                  </p>
                </div>

                {/* Top Video Section */}
                <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-black mt-8 animate-fade-in [animation-delay:500ms]">
                  <video 
                    className="w-full h-full object-cover"
                    controls
                    playsInline
                    poster="/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2011.34.31.jpeg"
                  >
                    <source src="/media/whatsapp-video-2026-02-10-172521.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                  <p className="text-justify text-xl italic mb-12 animate-fade-in [animation-delay:600ms] font-light">
                    {t.pearlDetails.intro}
                  </p>
                  
                  <div className="flex flex-col gap-12 mt-16">
                    {t.pearlDetails.sections.map((section: any, i: number) => {
                      return (
                        <div key={i} className="space-y-4 p-8 md:p-12 bg-primary/5 rounded-[2.5rem] border border-primary/10 hover:border-secondary/30 transition-colors animate-fade-in [animation-delay:800ms]">
                          <div className={cn(
                            "w-16 h-16 bg-white flex items-center justify-center shadow-md overflow-hidden relative border border-primary/10",
                            "rounded-full"
                          )}>
                            <Image 
                              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                              alt="GDP Logo" 
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <h3 className="text-2xl font-bold text-primary tracking-wide">{section.title}</h3>
                          <div className="space-y-4">
                            <p className="leading-relaxed font-light text-justify">
                              {section.content}
                            </p>

                            {/* Nested Sub-Section for RFID if combined */}
                            {section.subTitle && (
                              <div className="mt-8 space-y-4">
                                <h3 className="text-2xl font-light text-primary tracking-wide">
                                  {section.subTitle}
                                </h3>
                                <p className="leading-relaxed font-light text-justify whitespace-pre-line">
                                  {section.subContent}
                                </p>
                              </div>
                            )}

                            {i === 1 && (
                              <div className="mt-8 space-y-6">
                                <p className="font-bold text-primary border-b border-primary/10 pb-2 uppercase tracking-widest text-sm">
                                  {t.pearlDetails.karakteristikHeader}
                                </p>
                                <ul className="space-y-6">
                                  {t.pearlDetails.characteristicsList.map((char: any, j: number) => (
                                    <li key={j} className="flex items-start gap-4 group/item">
                                      <div className="mt-1.5 w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center shrink-0 group-hover/item:bg-emerald-400/40 transition-colors">
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                      </div>
                                      <div>
                                        <span className="font-bold text-primary block mb-1 tracking-wide">{char.title}</span>
                                        <span className="text-base text-muted-foreground leading-relaxed font-light italic">{char.desc}</span>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Video Section */}
                <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-black mt-12 animate-fade-in [animation-delay:1000ms]">
                  <video 
                    className="w-full h-full object-cover"
                    controls
                    playsInline
                    poster="/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2011.34.31.jpeg"
                  >
                    <source src="/media/whatsapp-video-2026-02-10-180120.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                {/* Secondary Image Column */}
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div className="hidden md:block" />
                  <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group animate-fade-in [animation-delay:1200ms]">
                    <Image 
                      src={luxuryShowcaseImage.imageUrl} 
                      alt={luxuryShowcaseImage.description} 
                      fill 
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={luxuryShowcaseImage.imageHint}
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-4 border border-secondary/0 group-hover:border-secondary/30 transition-all duration-700 pointer-events-none rounded-[1.5rem]" />
                  </div>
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
