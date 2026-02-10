"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, History, Gem, Star, Target, ArrowRight, Award, FileCheck, Library, Building2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";

interface AboutProps {
  isHomePage?: boolean;
}

export function About({ isHomePage = false }: AboutProps) {
  const { t } = useLanguage();
  const officeImage = PlaceHolderImages.find(img => img.id === "about-office")!;

  const values = [
    {
      title: t.about.values.integrity.title,
      desc: t.about.values.integrity.desc,
      icon: ShieldCheck,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
      imageHint: "natural pearl"
    },
    {
      title: t.about.values.excellence.title,
      desc: t.about.values.excellence.desc,
      icon: Gem,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "digital-pearl")?.imageUrl,
      imageHint: "luxury jewelry"
    },
    {
      title: t.about.values.stability.title,
      desc: t.about.values.stability.desc,
      icon: Star,
      href: "/news",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
      imageHint: "luxury emerald"
    },
    {
      title: t.about.values.whoWeAre.title,
      desc: t.about.values.whoWeAre.desc,
      icon: Users,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
      imageHint: "luxury pearl"
    },
    {
      title: t.about.values.ourAuthority.title,
      desc: t.about.values.ourAuthority.desc,
      icon: Award,
      href: "/governance",
      imageUrl: officeImage.imageUrl,
      imageHint: "luxury office"
    },
    {
      title: t.about.values.digitalCertificate.title,
      desc: t.about.values.digitalCertificate.desc,
      icon: FileCheck,
      href: "/projects",
      imageUrl: PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
      imageHint: "digital certificate"
    },
    {
      title: t.about.values.museumHeritage.title,
      desc: t.about.values.museumHeritage.desc,
      icon: Library,
      href: "/pearl-details",
      imageUrl: PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
      imageHint: "natural pearl"
    }
  ];

  function ShieldCheck({ className }: { className?: string }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-gold font-bold uppercase tracking-widest text-sm animate-fade-in">{t.about.legacy}</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms]">{t.about.title}</h3>
          <p className="text-muted-foreground text-lg animate-fade-in [animation-delay:400ms]">
            {t.about.description}
          </p>
        </div>

        {/* Video Section 1 (Top) */}
        <div className="max-w-5xl mx-auto mb-12 animate-scale-in">
          <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-black group">
            <video 
              key={isHomePage ? "home-video" : "about-video"}
              className="w-full h-full object-cover"
              controls
              playsInline
              poster={isHomePage ? "/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2019.23.16.jpeg" : "/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2011.17.03.jpeg"}
            >
              <source 
                src={isHomePage ? "/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2019.03.24.mp4" : "/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2017.25.21.mp4"} 
                type="video/mp4" 
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Video Section 2 (Bottom) - Hidden on Home Page */}
        {!isHomePage && (
          <div className="max-w-5xl mx-auto mb-24 animate-scale-in">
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
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Building2 className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">{t.about.profileTitle}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.about.profileText}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <History className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">{t.about.historyTitle}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.about.historyText}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Users className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">{t.about.teamTitle}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.about.teamText}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Target className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary mb-2">{t.about.visionTitle}</h4>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {t.about.visionText}
                  </p>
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <Card key={i} className="bg-background/50 border-none shadow-sm hover:shadow-md transition-all group animate-fade-in overflow-hidden" style={{ animationDelay: `${700 + (i * 100)}ms` }}>
              {value.imageUrl && (
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={value.imageUrl}
                    alt={value.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={value.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              )}
              <CardContent className="p-8 flex flex-col h-full">
                <div className="space-y-4 flex-1">
                  {!isHomePage && (
                    <value.icon className="w-10 h-10 text-secondary transition-transform group-hover:scale-110" />
                  )}
                  <h4 className="text-xl font-bold text-primary">{value.title}</h4>
                  {!isHomePage && (
                    <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                  )}
                </div>
                <div className="pt-6">
                  <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-secondary hover:bg-transparent group/btn font-bold gap-2">
                    <Link href={value.href}>
                      {t.about.readMore} <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
