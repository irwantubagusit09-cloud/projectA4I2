
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingBag, Gem, ShieldCheck, Cpu, ArrowRight, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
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
              <div className="w-44 h-44 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-xl overflow-hidden transition-transform hover:scale-105 relative">
                <Image 
                  src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                  alt="Genesis Digital Pearl Logo" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.shop.badge}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
              {t.shop.title}
            </h1>
            
            <p className="text-xl text-foreground font-bold leading-relaxed max-w-2xl mx-auto">
              {t.shop.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mt-24 max-w-6xl mx-auto">
            {t.shop.items.map((product: any, i: number) => {
              const productImage = productImages[i];
              return (
                <Card key={i} className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden group hover:-translate-y-3 transition-all duration-500">
                  <div className="h-96 bg-muted relative overflow-hidden">
                    {productImage && (
                      <Image 
                        src={productImage.imageUrl} 
                        alt={productImage.description} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={productImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
                    <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                  </div>
                  <CardContent className="p-12 space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-3xl font-bold text-primary group-hover:text-secondary transition-colors">
                        {product.name}
                      </h3>
                    </div>
                    <p className="text-4xl font-bold text-secondary">{product.price}</p>
                    <p className="text-lg text-foreground leading-relaxed">
                      {product.desc}
                    </p>
                  </CardContent>
                  <CardFooter className="px-12 pb-12 pt-0 flex flex-col space-y-4">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-8 h-auto text-xl group font-bold">
                      {t.shop.buyNow}
                      <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="ghost" className="w-full text-foreground hover:text-primary text-lg">
                      {t.shop.viewDetails}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {/* Exclusive Inquiry Form Section */}
          <div className="mt-32 max-w-4xl mx-auto">
            <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden border border-primary/5">
              <div className="grid md:grid-cols-2">
                <div className="p-12 bg-primary text-white flex flex-col justify-center space-y-6">
                  <h2 className="text-3xl font-bold font-headline">{t.shop.inquiry.title}</h2>
                  <p className="text-white text-lg leading-relaxed">
                    {t.shop.inquiry.subtitle}
                  </p>
                  <div className="pt-8 flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                      <Gem className="w-6 h-6 text-secondary" />
                    </div>
                    <p className="text-sm font-medium uppercase tracking-widest text-secondary">{t.shop.inquiry.conciergeLabel}</p>
                  </div>
                </div>
                
                <div className="p-12">
                  {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-6 text-center animate-in zoom-in-95">
                      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-12 h-12 text-green-600" />
                      </div>
                      <p className="text-primary font-bold text-lg">{t.shop.inquiry.success}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="shop-name" className="text-xs font-bold uppercase tracking-wider text-foreground">{t.shop.inquiry.name}</Label>
                        <Input 
                          id="shop-name" 
                          required 
                          className="rounded-xl border-primary/10 bg-background/50 focus:border-secondary h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shop-email" className="text-xs font-bold uppercase tracking-wider text-foreground">{t.shop.inquiry.email}</Label>
                        <Input 
                          id="shop-email" 
                          type="email" 
                          required 
                          className="rounded-xl border-primary/10 bg-background/50 focus:border-secondary h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shop-product" className="text-xs font-bold uppercase tracking-wider text-foreground">{t.shop.inquiry.product}</Label>
                        <Input 
                          id="shop-product" 
                          className="rounded-xl border-primary/10 bg-background/50 focus:border-secondary h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shop-message" className="text-xs font-bold uppercase tracking-wider text-foreground">{t.shop.inquiry.message}</Label>
                        <Textarea 
                          id="shop-message" 
                          required 
                          className="rounded-xl border-primary/10 bg-background/50 focus:border-secondary min-h-[100px]"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 h-auto font-bold text-lg group">
                        {t.shop.inquiry.submit}
                        <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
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
