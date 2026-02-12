"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Newspaper, Calendar, ArrowRight, ArrowLeft, ShieldCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function NewsPage() {
  const { t, language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Specific logo image requested for this page
  const newsLogoImage = "/asset%20foto/WhatsApp%20Image%202026-02-11%20at%2022.18.41.jpeg";
  const visitImage = "/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2018.25.31.jpeg";
  const bottomShowcase = PlaceHolderImages.find(img => img.id === "news-bottom-showcase")!;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Educational Section (formerly Pearl Details) */}
      <section className="pt-40 pb-24 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 transform translate-x-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="w-64 h-64 rounded-[2rem] bg-white flex items-center justify-center mx-auto animate-fade-in shadow-2xl overflow-hidden relative border-none">
                    <Image 
                      src={newsLogoImage} 
                      alt="GDP Logo" 
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-light text-primary leading-tight animate-fade-in [animation-delay:200ms] tracking-widest uppercase">
                    {t.pearlDetails.title}
                  </h1>
                  <p className="text-xl text-secondary font-light tracking-[0.2em] uppercase animate-fade-in [animation-delay:400ms]">
                    {t.pearlDetails.subtitle}
                  </p>
                </div>

                {/* Top Image Section - Increased aspect ratio to show more image */}
                <div className="space-y-8 animate-fade-in [animation-delay:500ms]">
                  <div className="relative aspect-[3/2] md:aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-2xl bg-muted border-none">
                    <Image 
                      src={visitImage} 
                      alt="Kunjungan Kerjasama BPPMHKP" 
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  {/* Elegant Caption Box - Reduced padding and font size */}
                  <div className="bg-primary/5 p-4 rounded-xl border-l-2 border-secondary shadow-sm max-w-3xl mx-auto">
                    <p className="text-primary text-xs md:text-sm font-light italic leading-relaxed text-center">
                      {language === 'ID' 
                        ? '"Kunjungan Kerjasama Dengan Badan Pengendalian Dan Pengawasan Mutu Hasil Kelautan Dan Perikanan (BPPMHKP)"'
                        : '"Visit Cooperation with the Marine and Fisheries Product Quality Control and Supervision Agency (BPPMHKP)"'}
                    </p>
                  </div>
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
                            "w-16 h-16 bg-white flex items-center justify-center shadow-md overflow-hidden relative rounded-2xl border-none"
                          )}>
                            <Image 
                              src={newsLogoImage} 
                              alt="GDP Logo" 
                              fill
                              className="object-cover"
                            />
                          </div>
                          <h3 className="text-2xl font-bold text-primary tracking-wide">
                            {section.title}
                          </h3>
                          <div className="space-y-4">
                            <p className="leading-relaxed font-light text-justify whitespace-pre-line">
                              {section.content}
                            </p>
                            
                            {/* Nested Sub-Section for RFID if combined */}
                            {section.subTitle && (
                              <div className="mt-8 space-y-4">
                                <h4 className="text-2xl font-light text-primary tracking-wide">
                                  {section.subTitle}
                                </h4>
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

                {/* Bottom Image Section - Adjusted to aspect-video for better visibility */}
                <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl bg-muted mt-12 animate-fade-in [animation-delay:1000ms] border-none">
                  <Image 
                    src={bottomShowcase.imageUrl}
                    alt={bottomShowcase.description}
                    fill
                    className="object-cover"
                    data-ai-hint={bottomShowcase.imageHint}
                  />
                </div>

                {/* Bottom Showcase */}
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div className="hidden md:block" />
                  <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl group animate-fade-in [animation-delay:1200ms] bg-white p-8 border-none">
                    <Image 
                      src={newsLogoImage} 
                      alt="GDP Logo Showcase" 
                      fill 
                      className="object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* News Items Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-20">
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight animate-fade-in [animation-delay:200ms]">
              {t.news.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-fade-in [animation-delay:400ms] font-light italic">
              {t.news.description}
            </p>
          </div>

          <div className="grid gap-8 max-w-5xl mx-auto">
            {t.news.items.map((news: any, i: number) => (
              <Card key={i} className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-[1fr_2fr]">
                    <div className="bg-primary/5 p-10 flex flex-col justify-center items-center text-center space-y-4 border-r border-border/50">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <Calendar className="w-6 h-6 text-secondary" />
                      </div>
                      <p className="font-light text-primary uppercase tracking-widest text-xs">
                        {news.date}
                      </p>
                    </div>
                    <div className="p-10 space-y-4">
                      <h3 className="text-2xl font-light text-primary group-hover:text-secondary transition-colors">
                        {news.title}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed font-light">
                        {news.desc}
                      </p>
                      <div className="pt-4">
                        <Button variant="ghost" className="p-0 text-primary hover:text-secondary hover:bg-transparent group/btn font-light gap-2">
                          {t.news.readMore} <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 py-7 h-auto text-lg gap-2 border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 font-light">
              <Link href="/">
                <ArrowLeft className="w-5 h-5" />
                {t.news.backToHome}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
