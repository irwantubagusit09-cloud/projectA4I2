
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  User, 
  Mail, 
  IdCard, 
  ShieldCheck, 
  ArrowLeft, 
  Gem, 
  Clock, 
  FileImage, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronDown,
  Building2,
  CreditCard,
  Coins,
  Camera,
  RefreshCw
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadUserData = useCallback(() => {
    if (typeof window !== "undefined") {
      const loggedInUsername = localStorage.getItem("username");
      if (loggedInUsername) {
        if (loggedInUsername === "Admin") {
          setUserData({
            name: "System Administrator",
            email: "admin@genesisdigitalpearl.com",
            id: "GDP-ADMIN-001",
            status: "approved",
            username: "Admin",
            profilePic: null
          });
        } else {
          const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
          const found = accounts.find((acc: any) => acc.username === loggedInUsername);
          setUserData(found);
        }
      }
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    loadUserData();
    
    window.addEventListener("storage", loadUserData);
    return () => window.removeEventListener("storage", loadUserData);
  }, [loadUserData]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && userData) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (userData.username === "Admin") {
          // Special handling for admin session
          setUserData({ ...userData, profilePic: base64 });
        } else {
          const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
          const updatedAccounts = accounts.map((acc: any) => 
            acc.username === userData.username ? { ...acc, profilePic: base64 } : acc
          );
          localStorage.setItem("gdp_accounts", JSON.stringify(updatedAccounts));
          window.dispatchEvent(new Event("storage"));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!mounted) return null;

  const profileData = t.profile;
  const exchangeData = t.rarePearlExchange;

  const topStats = [
    { label: profileData.valuationTitle, value: "$0.00", icon: DollarSign, color: "text-secondary" },
    { label: profileData.assetCount, value: "0", icon: Package, color: "text-primary" },
    { label: profileData.marketStatus, value: "Active", icon: TrendingUp, color: "text-emerald-600", isStatus: true },
    { label: profileData.swapTitle, value: "Execute", icon: RefreshCw, color: "text-blue-600" }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto space-y-12">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {profileData.backToHome}
              </Link>
            </Button>

            <div className="text-center space-y-6 animate-fade-in">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>{profileData.badge}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-wider">
                {profileData.title}
              </h1>
              <p className="text-lg text-muted-foreground font-light italic max-w-2xl mx-auto">
                {profileData.description}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Profile Sidebar */}
              <Card className="md:col-span-1 border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8 text-center space-y-6">
                  <div className="relative w-32 h-32 mx-auto group cursor-pointer" onClick={handleAvatarClick}>
                    <div className="w-full h-full rounded-full bg-primary/5 border-2 border-secondary p-1 overflow-hidden">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
                        {userData?.profilePic && (
                          <Image 
                            src={userData.profilePic} 
                            alt="Profile Avatar" 
                            fill
                            className="object-cover"
                          />
                        )}
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleAvatarUpload} 
                    />
                    <div className={cn(
                      "absolute bottom-0 right-0 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center transition-colors",
                      userData?.status === 'approved' ? "bg-secondary" : "bg-amber-500 animate-pulse"
                    )}>
                      {userData?.status === 'approved' ? (
                        <ShieldCheck className="w-4 h-4 text-primary" />
                      ) : (
                        <Clock className="w-4 h-4 text-white" />
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-primary uppercase tracking-wide">
                      {userData?.name || "Guest User"}
                    </h2>
                    {userData?.id && (
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mt-1">
                        REF ID: {userData.id}
                      </p>
                    )}
                    <div className="flex flex-col items-center gap-2 mt-2">
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block",
                        userData?.status === 'approved' 
                          ? "text-emerald-600 bg-emerald-50" 
                          : "text-amber-600 bg-amber-50 animate-pulse border border-amber-100"
                      )}>
                        {userData?.status === 'approved' ? profileData.statusActive : profileData.statusPending}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-8 pb-8 space-y-6">
                  <div className="pt-6 border-t border-primary/5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-secondary" />
                      </div>
                      <div className="text-xs">
                        <p className="text-primary/40 font-bold uppercase tracking-widest">{profileData.email}</p>
                        <p className="text-primary font-medium">{userData?.email || "-"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                        <IdCard className="w-4 h-4 text-secondary" />
                      </div>
                      <div className="text-xs">
                        <p className="text-primary/40 font-bold uppercase tracking-widest">Username</p>
                        <p className="text-primary font-medium">@{userData?.username || "-"}</p>
                      </div>
                    </div>
                    {userData?.status === 'approved' && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4 text-secondary" />
                        </div>
                        <div className="text-xs">
                          <p className="text-primary/40 font-bold uppercase tracking-widest">STATUS</p>
                          <p className="text-primary font-bold uppercase tracking-widest text-secondary">Platinum</p>
                        </div>
                      </div>
                    )}
                    {userData?.idPhoto && (
                      <div className="flex items-center gap-3 pt-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                          <FileImage className="w-4 h-4 text-secondary" />
                        </div>
                        <div className="text-xs">
                          <p className="text-primary/40 font-bold uppercase tracking-widest">{t.register.idPhotoLabel}</p>
                          <p className="text-emerald-600 font-bold uppercase tracking-tighter">Document Attached</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Assets & Valuation Section */}
              <div className="md:col-span-2 space-y-8">
                {/* Portfolio Summary Dashboard */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {topStats.map((stat, i) => (
                      <Card key={i} className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                        <div className="flex flex-col items-center text-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center">
                            <stat.icon className={cn("w-5 h-5", stat.color)} />
                          </div>
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                            <div className="flex items-center justify-center gap-2">
                              {stat.isStatus && (
                                <span className={cn(
                                  "w-2 h-2 rounded-full animate-pulse",
                                  stat.value === "Active" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" : "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                                )} />
                              )}
                              <p className="text-lg font-light text-primary tracking-tight">{stat.value}</p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  
                  {/* Balance card */}
                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                          <Wallet className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{profileData.balanceTitle}</p>
                          <p className="text-2xl font-light text-primary tracking-tight">$0.00</p>
                        </div>
                      </div>
                      
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:text-primary gap-2 h-auto px-4 py-2 rounded-full border border-primary/5">
                            Top Up <ChevronDown className="w-3 h-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-64 rounded-[1.5rem] p-2 shadow-2xl border-primary/5 bg-white/95 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
                          <p className="px-3 py-2 text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Select Provider</p>
                          <DropdownMenuItem className="cursor-pointer font-bold text-[10px] uppercase tracking-widest rounded-xl p-3 flex items-center gap-3 hover:bg-primary/5 hover:text-secondary">
                            <Building2 className="w-4 h-4 text-secondary" />
                            Bank Central Asia (BCA)
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer font-bold text-[10px] uppercase tracking-widest rounded-xl p-3 flex items-center gap-3 hover:bg-primary/5 hover:text-secondary">
                            <Building2 className="w-4 h-4 text-secondary" />
                            Bank Mandiri
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer font-bold text-[10px] uppercase tracking-widest rounded-xl p-3 flex items-center gap-3 hover:bg-primary/5 hover:text-secondary">
                            <Building2 className="w-4 h-4 text-secondary" />
                            Bank Negara Indonesia (BNI)
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer font-bold text-[10px] uppercase tracking-widest rounded-xl p-3 flex items-center gap-3 hover:bg-primary/5 hover:text-secondary border-t border-primary/5 mt-1">
                            <CreditCard className="w-4 h-4 text-secondary" />
                            Global Transfer (SWIFT)
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer font-bold text-[10px] uppercase tracking-widest rounded-xl p-3 flex items-center gap-3 hover:bg-primary/5 hover:text-secondary">
                            <Coins className="w-4 h-4 text-secondary" />
                            Cryptocurrency (USDT)
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>

                  {/* Market Prices Row - Buy & Sell */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center">
                          <ArrowDownLeft className="w-5 h-5 text-secondary" />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{exchangeData.buyPriceTitle}</p>
                          <p className="text-lg font-light text-primary tracking-tight">{exchangeData.buyPriceValue}</p>
                        </div>
                      </div>
                    </Card>
                    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center">
                          <ArrowUpRight className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{exchangeData.sellPriceTitle}</p>
                          <p className="text-lg font-light text-primary tracking-tight">{exchangeData.sellPriceValue}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden h-full">
                  <CardHeader className="p-10 border-b border-primary/5 flex flex-row items-center justify-between">
                    <CardTitle className="text-2xl font-light text-primary uppercase tracking-widest flex items-center gap-3">
                      <Gem className="w-6 h-6 text-secondary" />
                      {profileData.assetsTitle}
                    </CardTitle>
                    <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                      <span className="text-primary font-bold">0</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-20 text-center flex flex-col items-center justify-center space-y-6">
                    <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center mb-2">
                      <Gem className="w-10 h-10 text-primary/10" />
                    </div>
                    <p className="text-muted-foreground font-light italic text-lg">
                      {profileData.assetsEmpty}
                    </p>
                    <Button asChild variant="outline" className="rounded-full px-10 border-primary/20 hover:bg-primary hover:text-white transition-all">
                      <Link href="/shop">
                        {t.nav.shop}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
