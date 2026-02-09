
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Download, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function IRDeckPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:text-secondary group transition-colors">
              <Link href="/investor">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.irDeck.backToInvestor}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="flex flex-col md:flex-row items-start justify-between gap-8">
                  <div className="space-y-6 max-w-2xl">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
                      <FileText className="w-4 h-4" />
                      <span>Document Hub</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                      {t.irDeck.title}
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                      {t.irDeck.description}
                    </p>
                  </div>
                  
                  <div className="w-full md:w-auto">
                    <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-8 h-auto text-lg gap-3 shadow-lg shadow-primary/20 group">
                      <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                      {t.investor.transparency.downloadCta}
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-12 pt-12 border-t border-border">
                  {[
                    { title: t.irDeck.sections.financials, desc: "Detailed quarterly earnings, revenue growth, and profit margins." },
                    { title: t.irDeck.sections.roadmap, desc: "Visual representation of our upcoming technological innovations." },
                    { title: t.irDeck.sections.governance, desc: "Our commitment to ethical business and corporate responsibility." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-4 group">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <CheckCircle2 className="w-6 h-6 text-secondary" />
                      </div>
                      <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
                  <p className="text-primary font-medium italic">
                    {t.irDeck.downloadNotice}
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
