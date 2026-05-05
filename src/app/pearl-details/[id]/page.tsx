"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShieldCheck, Download, TrendingUp, Award } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { getStoredSimulationState } from "@/lib/simulation/client";
import { TRACKING_DATA, TRACKING_DATA_ID } from "@/lib/tracking-data";
import { cn } from "@/lib/utils";

export default function PearlDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const id = params.id as string;
  const [ownedPurchaseDate, setOwnedPurchaseDate] = useState<string | null>(null);
  const detailText = language === "ID"
    ? {
        invalidTitle: "Mutiara tidak ditemukan",
        invalidDesc: "ID mutiara yang Anda cari tidak tersedia dalam koleksi kami.",
        browseCollection: "Lihat Koleksi",
        backToTracking: "Kembali ke Tracking",
        quality: "Kualitas",
        size: "Ukuran",
        luster: "Kilau",
        premiumCollection: "Koleksi Premium",
        perPiece: "per butir",
        specifications: "Spesifikasi",
        pearlId: "ID Mutiara",
        color: "Warna",
        shape: "Bentuk",
        weight: "Berat",
        authenticityVerified: "Keaslian Terverifikasi",
        downloadCertificate: "Unduh Sertifikat",
        contactConcierge: "Hubungi Concierge",
        provenanceHistory: "Lihat Riwayat Provenans",
        authenticityGuaranteed: "Garansi Keaslian",
        blockchainTracked: "Pelacakan Blockchain",
        insuranceAvailable: "Asuransi Tersedia",
        worldwideShipping: "Pengiriman Global",
        ownershipRecorded: "Kepemilikan simulasi tercatat",
        ownershipDesc: "Sertifikat ini sudah terhubung dengan pembelian simulasi di profil Anda.",
        purchasedOn: "Dibeli pada",
        openProfile: "Buka Profil",
        startBuy: "Mulai Beli Simulasi",
        continueTracking: "Lihat Tracking",
        simulationNote: "Tanpa backend, pembayaran, atau wallet nyata. Data hanya disimpan lokal."
      }
    : language === "ZH"
      ? {
          invalidTitle: "未找到珍珠",
          invalidDesc: "您查找的珍珠 ID 不在当前收藏中。",
          browseCollection: "浏览系列",
          backToTracking: "返回追踪",
          quality: "品质",
          size: "尺寸",
          luster: "光泽",
          premiumCollection: "高级藏品",
          perPiece: "每颗",
          specifications: "规格",
          pearlId: "珍珠 ID",
          color: "颜色",
          shape: "形状",
          weight: "重量",
          authenticityVerified: "真伪已验证",
          downloadCertificate: "下载证书",
          contactConcierge: "联系礼宾团队",
          provenanceHistory: "查看溯源记录",
          authenticityGuaranteed: "真品保障",
          blockchainTracked: "区块链追踪",
          insuranceAvailable: "可提供保险",
          worldwideShipping: "全球配送",
          ownershipRecorded: "模拟所有权已记录",
          ownershipDesc: "此证书已连接到您个人资料中的模拟购买记录。",
          purchasedOn: "购买时间",
          openProfile: "打开资料",
          startBuy: "开始模拟购买",
          continueTracking: "查看追踪",
          simulationNote: "无后端、无真实支付、无钱包集成。数据仅保存在本地。"
        }
      : {
          invalidTitle: "Pearl not found",
          invalidDesc: "The pearl ID you are looking for does not exist in our collection.",
          browseCollection: "Browse Collection",
          backToTracking: "Back to Tracking",
          quality: "Quality",
          size: "Size",
          luster: "Luster",
          premiumCollection: "Premium Collection",
          perPiece: "per piece",
          specifications: "Specifications",
          pearlId: "Pearl ID",
          color: "Color",
          shape: "Shape",
          weight: "Weight",
          authenticityVerified: "Authenticity Verified",
          downloadCertificate: "Download Certificate",
          contactConcierge: "Contact Concierge",
          provenanceHistory: "View Provenance History",
          authenticityGuaranteed: "Authenticity Guaranteed",
          blockchainTracked: "Blockchain Tracked",
          insuranceAvailable: "Insurance Available",
          worldwideShipping: "Worldwide Shipping",
          ownershipRecorded: "Simulated ownership recorded",
          ownershipDesc: "This certificate is now linked to the simulated purchase stored in your profile.",
          purchasedOn: "Purchased on",
          openProfile: "Open Profile",
          startBuy: "Start Simulated Buy",
          continueTracking: "View Tracking",
          simulationNote: "No backend, payment, or wallet integration. Data is stored locally only."
        };

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const loadOwnership = () => {
      const simulationState = getStoredSimulationState(window.localStorage);
      const matchedPurchase = simulationState.purchases.find(
        (purchase) => purchase.productId.toUpperCase() === id.toUpperCase(),
      );

      setOwnedPurchaseDate(matchedPurchase?.purchasedAt ?? null);
    };

    loadOwnership();
    window.addEventListener("storage", loadOwnership);
    return () => {
      window.removeEventListener("storage", loadOwnership);
    };
  }, [id]);

  // Get data based on language
  const dataSource = language === "ID" ? TRACKING_DATA_ID : TRACKING_DATA;
  const pearlData = dataSource[id.toUpperCase()];

  // Check if pearl not found
  if (!pearlData || !pearlData.details) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        
        <section className="pt-40 pb-24 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 font-light">
                <Link href="/shop">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  {t.common.back}
                </Link>
              </Button>

              <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border p-16 space-y-8">
                <h1 className="text-3xl font-light text-primary">{detailText.invalidTitle}</h1>
                <p className="text-muted-foreground">{detailText.invalidDesc}</p>
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/shop">{detailText.browseCollection}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  const details = pearlData.details;
  const displayName = language === "ID" ? details.nameID : details.name;
  const displayDesc = language === "ID" ? details.descriptionID : details.description;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-secondary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 font-light">
              <Link href={`/tracking/${id}`}>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {detailText.backToTracking}
              </Link>
            </Button>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Column - Image */}
              <div className="space-y-6">
                <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-primary/5 to-secondary/5">
                  <Image 
                    src={details.image}
                    alt={displayName}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute top-6 right-6">
                    <Badge className="bg-secondary text-white text-xs px-3 py-1 shadow-lg">
                      <ShieldCheck className="w-3 h-3 mr-1" />
                      {t.tracking.verified}
                    </Badge>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-4 text-center space-y-1">
                      <Award className="w-6 h-6 mx-auto text-secondary" />
                      <p className="text-2xl font-light text-primary">{details.quality}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {detailText.quality}
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-4 text-center space-y-1">
                      <TrendingUp className="w-6 h-6 mx-auto text-secondary" />
                      <p className="text-2xl font-light text-primary">{details.size}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {detailText.size}
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-4 text-center space-y-1">
                      <ShieldCheck className="w-6 h-6 mx-auto text-secondary" />
                      <p className="text-2xl font-light text-primary">{details.luster}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {detailText.luster}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                    <span>{detailText.premiumCollection}</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-light text-primary leading-tight tracking-wide">
                    {displayName}
                  </h1>
                  
                  <div className="flex items-baseline gap-3">
                    <p className="text-4xl font-light text-secondary">{details.price}</p>
                    <span className="text-sm text-muted-foreground">
                      {detailText.perPiece}
                    </span>
                  </div>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed font-light">
                    {displayDesc}
                  </p>
                </div>

                {/* Specifications */}
                <Card className="border-2 border-primary/10">
                  <CardContent className="p-8 space-y-4">
                    <h3 className="text-xl font-medium text-primary mb-4 uppercase tracking-wider">
                      {detailText.specifications}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {detailText.pearlId}
                        </p>
                        <p className="font-mono text-sm font-medium text-primary">{pearlData.id}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t.tracking.origin}
                        </p>
                        <p className="text-sm font-light text-primary">{pearlData.origin}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {detailText.color}
                        </p>
                        <p className="text-sm font-light text-primary">{details.color}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {detailText.shape}
                        </p>
                        <p className="text-sm font-light text-primary">{details.shape}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {detailText.weight}
                        </p>
                        <p className="text-sm font-light text-primary">{details.weight}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t.tracking.rfidUid}
                        </p>
                        <p className="font-mono text-sm font-medium text-primary">{pearlData.rfidUid}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Authenticity */}
                <Card className="border-2 border-secondary/20 bg-secondary/5">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-primary">
                          {detailText.authenticityVerified}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {t.tracking.dnaHash}: {pearlData.dnaHash}
                        </p>
                      </div>
                    </div>

                    {ownedPurchaseDate && (
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                          {detailText.ownershipRecorded}
                        </p>
                        <p className="text-sm text-emerald-800">
                          {detailText.ownershipDesc}
                        </p>
                        <p className="text-xs text-emerald-700">
                          {detailText.purchasedOn}: {new Date(ownedPurchaseDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    
                    {details.certificateUrl && (
                      <Button variant="outline" size="sm" asChild className="w-full gap-2">
                        <a href={details.certificateUrl} download>
                          <Download className="w-4 h-4" />
                          {detailText.downloadCertificate}
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {/* CTA Buttons */}
                <div className="space-y-3 pt-4">
                  <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-lg shadow-lg shadow-primary/20">
                    <Link href={ownedPurchaseDate ? "/profile" : `/shop/checkout?product=${id}`}>
                      {ownedPurchaseDate ? detailText.openProfile : detailText.startBuy}
                    </Link>
                  </Button>

                  <p className="rounded-2xl bg-primary/5 px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {detailText.simulationNote}
                  </p>

                  {ownedPurchaseDate && (
                    <Button asChild size="lg" variant="outline" className="w-full rounded-full py-6 text-lg border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                      <Link href="/profile">
                        {detailText.openProfile}
                      </Link>
                    </Button>
                  )}
                  
                  <Button asChild size="lg" variant="outline" className="w-full rounded-full py-6 text-lg">
                    <Link href={`/tracking/${id}`}>
                      {detailText.continueTracking}
                    </Link>
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  <Badge variant="outline" className="text-xs">
                    {detailText.authenticityGuaranteed}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {detailText.blockchainTracked}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {detailText.insuranceAvailable}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {detailText.worldwideShipping}
                  </Badge>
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
