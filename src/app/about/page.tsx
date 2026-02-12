
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function AboutPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const renderRfidText = (text: string) => {
    return text.split('\n\n').map((para, idx) => {
      const parts = para.split('. ');
      return (
        <span key={idx} className={idx > 0 ? "block mt-6 text-justify" : "block text-justify"}>
          <strong className="font-bold not-italic">{parts[0]}. </strong>
          {parts.slice(1).join('. ')}
        </span>
      );
    });
  };

  const backgroundImage = "/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg";

  return (
    <main className="min-h-screen bg-background relative">
      <Navbar />
      
      {/* Background Image Layer for the entire page - Opacity set to 100% for maximum visibility */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image 
          src={backgroundImage}
          alt="About Background"
          fill
          className="object-cover opacity-100"
          priority
        />
        {/* Very lightened gradient overlay to ensure text visibility while keeping image details */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20" />
      </div>

      <div className="relative z-10">
        {/* Page Hero with transparent background to let the image through */}
        <section className="relative pt-40 pb-20 overflow-hidden border-b border-border bg-transparent">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div className="flex justify-center animate-scale-in">
                <div className="w-56 h-56 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-2xl overflow-hidden transition-transform hover:scale-105 relative">
                  <Image 
                    src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                    alt="Genesis Digital Pearl Logo" 
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Lencana Company Profile - Kept with slight background for badge definition */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 border border-border text-primary text-[10px] font-bold uppercase tracking-[0.3em] animate-fade-in shadow-sm mx-auto">
                <span>{t.about.legacy}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-2xl md:text-3xl font-headline font-light text-white leading-tight animate-fade-in [animation-delay:200ms] tracking-widest uppercase py-1 inline-block px-6">
                  {t.about.title}
                </h1>
                <div className="text-lg text-white leading-relaxed animate-fade-in [animation-delay:400ms] font-light tracking-wide italic text-justify space-y-6 p-8 rounded-[2rem]">
                  <p>{t.about.description}</p>
                  <p className="indent-12">{t.about.description2}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Component Section */}
        <div className="bg-transparent">
          <About isHomePage={false} />
        </div>

        {/* Additional Values/Vision Section */}
        <section className="py-24 bg-primary/80 text-white backdrop-blur-md">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 animate-fade-in">
                <h2 className="text-2xl md:text-3xl font-light text-secondary tracking-widest uppercase">{t.about.integrationTitle}</h2>
                <div className="text-primary-foreground/90 text-lg leading-relaxed font-light italic text-justify">
                  {renderRfidText(t.about.rfidText)}
                </div>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div className="space-y-2">
                    <p className="text-3xl font-light text-secondary">2018</p>
                    <p className="text-sm uppercase tracking-widest text-primary-foreground/70 font-light">{t.about.historyTitle}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-light text-secondary">Elite</p>
                    <p className="text-sm uppercase tracking-widest text-primary-foreground/70 font-light">{t.about.teamTitle}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid gap-6">
                {[
                  { title: t.about.features.security.title, desc: t.about.features.security.desc },
                  { title: t.about.features.precision.title, desc: t.about.features.precision.desc }
                ].map((item, i) => (
                  <Card key={i} className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors animate-fade-in backdrop-blur-sm" style={{ animationDelay: `${(i + 1) * 200}ms` }}>
                    <CardContent className="p-8">
                      <div>
                        <h3 className="text-xl font-light mb-2 text-secondary tracking-wider uppercase">{item.title}</h3>
                        <p className="text-primary-foreground/80 leading-relaxed font-light italic">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
