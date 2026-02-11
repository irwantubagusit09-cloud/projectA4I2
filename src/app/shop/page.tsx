"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingBag, Gem, ArrowRight, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Link from "next/link";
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
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Corporate Logo Header */}
            <div className="flex justify-center animate-fade-in">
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

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.shop.badge}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight">
              {t.shop.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground font-light leading-relaxed max-w-2xl mx-auto italic">
              {t.shop.description}
            </p>
          </div>

          {/* Product Grid - 2 Columns for elegance and size */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-24 max-w-7xl mx-auto">
            {t.shop.items.map((product: any, i: number) => {
              const productImage = productImages[i];
              return (
                <Card key={i} className="border-none shadow-[0_32px_64px_-15px_rgba(0,0,0,0.15)] bg-white rounded-[3.5rem] overflow-hidden group hover:-translate-y-4 transition-all duration-700">
                  <div className="aspect-[4/3] bg-white relative overflow-hidden p-20">
                    {productImage && (
                      <Image 
                        src={productImage.imageUrl} 
                        alt={productImage.description} 
                        fill 
                        className="object-contain transition-transform duration-1000 group-hover:scale-105"
                        data-ai-hint={productImage.imageHint}
                        priority={i < 2}
                      />
                    )}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none" />
                  </div>
                  <CardContent className="p-16 space-y-8">
                    <div className="space-y-4">
                      <h3 className="text-3xl font-light text-primary group-hover:text-secondary transition-colors leading-tight">
                        {product.name}
                      </h3>
                      <div className="h-1 w-20 bg-secondary/30 rounded-full group-hover:w-32 transition-all duration-500" />
                    </div>
                    <p className="text-4xl font-light text-secondary tracking-tighter">{product.price}</p>
                    <p className="text-xl text-foreground/80 leading-relaxed font-light">
                      {product.desc}
                    </p>
                  </CardContent>
                  <CardFooter className="px-16 pb-16 pt-0 flex flex-col space-y-6">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-[2rem] py-10 h-auto text-2xl group font-light shadow-xl shadow-primary/10 transition-all hover:shadow-2xl">
                      {t.shop.buyNow}
                      <ArrowRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                    </Button>
                    <Button variant="ghost" className="w-full text-foreground/40 hover:text-primary text-lg tracking-widest uppercase font-light">
                      {t.shop.viewDetails}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {/* Exclusive Inquiry Form Section */}
          <div className="mt-40 max-w-5xl mx-auto">
            <Card className="border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] bg-white rounded-[4rem] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-16 bg-primary text-white flex flex-col justify-center space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <h2 className="text-3xl md:text-4xl font-light font-headline leading-tight text-secondary">{t.shop.inquiry.title}</h2>
                  <p className="text-white/80 text-xl leading-relaxed font-light">
                    {t.shop.inquiry.subtitle}
                  </p>
                  <div className="pt-12 flex items-center space-x-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Gem className="w-8 h-8 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-light uppercase tracking-[0.2em] text-secondary">{t.shop.inquiry.conciergeLabel}</p>
                      <p className="text-white/40 text-xs">Exclusively for Private Collectors</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-16">
                  {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-8 text-center animate-in zoom-in-95">
                      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-14 h-14 text-green-600" />
                      </div>
                      <div className="space-y-4">
                        <p className="text-primary font-light text-2xl">{t.shop.inquiry.success}</p>
                        <p className="text-muted-foreground font-light">Our private concierge will contact you shortly.</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label htmlFor="shop-name" className="text-xs font-light uppercase tracking-[0.2em] text-foreground/40">{t.shop.inquiry.name}</Label>
                          <Input 
                            id="shop-name" 
                            required 
                            className="rounded-2xl border-primary/10 bg-background/50 focus:border-secondary h-14 px-6 text-lg font-light"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label htmlFor="shop-email" className="text-xs font-light uppercase tracking-[0.2em] text-foreground/40">{t.shop.inquiry.email}</Label>
                          <Input 
                            id="shop-email" 
                            type="email" 
                            required 
                            className="rounded-2xl border-primary/10 bg-background/50 focus:border-secondary h-14 px-6 text-lg font-light"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="shop-product" className="text-xs font-light uppercase tracking-[0.2em] text-foreground/40">{t.shop.inquiry.product}</Label>
                        <Input 
                          id="shop-product" 
                          className="rounded-2xl border-primary/10 bg-background/50 focus:border-secondary h-14 px-6 text-lg font-light"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="shop-message" className="text-xs font-light uppercase tracking-[0.2em] text-foreground/40">{t.shop.inquiry.message}</Label>
                        <Textarea 
                          id="shop-message" 
                          required 
                          className="rounded-2xl border-primary/10 bg-background/50 focus:border-secondary min-h-[150px] p-6 text-lg font-light"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-8 h-auto font-light text-xl group shadow-lg">
                        {t.shop.inquiry.submit}
                        <Send className="ml-3 w-6 h-6 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-32 text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-12 py-8 h-auto text-xl gap-3 border-primary/20 hover:bg-primary/5 group font-light">
              <Link href="/">
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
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
