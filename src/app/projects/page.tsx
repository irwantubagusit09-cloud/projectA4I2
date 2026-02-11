"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Layers, Globe, Zap, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Page Hero */}
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-light uppercase tracking-widest">
              <Briefcase className="w-4 h-4 text-secondary" />
              <span>{t.projects.badge}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight">
              {t.projects.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed font-light italic">
              {t.projects.description}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-24">
            {t.projects.items.map((project: any, i: number) => (
              <Card key={i} className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                <CardContent className="p-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      {i === 0 ? <Layers className="text-secondary w-7 h-7" /> : 
                       i === 1 ? <Zap className="text-secondary w-7 h-7" /> : 
                       <Globe className="text-secondary w-7 h-7" />}
                    </div>
                    <span className="text-[10px] font-light uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl font-light text-primary group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed font-light">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-4">
                    <Button variant="ghost" className="p-0 text-primary hover:text-secondary hover:bg-transparent group/btn font-light gap-2">
                      {t.projects.viewDetails} <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 py-7 h-auto text-lg gap-2 border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 font-light">
              <Link href="/">
                <ArrowLeft className="w-5 h-5" />
                {t.investor.backToHome}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}