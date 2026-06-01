"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Users, ArrowLeft, Briefcase, ShieldCheck, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function DirectorsPage() {
  const { t, language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isIndonesian = language === "ID";
  const governanceData = {
    subtitle: isIndonesian ? "Tata Kelola Perusahaan & Direktori Kantor" : "Corporate Governance & Office Directory",
    backToAbout: isIndonesian ? "Kembali ke Tentang Kami" : "Back to About",
    items: [
      { 
        name: isIndonesian ? "Kantor Kepemimpinan Eksekutif" : "Office of Executive Leadership", 
        role: isIndonesian ? "Strategi Sistemik & Kepatuhan RWA" : "Strategic Strategy & RWA Compliance", 
        desc: isIndonesian 
          ? "Mengarahkan ekspansi ekosistem, kerangka kerja kepatuhan Real World Asset (RWA), dan hubungan perdagangan mewah global." 
          : "Directs ecosystem expansions, Real World Asset (RWA) compliance frameworks, and global luxury trade relationships." 
      },
      { 
        name: isIndonesian ? "Kantor Tata Kelola Strategis" : "Office of Strategic Governance", 
        role: isIndonesian ? "Arsitektur Teknologi & Integritas Node" : "Technology Architecture & Node Integrity", 
        desc: isIndonesian 
          ? "Mengawasi audit smart contract blockchain, protokol integrasi RFID, dan sistem data terdesentralisasi." 
          : "Supervises blockchain smart contract audits, RFID integration protocols, and decentralized data systems." 
      },
      { 
        name: isIndonesian ? "Kantor Keunggulan Operasional" : "Office of Operations Excellence", 
        role: isIndonesian ? "Jaringan Akuakultur & Logistik" : "Aquaculture Grid & Logistics", 
        desc: isIndonesian 
          ? "Mengelola standar budidaya lepas pantai di Lombok, telemetri keamanan pertanian, dan rantai pasokan Brankas-ke-Konsierge." 
          : "Manages offshore cultivation standards in Lombok, farm security telemetry, and Vault-to-Concierge supply chains." 
      }
    ],
    quote: isIndonesian 
      ? "Struktur tata kelola kami dibangun di atas transparansi, audit teknologi, dan akuntabilitas mutlak kepada mitra kami."
      : "Our governance structure is built on transparency, technological auditing, and absolute accountability to our partners."
  };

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
                {governanceData.backToAbout}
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
                    {governanceData.subtitle}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {governanceData.items.map((director: any, i: number) => (
                    <Card key={i} className="border-none bg-primary/5 rounded-[2rem] overflow-hidden group hover:bg-primary/10 transition-all duration-500">
                      <div className="relative aspect-square flex items-center justify-center bg-primary text-secondary overflow-hidden border-b border-border/10">
                        {i === 0 && <Briefcase className="w-16 h-16 md:w-20 md:h-20 transition-transform duration-700 group-hover:scale-110" />}
                        {i === 1 && <ShieldCheck className="w-16 h-16 md:w-20 md:h-20 transition-transform duration-700 group-hover:scale-110" />}
                        {i === 2 && <Cpu className="w-16 h-16 md:w-20 md:h-20 transition-transform duration-700 group-hover:scale-110" />}
                      </div>
                      <CardContent className="p-6 text-center space-y-2">
                        <h3 className="text-base font-bold text-primary uppercase tracking-wide leading-tight min-h-[2.5rem] flex items-center justify-center">{director.name}</h3>
                        <p className="text-secondary text-[10px] font-bold uppercase tracking-widest leading-normal min-h-[2rem] flex items-center justify-center">{director.role}</p>
                        <p className="text-muted-foreground text-xs font-light italic leading-relaxed pt-2">
                          {director.desc}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden shadow-xl text-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <p className="text-lg font-light italic leading-relaxed max-w-2xl mx-auto">
                    "{governanceData.quote}"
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