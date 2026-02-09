
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Shield, BookOpen, Scale, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function GovernancePage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-20">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <Shield className="w-4 h-4 text-secondary" />
              <span>Governance</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">
              {t.nav.governance}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Prinsip-prinsip etika dan standar operasional yang mendasari setiap keputusan di Genesis Digital Pearl.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                icon: BookOpen, 
                title: "Etika Bisnis", 
                desc: "Kami menjunjung tinggi integritas dalam setiap interaksi, memastikan transparansi penuh bagi semua pemangku kepentingan." 
              },
              { 
                icon: Scale, 
                title: "Kepatuhan Regulasi", 
                desc: "Seluruh sistem digital kami dirancang untuk mematuhi standar hukum internasional dan perlindungan data global." 
              },
              { 
                icon: Shield, 
                title: "Keamanan Aset", 
                desc: "Protokol keamanan berlapis untuk melindungi aset fisik dan digital dalam ekosistem mutiara laut selatan." 
              },
              { 
                icon: Award, 
                title: "Standar Kualitas", 
                desc: "Komitmen kami terhadap keunggulan diukur melalui audit berkala dan sertifikasi industri tingkat atas." 
              }
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-lg bg-white rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                <CardContent className="p-10 space-y-6">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <item.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary">{item.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
