"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Users, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function DirectorsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const directors = [
    {
      name: "Alex Sterling",
      role: "Chief Executive Officer",
      desc: "Visionary leader with 20 years of experience in the luxury pearl industry and digital transformation.",
      image: "https://picsum.photos/seed/director1/400/400"
    },
    {
      name: "Sarah Jenkins",
      role: "Chief Technology Officer",
      desc: "Expert in blockchain architecture and sustainable ocean-tech integration.",
      image: "https://picsum.photos/seed/director2/400/400"
    },
    {
      name: "Budi Santoso",
      role: "Operations Director",
      desc: "Veteran cultivator ensuring the highest standards across our Lombok pearl farms.",
      image: "https://picsum.photos/seed/director3/400/400"
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 transform translate-x-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/about">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.legalCompany.backToAbout}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/10">
                    <Users className="w-10 h-10 text-secondary" />
                  </div>
                  <h1 className="text-3xl md:text-5xl font-light text-primary tracking-widest uppercase">
                    {t.about.boardOfDirectors}
                  </h1>
                  <p className="text-xl text-muted-foreground font-light italic">
                    {t.direksi.subtitle}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {directors.map((director, i) => (
                    <Card key={i} className="border-none bg-primary/5 rounded-[2rem] overflow-hidden group hover:bg-primary/10 transition-all duration-500">
                      <div className="relative aspect-square overflow-hidden">
                        <Image 
                          src={director.image} 
                          alt={director.name} 
                          fill 
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          data-ai-hint="corporate portrait"
                        />
                      </div>
                      <CardContent className="p-6 text-center space-y-2">
                        <h3 className="text-lg font-bold text-primary uppercase tracking-wide">{director.name}</h3>
                        <p className="text-secondary text-xs font-bold uppercase tracking-widest">{director.role}</p>
                        <p className="text-muted-foreground text-sm font-light italic leading-relaxed pt-2">
                          {director.desc}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden shadow-xl text-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <p className="text-lg font-light italic leading-relaxed max-w-2xl mx-auto">
                    "Kepemimpinan kami didasarkan pada integritas, inovasi, dan komitmen mendalam terhadap kelestarian ekosistem mutiara."
                  </p>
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
