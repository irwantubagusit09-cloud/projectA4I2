"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingBag, Gem, ArrowRight, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ShopPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const productImages = [
    PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase"),
    PlaceHolderImages.find(img => img.id === "farmer-main"),
    PlaceHolderImages.find(img => img.id === "product-nft-cert"),
    PlaceHolderImages.find(img => img.id === "product-obsidian-wallet"),
    PlaceHolderImages.find(img => img.id === "museum-heritage"),
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="flex justify-center animate-fade-in">
              <div className="w-56 h-56 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-2xl overflow-hidden transition-transform hover:scale-105 relative">
                <Image src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" alt="Logo" fill className="object-cover" priority />
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.shop.badge}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight">{t.shop.title}</h1>
            <p className="text-xl md:text-2xl text-foreground font-light leading-relaxed max-w-2xl mx-auto italic">{t.shop.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10 mt-24 max-w-[1800px] mx-auto">
            {t.shop.items.map((product: any, i: number) => {
              const productImage = productImages[i];
              return (
                <div key={i} className="flex flex-col space-y-6 group animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                  {/* Square Box Container for Image */}
                  <div className="relative aspect-square p-3 bg-white shadow-2xl border border-primary/5 rounded-sm transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-primary/10">
                    <div className="relative w-full h-full overflow-hidden bg-muted">
                      {productImage && (
                        <Image 
                          src={productImage.imageUrl} 
                          alt={product.name} 
                          fill 
                          className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                          priority={i < 5} 
                        />
                      )}
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>

                  {/* Clean Text Content Below Box */}
                  <div className="space-y-3 px-2">
                    <h3 className="text-xs font-bold text-primary/40 uppercase tracking-[0.2em] group-hover:text-secondary transition-colors">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-light text-primary tracking-tighter">{product.price}</p>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-[10px] font-bold tracking-widest uppercase text-secondary hover:bg-transparent hover:text-primary group/btn">
                        {t.shop.buyNow} <ArrowRight className="ml-1 w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                    <p className="text-[10px] text-foreground/40 leading-relaxed font-light italic line-clamp-2">{product.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-40 max-w-5xl mx-auto">
            <Card className="border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] bg-white rounded-[4rem] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-16 bg-primary text-white flex flex-col justify-center space-y-8 relative overflow-hidden">
                  <h2 className="text-3xl md:text-4xl font-light text-secondary">{t.shop.inquiry.title}</h2>
                  <p className="text-white/80 text-xl font-light">{t.shop.inquiry.subtitle}</p>
                  <div className="pt-12 flex items-center space-x-6">
                    <Gem className="w-8 h-8 text-secondary" />
                    <div>
                      <p className="text-sm font-light uppercase tracking-widest text-secondary">{t.shop.inquiry.conciergeLabel}</p>
                      <p className="text-white/40 text-xs">{t.shop.inquiry.conciergeSub}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-16">
                  {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-8 text-center animate-in zoom-in-95">
                      <CheckCircle2 className="w-14 h-14 text-green-600" />
                      <div className="space-y-4">
                        <p className="text-primary font-light text-2xl">{t.shop.inquiry.success}</p>
                        <p className="text-muted-foreground font-light">{t.shop.inquiry.successSub}</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label className="text-xs font-light uppercase tracking-widest text-foreground/40">{t.shop.inquiry.name}</Label>
                          <Input required className="rounded-2xl h-14" />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-xs font-light uppercase tracking-widest text-foreground/40">{t.shop.inquiry.email}</Label>
                          <Input type="email" required className="rounded-2xl h-14" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-light uppercase tracking-widest text-foreground/40">{t.shop.inquiry.product}</Label>
                        <Input className="rounded-2xl h-14" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-light uppercase tracking-widest text-foreground/40">{t.shop.inquiry.message}</Label>
                        <Textarea required className="rounded-2xl min-h-[150px]" />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-8 h-auto font-light text-xl group shadow-lg">
                        {t.shop.inquiry.submit} <Send className="ml-3 w-6 h-6 transition-transform" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}