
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
  const { t, language } = useLanguage();
  const officeImage = PlaceHolderImages.find(img => img.id === "about-office")!;
  const teamImage = PlaceHolderImages.find(img => img.id === "team-meeting")!;

  const allValues = [
    {
      title: !isHomePage ? t.about.companyDeed : t.about.values.integrity.title,
      desc: t.about.values.integrity.desc,
      href: !isHomePage ? "/legal" : "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
      imageHint: "natural pearl"
    },
    {
      title: !isHomePage ? t.about.legalCompany : t.about.values.excellence.title,
      desc: t.about.values.excellence.desc,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === (isHomePage ? "farmer-main" : "digital-pearl"))?.imageUrl,
      imageHint: isHomePage ? "pearl farmer" : "luxury jewelry"
    },
    {
      title: !isHomePage ? t.about.boardOfDirectors : t.about.values.digitalTransformation.title,
      desc: t.about.values.digitalTransformation.desc,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
      imageHint: "digital innovation"
    },
    {
      title: !isHomePage ? t.about.governanceTitle : "",
      desc: t.governance.description,
      href: "/governance",
      imageUrl: PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
      imageHint: "pearl history",
      isAboutOnly: true
    },
    {
      title: t.about.values.stability.title,
      desc: t.about.values.stability.desc,
      href: "/shop",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
      imageHint: "luxury emerald",
      isProduct: true
    },
    {
      title: t.about.values.businessPartner.title,
      desc: t.about.values.businessPartner.desc,
      href: "/investor",
      imageUrl: PlaceHolderImages.find(img => img.id === "team-meeting")?.imageUrl,
      imageHint: "future innovation",
      isFuture: true
    }
  ];

  const values = isHomePage 
    ? allValues.filter(v => !v.hasOwnProperty('isAboutOnly'))
    : allValues.filter(v => !v.hasOwnProperty('isProduct') && !v.hasOwnProperty('isFuture'));

  return (
    <section id="about" className={cn("py-24 relative overflow-hidden", isHomePage ? "bg-white" : "bg-transparent")}>
      <div className="container mx-auto px-6">
        {isHomePage && (
          <div className="max-w-5xl mx-auto mb-12 animate-scale-in">
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-black group">
              <video 
                key="home-video"
                className="w-full h-full object-cover"
                controls
                playsInline
                poster="/asset%20foto/WhatsApp%20Image%202026-02-11%20at%2018.14.16.jpeg"
              >
                <source 
                  src="/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2019.03.24.mp4" 
                  type="video/mp4" 
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}

        {isHomePage && (
          <div id="services" className="text-center max-w-3xl mx-auto mb-20 mt-32 space-y-6 flex flex-col items-center animate-fade-in">
            <h3 className="text-2xl md:text-4xl font-bold text-primary tracking-widest uppercase">
              {t.about.systemTitle}
            </h3>
          </div>
        )}

        <div className={cn(
          "max-w-[1700px] mx-auto px-4 mb-32", 
          isHomePage 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8" 
            : "space-y-12 md:space-y-16 mt-4 md:mt-6"
        )}>
          {values.map((value, i) => {
            return (
              <div 
                key={i} 
                className={cn(
                  "flex flex-col animate-fade-in",
                  isHomePage ? "items-start" : "items-center gap-6"
                )}
              >
                {isHomePage && (
                  <div className="w-full group mb-6">
                    <Link href={value.href} className="block relative">
                      <div className="relative aspect-square overflow-hidden transition-all duration-700 rounded-[2.5rem] border-4 border-white shadow-2xl group-hover:rounded-[1.5rem]">
                        <div className="absolute inset-0 scale-100 transition-transform duration-700 group-hover:scale-110">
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
                    </Link>
                  </div>
                )}

                <div className={cn(
                  "w-full space-y-4",
                  isHomePage ? "text-left" : "max-w-3xl mx-auto text-center"
                )}>
                  <div className={cn("space-y-2", !isHomePage && "flex flex-col items-center")}>
                    <Link href={value.href}>
                      <h4 className={cn(
                        "text-xl font-bold transition-colors tracking-tight leading-tight",
                        isHomePage ? "text-primary hover:text-secondary h-auto md:h-14 overflow-hidden line-clamp-2" : "text-white hover:text-secondary"
                      )}>
                        {value.title}
                      </h4>
                    </Link>
                    <Link href={value.href} className="inline-flex items-center group/link">
                      <span className="text-secondary/40 mr-2 text-xl font-bold">|</span>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-[0.2em] transition-colors",
                        isHomePage ? "text-muted-foreground group-hover/link:text-secondary" : "text-white group-hover/link:text-secondary"
                      )}>
                        {t.about.readMore}
                      </span>
                    </Link>
                  </div>
                  {!isHomePage && (
                    <p className="text-white/90 hover:text-secondary transition-colors leading-relaxed font-light italic max-w-none text-justify">
                      {value.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!isHomePage && (
          <div className="max-w-4xl mx-auto mb-24">
            <div className="space-y-8 animate-fade-in [animation-delay:500ms]">
              <div className="pt-4 text-center">
                <div className="text-4xl md:text-7xl font-bold text-white uppercase tracking-[0.3em] mb-10 transition-colors hover:text-secondary cursor-default">
                  {t.about.visionTitle}
                </div>
                <div className="text-white/80 leading-relaxed font-light italic space-y-4">
                  {t.about.visionText.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx} className="whitespace-pre-line text-justify hover:text-secondary transition-colors">
                      {paragraph.split('\n').map((line, lIdx) => {
                        const isHeader = /^(Vision|Mission|Visi|Misi):/.test(line);
                        if (isHeader) {
                          return (
                            <span key={lIdx} className="font-bold text-white not-italic block mb-1 mt-2 text-center">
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
          </div>
        )}
      </div>
    </section>
  );
}
