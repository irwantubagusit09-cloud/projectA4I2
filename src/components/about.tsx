
"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

interface AboutProps {
  isHomePage?: boolean;
}

export function About({ isHomePage = false }: AboutProps) {
  const { t } = useLanguage();
  const officeImage = PlaceHolderImages.find(img => img.id === "about-office")!;
  const teamImage = PlaceHolderImages.find(img => img.id === "team-meeting")!;

  const values = [
    {
      title: t.about.values.integrity.title,
      desc: t.about.values.integrity.desc,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
      imageHint: "natural pearl"
    },
    {
      title: t.about.values.excellence.title,
      desc: t.about.values.excellence.desc,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "digital-pearl")?.imageUrl,
      imageHint: "luxury jewelry"
    },
    {
      title: t.about.values.stability.title,
      desc: t.about.values.stability.desc,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
      imageHint: "luxury emerald"
    },
    {
      title: t.about.values.businessPartner.title,
      desc: t.about.values.businessPartner.desc,
      href: "/investor",
      imageUrl: PlaceHolderImages.find(img => img.id === "team-meeting")?.imageUrl,
      imageHint: "professional collaboration"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Video Section 1 (Top) */}
        <div className="max-w-3xl mx-auto mb-12 animate-scale-in">
          <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-black group">
            <video 
              key={isHomePage ? "home-video" : "about-video"}
              className="w-full h-full object-cover"
              controls
              playsInline
              poster={isHomePage ? "/asset%20foto/WhatsApp%20Image%202026-02-11%20at%2018.14.16.jpeg" : "/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2011.17.03.jpeg"}
            >
              <source 
                src={isHomePage ? "/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2019.03.24.mp4" : "/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2017.25.21.mp4"} 
                type="video/mp4" 
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* HEADER SECTION: SISTEM GDP */}
        <div className="text-center max-w-3xl mx-auto mb-12 mt-32 space-y-6 flex flex-col items-center animate-fade-in">
          {!isHomePage && (
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] shadow-sm">
              <span>{t.about.systemBadge}</span>
            </div>
          )}
          <h3 className="text-2xl md:text-3xl font-light text-primary tracking-widest uppercase">
            {t.about.systemTitle}
          </h3>
        </div>

        {/* SKEWED GRID LAYOUT - MATCHING REFERENCE IMAGE */}
        <div className="max-w-6xl mx-auto space-y-24 md:space-y-32 mb-32 px-4">
          {values.map((value, i) => {
            const isEven = i % 2 === 0;
            return (
              <div 
                key={i} 
                className={cn(
                  "flex flex-col md:flex-row items-center gap-12 md:gap-20",
                  !isEven && "md:flex-row-reverse"
                )}
              >
                {/* Image Section with Parallelogram Frame */}
                <div className="w-full md:w-1/2 group animate-fade-in">
                  <Link href={value.href} className="block relative">
                    <div className={cn(
                      "relative aspect-[4/3] overflow-hidden transition-all duration-700",
                      isEven ? "-skew-x-12 rounded-[2rem]" : "skew-x-12 rounded-[2rem]",
                      "border-4 border-white shadow-2xl group-hover:skew-x-0"
                    )}>
                      <div className={cn(
                        "absolute inset-0 scale-125 transition-transform duration-700 group-hover:scale-110",
                        isEven ? "skew-x-12" : "-skew-x-12",
                        "group-hover:skew-x-0"
                      )}>
                        {value.imageUrl && (
                          <Image 
                            src={value.imageUrl}
                            alt={value.title}
                            fill
                            className="object-cover"
                            data-ai-hint={value.imageHint}
                          />
                        )}
                        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </div>
                    {/* Decorative Shadow for the frame */}
                    <div className={cn(
                      "absolute -z-10 inset-0 translate-y-4 blur-3xl opacity-20 bg-primary",
                      isEven ? "-skew-x-12" : "skew-x-12"
                    )} />
                  </Link>
                </div>

                {/* Text Section */}
                <div className={cn(
                  "w-full md:w-1/2 space-y-6 animate-fade-in",
                  isEven ? "text-left" : "text-left md:text-right"
                )}>
                  <div className="space-y-2">
                    <Link href={value.href}>
                      <h4 className="text-2xl md:text-3xl font-light italic text-primary hover:text-secondary transition-colors tracking-tight">
                        {value.title}
                      </h4>
                    </Link>
                    <Link href={value.href} className="inline-flex items-center group/link">
                      <span className="text-secondary/40 mr-2 text-xl font-light">|</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground group-hover/link:text-secondary transition-colors">
                        {t.about.readMore}
                      </span>
                    </Link>
                  </div>
                  {!isHomePage && (
                    <p className="text-muted-foreground leading-relaxed font-light italic max-w-md">
                      {value.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Video Section 2 (Bottom) - Hidden on Home Page */}
        {!isHomePage && (
          <div className="max-w-3xl mx-auto mb-24 animate-scale-in">
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-black group">
              <video 
                className="w-full h-full object-cover"
                controls
                playsInline
                poster="/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2011.34.31.jpeg"
              >
                <source src="/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2018.01.20.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}

        {!isHomePage && (
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-8 animate-fade-in [animation-delay:500ms]">
              <div>
                <h4 className="text-xl font-light text-primary mb-2 tracking-widest uppercase">{t.about.historyTitle}</h4>
                <p className="text-muted-foreground leading-relaxed font-light italic">
                  {t.about.historyText}
                </p>
              </div>

              <div>
                <h4 className="text-xl font-light text-primary mb-2 tracking-widest uppercase">{t.about.teamTitle}</h4>
                <p className="text-muted-foreground leading-relaxed font-light italic">
                  {t.about.teamText}
                </p>
              </div>

              <div className="pt-4">
                <div className="inline-flex items-center px-8 py-3 rounded-full bg-secondary text-primary text-xs font-bold uppercase tracking-[0.2em] shadow-lg border border-secondary/20 mb-6 transition-transform hover:scale-105">
                  {t.about.visionTitle}
                </div>
                <div className="text-muted-foreground leading-relaxed font-light italic space-y-4">
                  {t.about.visionText.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx} className="whitespace-pre-line">
                      {paragraph.split('\n').map((line, lIdx) => {
                        // Memeriksa apakah baris dimulai dengan Vision:, Mission:, Visi:, atau Misi:
                        const isHeader = /^(Vision|Mission|Visi|Misi):/.test(line);
                        if (isHeader) {
                          return (
                            <span key={lIdx} className="font-bold text-primary not-italic block mb-1 mt-2">
                              {line}
                            </span>
                          );
                        }
                        return (
                          <span key={lIdx}>
                            {line}
                            {lIdx < paragraph.split('\n').length - 1 && '\n'}
                          </span>
                        );
                      })}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative animate-scale-in">
              <div className="absolute -top-6 -right-6 w-3/4 h-3/4 border-2 border-secondary/30 rounded-2xl z-0" />
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white group">
                <Image
                  src={officeImage.imageUrl}
                  alt={officeImage.description}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint={officeImage.imageHint}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
