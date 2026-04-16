
"use client";

import { useLanguage } from "@/context/language-context";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function RarePearlExchange() {
  const { t } = useLanguage();
  const data = t.rarePearlExchange;

  return (
    <section className="pt-8 pb-16 bg-gradient-to-br from-[#FDFBF7] via-[#FFF9F2] to-[#FFF0E5] relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-widest">
            {data.title}
          </h2>
          <p className="text-xl text-muted-foreground font-light italic max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {data.features.map((feature: any, i: number) => {
            return (
              <div key={i} className="space-y-4 text-center animate-fade-in" style={{ animationDelay: `${i * 200}ms` }}>
                <h3 className="text-lg font-bold text-primary uppercase tracking-[0.2em]">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light italic leading-relaxed max-w-[280px] mx-auto">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Price Title Section - Spasi ditingkatkan dari mt-20 ke mt-32 */}
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto mt-32 mb-8">
          {/* Column 1: Pearl Price This Month */}
          <div className="text-center animate-fade-in [animation-delay:400ms]">
            <h3 className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.4em]">
              {data.priceTitle}
            </h3>
            <div className="w-8 h-px bg-secondary/40 mx-auto mt-4 mb-4" />
            <p className="text-primary text-sm font-medium tracking-wide">
              {data.monthlyPriceValue}
            </p>
          </div>
          
          {/* Column 2: Buy Price */}
          <div className="text-center animate-fade-in [animation-delay:500ms]">
            <h3 className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.4em]">
              {data.buyPriceTitle}
            </h3>
            <div className="w-8 h-px bg-secondary/40 mx-auto mt-4 mb-4" />
            <p className="text-secondary text-sm font-bold tracking-widest">
              {data.buyPriceValue}
            </p>
          </div>

          {/* Column 3: Sell Price */}
          <div className="text-center animate-fade-in [animation-delay:600ms]">
            <h3 className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.4em]">
              {data.sellPriceTitle}
            </h3>
            <div className="w-8 h-px bg-secondary/40 mx-auto mt-4 mb-4" />
            <p className="text-primary text-sm font-medium tracking-wide">
              {data.sellPriceValue}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8 animate-fade-in [animation-delay:600ms]">
          <Button asChild size="lg" className="rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] group bg-primary hover:bg-primary/90 shadow-xl shadow-primary/10 transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <Link href="/shop/loose-pearl" className="flex items-center gap-3">
              {data.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <Link href="/register">
              {data.startNow}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
