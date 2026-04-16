
"use client";

import { useLanguage } from "@/context/language-context";
import { Gem, ShieldCheck, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export function RarePearlExchange() {
  const { t } = useLanguage();
  const data = t.rarePearlExchange;

  const icons = [ShieldCheck, Globe, Gem];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
            <Gem className="w-3 h-3 text-secondary" />
            <span>{data.badge}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-widest">
            {data.title}
          </h2>
          <p className="text-xl text-muted-foreground font-light italic max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {data.features.map((feature: any, i: number) => {
            const Icon = icons[i];
            return (
              <Card key={i} className="border-none shadow-xl bg-background rounded-[2.5rem] group hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                <CardContent className="p-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors uppercase tracking-widest">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-light italic leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-5 justify-center pt-16 animate-fade-in [animation-delay:400ms]">
          <Button asChild size="lg" className="rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] group bg-primary hover:bg-primary/90 shadow-xl shadow-primary/10 transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <Link href="/shop/loose-pearl" className="flex items-center gap-3">
              {data.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <Link href="/investor">
              {data.startNow}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
