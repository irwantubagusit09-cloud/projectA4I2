"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

interface PrivateBetaAccessProps {
  moduleName?: string;
}

export function PrivateBetaAccess({ moduleName }: PrivateBetaAccessProps) {
  return (
    <main className="min-h-screen bg-background flex flex-col animate-fade-in">
      <Navbar />
      <section className="flex-1 pt-40 pb-24 relative overflow-hidden flex items-center justify-center">
        {/* Background Decorative Accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-md mx-auto space-y-8">
            <Button 
              asChild 
              variant="ghost" 
              className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light"
            >
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
            </Button>

            <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
              <CardHeader className="space-y-6 pt-12 pb-8 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center border border-secondary/20 shadow-xl overflow-hidden relative">
                    <Image 
                      src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                      alt="GDP Pearl Logo" 
                      fill
                      sizes="96px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-xl font-headline font-light text-primary uppercase tracking-widest leading-tight">
                    Genesis Digital Pearl Platform
                  </CardTitle>
                  <CardDescription className="font-light italic text-secondary text-xs uppercase tracking-widest mt-1">
                    {moduleName ? `${moduleName} • Private Beta` : "Private Beta Access Only"}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="px-10 pb-12 space-y-6 text-center font-light">
                <p className="text-sm text-primary/80 leading-relaxed text-center">
                  Our institutional digital twin custody vaults, asset swapping modules, e-commerce checkouts, and administrative panels are currently restricted. Access is granted exclusively to verified beta participants and corporate partners.
                </p>
                <div className="pt-2">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 font-bold uppercase tracking-widest shadow-lg shadow-primary/10 transition-transform active:scale-95 duration-300">
                    <a href="mailto:partnership@gdppearl.com?subject=Private%20Beta%20Access%20Request">
                      Request Beta Access
                    </a>
                  </Button>
                </div>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-4">
                  Inquiries: partnership@gdppearl.com
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
