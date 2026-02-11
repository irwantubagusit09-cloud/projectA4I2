"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { ArrowLeft, TrendingUp, DollarSign, PieChart, BarChart3, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinancialsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const financialMetrics = [
    {
      title: t.financials.metrics.revenue,
      value: "+45%",
      desc: "Year-over-year revenue growth in the luxury digital asset sector.",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: t.financials.metrics.ebitda,
      value: "32%",
      desc: "Robust profitability sustained through operational excellence.",
      icon: DollarSign,
      color: "text-secondary"
    },
    {
      title: t.financials.metrics.assets,
      value: "$250M+",
      desc: "Total value of physical and digital assets under management.",
      icon: ShieldCheck,
      color: "text-primary"
    },
    {
      title: t.financials.metrics.efficiency,
      value: "94%",
      desc: "Cost-to-revenue efficiency across global operations.",
      icon: BarChart3,
      color: "text-blue-600"
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform -translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/investor/ir-deck">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.financials.backToIRDeck}
              </Link>
            </Button>
            
            <div className="text-center space-y-8 mb-20">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                <PieChart className="w-4 h-4" />
                <span>{t.financials.badge}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight">
                {t.financials.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
                {t.financials.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {financialMetrics.map((metric, i) => (
                <Card key={i} className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                  <CardContent className="p-10 space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <metric.icon className={`w-7 h-7 ${metric.color}`} />
                      </div>
                      <span className="text-3xl font-light text-primary tracking-tighter">
                        {metric.value}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-light text-primary">{metric.title}</h3>
                      <p className="text-muted-foreground leading-relaxed font-light">
                        {metric.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Strategy Insight Card */}
            <Card className="bg-primary text-white border-none rounded-[3rem] overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <CardHeader className="p-12 pb-0">
                <CardTitle className="text-2xl text-secondary font-light">Strategic Investment Outlook</CardTitle>
              </CardHeader>
              <CardContent className="p-12 space-y-6">
                <p className="text-lg text-primary-foreground/80 leading-relaxed font-light">
                  Our capital allocation strategy prioritizes the expansion of AI-driven cultivation centers and the global scaling of our digital trade infrastructure. We maintain a conservative leverage ratio to ensure long-term stability while pursuing high-growth market opportunities in Asia and Europe.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-light uppercase tracking-widest">
                    Low Leverage
                  </div>
                  <div className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-light uppercase tracking-widest">
                    High ROI
                  </div>
                  <div className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-light uppercase tracking-widest">
                    Sustainable Growth
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
