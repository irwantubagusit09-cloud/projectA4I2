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
    PlaceHolderImages.find(img => img.id === "product-genesis-core"),
    PlaceHolderImages.find(img => img.id === "product-nft-cert"),
    PlaceHolderImages.find(img => img.id === "product-obsidian-wallet"),
    PlaceHolderImages.find(img => img.id === "digital-pearl"),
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-24 max-w-[1600px] mx-auto">
            {t.shop.items.map((product: any, i: number) => {
              const productImage = productImages[i];
              return (
                <Card key={i} className="border-none shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] bg-white rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    {productImage && <Image src={productImage.imageUrl} alt={product.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" priority={i < 4} />}
                  </div>
                  <CardContent className="p-8 space-y-4 flex-1">
                    <h3 className="text-lg font-light text-primary group-hover:text-secondary transition-colors leading-tight uppercase tracking-wide">{product.name}</h3>
                    <p className="text-2xl font-light text-secondary tracking-tighter">{product.price}</p>
                    <p className="text-sm text-foreground/60 leading-relaxed font-light italic line-clamp-3">{product.desc}</p>
                  </CardContent>
                  <CardFooter className="px-8 pb-8 pt-0 flex flex-col space-y-4">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 h-auto text-sm group font-light transition-all">
                      {t.shop.buyNow} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="ghost" className="w-full text-foreground/40 hover:text-primary text-[10px] tracking-widest uppercase font-bold">{t.shop.viewDetails}</Button>
                  </CardFooter>
                </Card>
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