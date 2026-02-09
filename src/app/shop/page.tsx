
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingBag, Gem, ShieldCheck, Cpu, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ShopPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const productIcons = [Gem, Cpu, ShieldCheck];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.shop.badge}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
              {t.shop.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {t.shop.description}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-24">
            {t.shop.items.map((product: any, i: number) => {
              const Icon = productIcons[i];
              return (
                <Card key={i} className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden group hover:-translate-y-3 transition-all duration-500">
                  <div className="h-64 bg-primary/5 relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                    <Icon className="w-24 h-24 text-secondary/40 group-hover:scale-110 group-hover:text-secondary transition-all duration-700" />
                  </div>
                  <CardContent className="p-10 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
                        {product.name}
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-secondary">{product.price}</p>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.desc}
                    </p>
                  </CardContent>
                  <CardFooter className="px-10 pb-10 pt-0 flex flex-col space-y-4">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 h-auto text-lg group">
                      {t.shop.buyNow}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="ghost" className="w-full text-muted-foreground hover:text-primary">
                      {t.shop.viewDetails}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          <div className="mt-24 text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 py-7 h-auto text-lg gap-2 border-primary/20 hover:bg-primary/5">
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
