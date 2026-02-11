
"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
    },
    {
      title: t.about.values.whoWeAre.title,
      desc: t.about.values.whoWeAre.desc,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
      imageHint: "luxury pearl"
    },
    {
      title: t.about.values.ourAuthority.title,
      desc: t.about.values.ourAuthority.desc,
      href: "/governance",
      imageUrl: officeImage.imageUrl,
      imageHint: "luxury office"
    },
    {
      title: t.about.values.digitalCertificate.title,
      desc: t.about.values.digitalCertificate.desc,
      href: "/projects",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
      imageHint: "digital certificate"
    },
    {
      title: t.about.values.museumHeritage.title,
      desc: t.about.values.museumHeritage.desc,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
      imageHint: "pearl history"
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

        {/* NEW HEADER SECTION: SISTEM GDP */}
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

        {/* SKEWED IMAGE FRAME SECTION - AS REQUESTED */}
        <div className="max-w-5xl mx-auto mb-20 px-4 md:px-0 animate-fade-in [animation-delay:300ms]">
          <div className="relative w-full aspect-[21/9] overflow-hidden rounded-[2.5rem] transform -skew-x-12 border-8 border-white shadow-2xl shadow-primary/10 group">
            <div className="absolute inset-0 transform skew-x-12 scale-125 transition-transform duration-1000 group-hover:scale-110">
              <Image
                src={teamImage.imageUrl}
                alt={teamImage.description}
                fill
                className="object-cover"
                data-ai-hint={teamImage.imageHint}
              />
              {/* Overlay inside frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
            </div>
            {/* Glossy line effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/20 blur-sm" />
          </div>
        </div>

        {/* Values Carousel Section */}
        <div className="relative px-4 md:px-12 mb-24 mt-20">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative group/carousel"
          >
            <CarouselContent className="-ml-4">
              {values.map((value, i) => (
                <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-background/50 border-none shadow-sm hover:shadow-xl transition-all group animate-fade-in overflow-hidden h-full flex flex-col">
                    {value.imageUrl && (
                      <Link href={value.href} className="block relative aspect-[4/3] overflow-hidden p-4">
                        {/* Skewed Frame for Small Images */}
                        <div className="relative w-full h-full transform -skew-x-6 rounded-[1.5rem] border-4 border-white shadow-lg overflow-hidden transition-all duration-500 group-hover:skew-x-0">
                          <div className="absolute inset-0 transform skew-x-6 scale-125 transition-transform duration-700 group-hover:skew-x-0 group-hover:scale-110">
                            <Image 
                              src={value.imageUrl}
                              alt={value.title}
                              fill
                              className="object-cover"
                              data-ai-hint={value.imageHint}
                            />
                            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </div>
                        </div>
                      </Link>
                    )}
                    <CardContent className="p-8 flex flex-col flex-1">
                      <div className="space-y-4 flex-1">
                        <Link href={value.href} className="block">
                          <h4 className="text-xl font-light text-primary hover:text-secondary transition-colors cursor-pointer tracking-widest uppercase">
                            {value.title}
                          </h4>
                        </Link>
                        {!isHomePage && (
                          <p className="text-muted-foreground text-sm leading-relaxed font-light italic tracking-wide">{value.desc}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <CarouselPrevious className="hidden md:flex -left-4 md:-left-12 h-14 w-14 border-primary/10 bg-white/90 backdrop-blur-sm hover:bg-primary hover:text-white transition-all duration-300 shadow-xl rounded-full z-30 top-[40%]" />
            <CarouselNext className="hidden md:flex -right-4 md:-right-12 h-14 w-14 border-primary/10 bg-white/90 backdrop-blur-sm hover:bg-primary hover:text-white transition-all duration-300 shadow-xl rounded-full z-30 top-[40%]" />
          </Carousel>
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
                <h4 className="text-xl font-light text-primary mb-2 tracking-widest uppercase">{t.about.profileTitle}</h4>
                <p className="text-muted-foreground leading-relaxed font-light italic">
                  {t.about.profileText}
                </p>
              </div>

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

              <div>
                <h4 className="text-xl font-light text-secondary mb-2 tracking-widest uppercase">{t.about.visionTitle}</h4>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line font-light italic">
                  {t.about.visionText}
                </p>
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
