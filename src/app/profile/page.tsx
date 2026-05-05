
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Mail, 
  IdCard, 
  ShieldCheck, 
  ArrowLeft, 
  Gem, 
  Clock, 
  FileImage, 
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
import { formatCurrency, getLevelDescription, getLevelLimit, normalizePortfolio } from "@/lib/portfolio";
import {
  downloadStoredCertificatePdf,
  getStoredCertificates,
  getStoredSimulationSummary,
  resetStoredSimulationState,
} from "@/lib/simulation/client";
import { getSimulationMembershipSummary } from "@/lib/simulation/membershipService";
import type { SimulationCertificate, SimulationSummary } from "@/lib/simulation/types";

export default function ProfilePage() {
  const { t, language } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [simulationSummary, setSimulationSummary] = useState<SimulationSummary>({
    purchaseCount: 0,
    ownedProductIds: [],
    lastPurchasedAt: null,
  });
  const [swapOpen, setSwapOpen] = useState(false);
  const [swapAmount, setSwapAmount] = useState("1000");
  const [swapMessage, setSwapMessage] = useState("");
  const [simulationMessage, setSimulationMessage] = useState("");
  const [certificates, setCertificates] = useState<SimulationCertificate[]>([]);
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
            profilePic: null,
            level: "PLATINUM",
            balance: 125000,
            totalInvestment: 125000,
            assets: [
              {
                id: "GDP-ADMIN-CORE",
                name: "Institutional Pearl Reserve",
                category: "Custody",
                value: 125000
              }
            ],
            swapHistory: []
          });
        } else {
          const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
          const found = accounts.find((acc: any) => acc.username === loggedInUsername);
          setUserData(found || null);
        }
      }
    }
  }, []);

  const loadSimulationSummary = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    setSimulationSummary(getStoredSimulationSummary(window.localStorage));
  }, []);

  const loadCertificates = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    setCertificates(getStoredCertificates(window.localStorage));
  }, []);

  useEffect(() => {
    setMounted(true);
    loadUserData();
    loadSimulationSummary();
    loadCertificates();
    
    window.addEventListener("storage", loadUserData);
    window.addEventListener("storage", loadSimulationSummary);
    window.addEventListener("storage", loadCertificates);
    return () => {
      window.removeEventListener("storage", loadUserData);
      window.removeEventListener("storage", loadSimulationSummary);
      window.removeEventListener("storage", loadCertificates);
    };
  }, [loadCertificates, loadSimulationSummary, loadUserData]);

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

  const persistUserData = (nextUserData: any) => {
    setUserData(nextUserData);

    if (nextUserData?.username && nextUserData.username !== "Admin") {
      const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
      const updatedAccounts = accounts.map((acc: any) =>
        acc.username === nextUserData.username ? nextUserData : acc
      );
      localStorage.setItem("gdp_accounts", JSON.stringify(updatedAccounts));
      window.dispatchEvent(new Event("storage"));
    }
  };

  const handleSimulationReset = () => {
    if (typeof window === "undefined") {
      return;
    }

    resetStoredSimulationState(window.localStorage);
    setSimulationMessage(
      language === "ID"
        ? "Status simulasi direset untuk pengujian ulang."
        : language === "ZH"
          ? "模拟状态已重置，可重新测试。"
          : "Simulation state reset for retesting.",
    );
    window.dispatchEvent(new Event("storage"));
  };

  if (!mounted) return null;

  const profileData = t.profile;
  const exchangeData = t.rarePearlExchange;
  const simulationCardText = language === "ID"
    ? {
        title: "Status Simulasi",
        purchases: "Pembelian Simulasi",
        owned: "Produk Tersimpan",
        lastSync: "Sinkronisasi Terakhir",
        empty: "Belum ada transaksi simulasi",
        openCertificate: "Buka Sertifikat",
        reset: "Reset Simulasi",
        certificatesTitle: "Sertifikat Digital",
        certificatesEmpty: "Belum ada sertifikat yang diterbitkan.",
        downloadCertificate: "Unduh PDF",
        verifyCertificate: "Verifikasi",
        previewCertificate: "Preview"
      }
    : language === "ZH"
      ? {
          title: "模拟状态",
          purchases: "模拟购买",
          owned: "已记录产品",
          lastSync: "最后同步",
          empty: "尚无模拟交易",
          openCertificate: "打开证书",
          reset: "重置模拟",
          certificatesTitle: "数字证书",
          certificatesEmpty: "尚无已签发证书。",
          downloadCertificate: "下载 PDF",
          verifyCertificate: "验证",
          previewCertificate: "预览"
        }
      : {
          title: "Simulation State",
          purchases: "Simulated Purchases",
          owned: "Tracked Products",
          lastSync: "Last Sync",
          empty: "No simulated transactions yet",
          openCertificate: "Open Certificate",
          reset: "Reset Simulation",
          certificatesTitle: "Digital Certificates",
          certificatesEmpty: "No certificates issued yet.",
          downloadCertificate: "Download PDF",
          verifyCertificate: "Verify",
          previewCertificate: "Preview"
        };
  const portfolio = normalizePortfolio(userData);
  const portfolioValue = portfolio.assets.reduce((sum, asset) => sum + asset.value, 0);
  const levelLimit = getLevelLimit(portfolio.level);
  const isApproved = userData?.status === "approved";
  const canSwap = Boolean(userData) && isApproved && portfolio.balance > 0;
  const membershipSummary = getSimulationMembershipSummary({
    isApproved,
    tier: portfolio.level,
    simulation: simulationSummary,
  });
  const membershipCardText = language === "ID"
    ? {
        title: "Membership",
        active: "Aktif",
        pendingPurchase: "Menunggu Pembelian",
        approvalRequired: "Menunggu Persetujuan",
        activeDesc: "Akses membership aktif karena akun terverifikasi sudah memiliki aset simulasi.",
        pendingPurchaseDesc: "Selesaikan satu pembelian simulasi untuk mengaktifkan membership.",
        approvalRequiredDesc: "Akun perlu lolos verifikasi sebelum membership bisa diaktifkan.",
        actionShop: "Mulai dari Shop",
        actionCertificate: "Lihat Sertifikat"
      }
    : language === "ZH"
      ? {
          title: "Membership",
          active: "已激活",
          pendingPurchase: "等待购买",
          approvalRequired: "等待审核",
          activeDesc: "已验证账户拥有模拟资产后，会员访问即激活。",
          pendingPurchaseDesc: "完成一次模拟购买即可激活会员访问。",
          approvalRequiredDesc: "账户需要先通过审核才能激活会员访问。",
          actionShop: "前往商店",
          actionCertificate: "查看证书"
        }
      : {
          title: "Membership",
          active: "Active",
          pendingPurchase: "Pending Purchase",
          approvalRequired: "Approval Required",
          activeDesc: "Membership access is active because this verified account already holds a simulated asset.",
          pendingPurchaseDesc: "Complete one simulated purchase to activate membership access.",
          approvalRequiredDesc: "The account must be approved before membership access can activate.",
          actionShop: "Start from Shop",
          actionCertificate: "View Certificate"
        };

  const topStats = [
    { label: profileData.valuationTitle, value: formatCurrency(portfolioValue), icon: DollarSign, color: "text-secondary" },
    { label: profileData.assetCount, value: String(portfolio.assets.length), icon: Package, color: "text-primary" },
    { label: "User Level", value: portfolio.level, icon: ShieldCheck, color: "text-emerald-600" },
    { label: profileData.swapTitle, value: canSwap ? "Ready" : "Locked", icon: RefreshCw, color: canSwap ? "text-blue-600" : "text-muted-foreground", isStatus: true }
  ];

  const handleSwap = () => {
    setSwapMessage("");

    if (!userData) {
      setSwapMessage("Please sign in before using SWAP.");
      return;
    }

    if (!isApproved) {
      setSwapMessage("Your account is still awaiting audit approval.");
      return;
    }

    const amount = Number(swapAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      setSwapMessage("Enter a valid swap amount.");
      return;
    }

    if (amount > portfolio.balance) {
      setSwapMessage("Insufficient available balance.");
      return;
    }

    if (amount > levelLimit) {
      setSwapMessage(`${portfolio.level} accounts can swap up to ${formatCurrency(levelLimit)} per transaction.`);
      return;
    }

    const nextSwap = {
      id: `SWAP-${Date.now()}`,
      from: "USD",
      to: "GDP Pearl Credit",
      amount,
      status: "completed" as const,
      date: new Date().toISOString(),
    };
    const nextUserData = {
      ...userData,
      balance: portfolio.balance - amount,
      totalInvestment: portfolio.totalInvestment + amount,
      swapHistory: [nextSwap, ...portfolio.swapHistory],
    };

    persistUserData(nextUserData);
    setSwapAmount("1000");
    setSwapMessage(`Swap completed for ${formatCurrency(amount)}.`);
  };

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
                          <p className="font-bold uppercase tracking-widest text-secondary">{portfolio.level}</p>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                                  stat.value === "Ready" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" : "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                                )} />
                              )}
                              <p className="text-lg font-light text-primary tracking-tight">{stat.value}</p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{simulationCardText.title}</p>
                        <h3 className="text-2xl font-light text-primary tracking-tight">{simulationSummary.purchaseCount}</h3>
                        <p className="text-sm text-muted-foreground font-light">
                          {simulationSummary.purchaseCount > 0
                            ? `${simulationCardText.owned}: ${simulationSummary.ownedProductIds.join(", ")}`
                            : simulationCardText.empty}
                        </p>
                        {simulationSummary.ownedProductIds.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {simulationSummary.ownedProductIds.map((productId) => (
                              <Button
                                key={productId}
                                asChild
                                variant="outline"
                                size="sm"
                                className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                              >
                                <Link href={`/pearl-details/${productId}`}>
                                  {simulationCardText.openCertificate}: {productId}
                                </Link>
                              </Button>
                            ))}
                          </div>
                        )}
                        {simulationMessage && (
                          <p className="pt-2 text-xs font-light text-secondary">{simulationMessage}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-right">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{simulationCardText.purchases}</p>
                          <p className="text-lg font-light text-primary tracking-tight">{simulationSummary.purchaseCount}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{simulationCardText.lastSync}</p>
                          <p className="text-sm font-light text-primary tracking-tight">
                            {simulationSummary.lastPurchasedAt
                              ? new Date(simulationSummary.lastPurchasedAt).toLocaleDateString()
                              : "-"}
                          </p>
                        </div>
                        {simulationSummary.purchaseCount > 0 && (
                          <div className="col-span-2 pt-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={handleSimulationReset}
                              className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                            >
                              {simulationCardText.reset}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>

                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{simulationCardText.certificatesTitle}</p>
                        <h3 className="text-2xl font-light text-primary tracking-tight">{certificates.length}</h3>
                      </div>

                      {certificates.length > 0 ? (
                        <div className="space-y-3">
                          {certificates.map((certificate) => (
                            <div
                              key={certificate.id}
                              className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-3xl border border-primary/5 bg-primary/[0.02] p-4"
                            >
                              <div>
                                <p className="text-sm font-bold text-primary uppercase tracking-wider">{certificate.productName}</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{certificate.certificateNumber}</p>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => downloadStoredCertificatePdf(certificate, window.location.origin)}
                                  className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                                >
                                  {simulationCardText.downloadCertificate}
                                </Button>
                                <Button
                                  asChild
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                                >
                                  <Link href={`/certificate-preview?id=${certificate.id}`}>
                                    {simulationCardText.previewCertificate}
                                  </Link>
                                </Button>
                                <Button
                                  asChild
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                                >
                                  <Link href={certificate.verificationPath}>
                                    {simulationCardText.verifyCertificate}
                                  </Link>
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground font-light">{simulationCardText.certificatesEmpty}</p>
                      )}
                    </div>
                  </Card>
                  
                  {/* Balance card */}
                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                          <Wallet className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{profileData.balanceTitle}</p>
                          <p className="text-2xl font-light text-primary tracking-tight">{formatCurrency(portfolio.balance)}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button
                          onClick={() => setSwapOpen(true)}
                          disabled={!canSwap}
                          className="text-[10px] font-bold uppercase tracking-widest gap-2 h-auto px-4 py-2 rounded-full bg-primary hover:bg-primary/90"
                        >
                          SWAP <RefreshCw className="w-3 h-3" />
                        </Button>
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
                    </div>
                  </Card>

                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Account Tier</p>
                        <h3 className="text-2xl font-light text-primary tracking-widest">{portfolio.level}</h3>
                        <p className="text-xs text-muted-foreground font-light italic">{getLevelDescription(portfolio.level)}</p>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Swap Limit</p>
                        <p className="text-lg font-light text-secondary">{formatCurrency(levelLimit)}</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{membershipCardText.title}</p>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "h-2 w-2 rounded-full",
                            membershipSummary.status === "active"
                              ? "bg-emerald-500"
                              : membershipSummary.status === "pending-purchase"
                                ? "bg-amber-500"
                                : "bg-muted-foreground"
                          )} />
                          <h3 className="text-2xl font-light text-primary tracking-widest">
                            {membershipSummary.status === "active"
                              ? membershipCardText.active
                              : membershipSummary.status === "pending-purchase"
                                ? membershipCardText.pendingPurchase
                                : membershipCardText.approvalRequired}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground font-light italic">
                          {membershipSummary.status === "active"
                            ? membershipCardText.activeDesc
                            : membershipSummary.status === "pending-purchase"
                              ? membershipCardText.pendingPurchaseDesc
                              : membershipCardText.approvalRequiredDesc}
                        </p>
                      </div>
                      <div className="flex flex-col items-start gap-2 md:items-end">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tier</p>
                        <p className="text-lg font-light text-secondary">{membershipSummary.tier}</p>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="rounded-full border-primary/10 text-[10px] font-bold uppercase tracking-widest"
                        >
                          <Link href={membershipSummary.nextStepProductId ? `/pearl-details/${membershipSummary.nextStepProductId}` : "/shop"}>
                            {membershipSummary.nextStepProductId
                              ? membershipCardText.actionCertificate
                              : membershipCardText.actionShop}
                          </Link>
                        </Button>
                      </div>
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
                      <span className="text-primary font-bold">{portfolio.assets.length}</span>
                    </div>
                  </CardHeader>
                  <CardContent className={cn(
                    "space-y-4",
                    portfolio.assets.length ? "p-8" : "p-20 text-center flex flex-col items-center justify-center"
                  )}>
                    {portfolio.assets.length ? (
                      portfolio.assets.map((asset) => (
                        <div key={asset.id} className="flex items-center justify-between gap-4 rounded-3xl border border-primary/5 bg-primary/[0.02] p-5">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center">
                              <Gem className="w-5 h-5 text-secondary" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-primary uppercase tracking-wider">{asset.name}</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{asset.category}</p>
                            </div>
                          </div>
                          <p className="text-sm font-light text-primary">{formatCurrency(asset.value)}</p>
                        </div>
                      ))
                    ) : (
                      <>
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
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={swapOpen} onOpenChange={setSwapOpen}>
        <DialogContent className="rounded-[2rem] border-primary/10 bg-white p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light text-primary uppercase tracking-widest">SWAP</DialogTitle>
            <DialogDescription className="font-light italic">
              Convert available balance into GDP Pearl Credit. Limit: {formatCurrency(levelLimit)} per transaction.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-primary/5 p-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Balance</p>
                <p className="text-lg font-light text-primary">{formatCurrency(portfolio.balance)}</p>
              </div>
              <div className="rounded-2xl bg-secondary/10 p-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Level</p>
                <p className="text-lg font-light text-primary">{portfolio.level}</p>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="swap-amount" className="text-[10px] font-bold uppercase tracking-widest text-primary/50">
                Amount
              </Label>
              <Input
                id="swap-amount"
                type="number"
                min="1"
                value={swapAmount}
                onChange={(event) => setSwapAmount(event.target.value)}
                className="h-12 rounded-2xl border-primary/10"
              />
            </div>
            {swapMessage && (
              <p className={cn(
                "rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider",
                swapMessage.includes("completed") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
              )}>
                {swapMessage}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSwapOpen(false)} className="rounded-full">
              Close
            </Button>
            <Button onClick={handleSwap} className="rounded-full bg-primary px-8">
              Execute SWAP
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
}
