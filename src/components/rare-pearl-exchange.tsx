
"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/language-context";
import { ArrowRight, ShieldCheck, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatCurrency, normalizePortfolio } from "@/lib/portfolio";

export function RarePearlExchange() {
  const { t } = useLanguage();
  const data = t.rarePearlExchange;
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const loadUserData = () => {
      const loggedInUsername = localStorage.getItem("username");
      if (!loggedInUsername) {
        setUserData(null);
        return;
      }

      if (loggedInUsername === "Admin") {
        setUserData({
          username: "Admin",
          status: "approved",
          level: "PLATINUM",
          balance: 125000,
          totalInvestment: 125000,
        });
        return;
      }

      const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
      setUserData(accounts.find((account: any) => account.username === loggedInUsername) || null);
    };

    loadUserData();
    window.addEventListener("storage", loadUserData);
    return () => window.removeEventListener("storage", loadUserData);
  }, []);

  const portfolio = normalizePortfolio(userData);
  const isApproved = userData?.status === "approved";

  return (
    <section className="pt-8 pb-16 bg-background relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-headline font-light text-emerald-600 leading-tight uppercase tracking-widest">
            {data.title}
          </h2>
          <p className="text-xl text-muted-foreground font-light italic max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {data.features.map((feature: any, i: number) => {
            return (
              <div key={i} className="space-y-4 text-center animate-fade-in" style={{ animationDelay: `${i * 200}ms` }}>
                <h3 className="text-lg font-bold text-primary uppercase tracking-[0.2em]">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light italic leading-relaxed max-w-[280px] mx-auto">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Price Section - Slimmed down and more distinct */}
      <div className="container mx-auto px-6 mt-24">
        <div className="bg-[#EAEAEA] py-8 px-6 md:px-12 rounded-[2.5rem] border border-primary/10 max-w-4xl mx-auto shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Column 1: Pearl Price This Month */}
            <div className="text-center animate-fade-in [animation-delay:400ms]">
              <h3 className="text-[9px] md:text-[10px] font-bold text-primary uppercase tracking-[0.4em] opacity-60">
                {data.priceTitle}
              </h3>
              <div className="w-6 h-px bg-secondary/30 mx-auto mt-2 mb-2" />
              <p className="text-primary text-[11px] md:text-xs font-medium tracking-wide italic">
                {data.monthlyPriceValue}
              </p>
            </div>
            
            {/* Column 2: Buy Price */}
            <div className="text-center animate-fade-in [animation-delay:500ms]">
              <h3 className="text-[9px] md:text-[10px] font-bold text-primary uppercase tracking-[0.4em] opacity-60">
                {data.buyPriceTitle}
              </h3>
              <div className="w-6 h-px bg-secondary/30 mx-auto mt-2 mb-2" />
              <p className="text-secondary text-[11px] md:text-xs font-bold tracking-widest">
                {data.buyPriceValue}
              </p>
            </div>

            {/* Column 3: Sell Price */}
            <div className="text-center animate-fade-in [animation-delay:600ms]">
              <h3 className="text-[9px] md:text-[10px] font-bold text-primary uppercase tracking-[0.4em] opacity-60">
                {data.sellPriceTitle}
              </h3>
              <div className="w-6 h-px bg-secondary/30 mx-auto mt-2 mb-2" />
              <p className="text-primary text-[11px] md:text-xs font-medium tracking-wide">
                {data.sellPriceValue}
              </p>
            </div>
          </div>
        </div>
      </div>

      {userData && (
        <div className="container mx-auto px-6 mt-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl border border-primary/10 bg-white/80 p-5 text-center shadow-lg">
              <ShieldCheck className="w-5 h-5 text-secondary mx-auto mb-2" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{data.accountLevelLabel}</p>
              <p className="text-primary font-light tracking-widest">{portfolio.level}</p>
            </div>
            <div className="rounded-3xl border border-primary/10 bg-white/80 p-5 text-center shadow-lg">
              <Wallet className="w-5 h-5 text-blue-600 mx-auto mb-2" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{data.availableBalanceLabel}</p>
              <p className="text-primary font-light">{formatCurrency(portfolio.balance)}</p>
            </div>
            <div className="rounded-3xl border border-primary/10 bg-white/80 p-5 text-center shadow-lg">
              <ArrowRight className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{data.swapStatusLabel}</p>
              <p className="text-primary font-light">{isApproved ? data.swapReadyLabel : data.swapAwaitingLabel}</p>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 relative z-10 pt-16">
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in [animation-delay:600ms]">
          <Button asChild size="lg" className="rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] group bg-primary hover:bg-primary/90 shadow-xl shadow-primary/10 transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <Link href="/shop/loose-pearl" className="flex items-center gap-3">
              {data.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-8 py-4 h-auto text-sm font-light uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 w-full sm:w-auto">
            <a href="mailto:partnership@gdppearl.com?subject=Private%20Beta%20Access%20Request">
              Request Beta Access
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
