
"use client";

import { Suspense, useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  CreditCard, 
  Coins, 
  Truck, 
  Building2, 
  Shield,
  FileCheck
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import Link from "next/link";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { issueSimulationCertificate, simulatePurchase } from "@/lib/simulation/client";
import { TRACKING_DATA } from "@/lib/tracking-data";
import { cn } from "@/lib/utils";
import type { SimulationCertificate } from "@/lib/simulation/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function CheckoutContent() {
  const checkoutGalleryByProductId: Record<string, string[]> = {
    GDP001: [
      "/asset%20foto/download%20(1).jpg",
      "/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2014.08.08.jpeg",
    ],
    GDP002: [
      "/asset%20foto/id-11134207-7r98q-lowgw4oe7tyyfd.jpg",
      "/asset%20foto/download%20(1).jpg",
    ],
    GDP003: [
      "/asset%20foto/O1CN01wvH6rP1EaaaJX21lG_!!1717500368.jpg_540x540.jpg",
      "/asset%20foto/WhatsApp%20Image%202026-01-27%20at%2013.39.25.jpeg",
    ],
  };
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [issuedCertificate, setIssuedCertificate] = useState<SimulationCertificate | null>(null);
  const [formValues, setFormValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    orderNote: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof typeof formValues, string>>>({});
  const requestedProductId = searchParams.get("product")?.toUpperCase();
  const checkoutProduct = (requestedProductId && TRACKING_DATA[requestedProductId]) || TRACKING_DATA.GDP001;
  const checkoutDetails = checkoutProduct.details!;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    const redirectTimer = window.setTimeout(() => {
      router.push("/profile");
    }, 1800);

    return () => {
      window.clearTimeout(redirectTimer);
    };
  }, [isSuccess, router]);

  if (!mounted) return null;

  const data = t.checkout;
  const checkoutUi = language === "ID"
    ? {
        authenticatedBy: "Diautentikasi oleh GDP Protocol",
        productDetailTitle: "Detail Produk",
        viewDetail: "Lihat Detail",
        assetSpecifications: "Spesifikasi Aset",
        origin: "Asal",
        species: "Spesies",
        grade: "Grade",
        luster: "Kilau",
        technicalSignature: "Tanda Tangan Teknis",
        visualId: "ID Visual",
        digitalDnaHash: "DNA Hash Digital",
        officialIssueStatus: "Status Penerbitan Resmi",
        authenticityVerified: "Keaslian Terverifikasi",
        technicalDnaSignature: "Tanda Tangan DNA Teknis",
        acquisitionTrack: "Pilih Jalur Akuisisi Sertifikat:",
        hardCopyEdition: "Edisi Hard-Copy",
        mintDigitalTwin: "Mint Digital Twin",
        productName: "Premium South Sea Gem",
        certificate: "Sertifikat",
        certificateValue: "Sertifikat Keaslian Tersedia",
        free: "GRATIS",
        authenticating: "Mengautentikasi...",
        encryptedAcquisition: "Akuisisi Terenkripsi",
        simulationSaved: "Pembelian simulasi disimpan ke profil dan sertifikat digital.",
        viewProfile: "Lihat Profil",
        viewCertificate: "Lihat Sertifikat",
        verifyCertificate: "Verifikasi Sertifikat",
        localOnly: "Simulasi ini hanya menyimpan data di perangkat Anda.",
        minimalInput: "Input minimum untuk simulasi",
        optional: "Opsional",
        emailLabel: "Email",
        nameRequired: "Nama lengkap wajib diisi.",
        emailRequired: "Email wajib diisi.",
        emailInvalid: "Masukkan email yang valid.",
        acquiredAsset: "Aset Tersimulasi",
      }
    : language === "ZH"
      ? {
          authenticatedBy: "由 GDP 协议认证",
          productDetailTitle: "产品详情",
          viewDetail: "查看详情",
          assetSpecifications: "资产规格",
          origin: "产地",
          species: "品种",
          grade: "等级",
          luster: "光泽",
          technicalSignature: "技术签名",
          visualId: "可视化 ID",
          digitalDnaHash: "数字 DNA 哈希",
          officialIssueStatus: "正式发行状态",
          authenticityVerified: "真伪已验证",
          technicalDnaSignature: "技术 DNA 签名",
          acquisitionTrack: "选择证书获取路径：",
          hardCopyEdition: "纸质版本",
          mintDigitalTwin: "铸造数字孪生",
          productName: "Premium South Sea Gem",
          certificate: "证书",
          certificateValue: "附带真伪证书",
          free: "免费",
          authenticating: "认证中...",
          encryptedAcquisition: "加密收购",
          simulationSaved: "模拟购买已保存到个人资料和数字证书流程。",
          viewProfile: "查看资料",
          viewCertificate: "查看证书",
          verifyCertificate: "验证证书",
          localOnly: "此模拟仅将数据保存在您的本地设备中。",
          minimalInput: "模拟仅需最少输入",
          optional: "可选",
          emailLabel: "电子邮箱",
          nameRequired: "请输入姓名。",
          emailRequired: "请输入电子邮箱。",
          emailInvalid: "请输入有效的电子邮箱地址。",
          acquiredAsset: "已模拟获取资产",
        }
      : {
          authenticatedBy: "Authenticated by GDP Protocol",
          productDetailTitle: "Product Details",
          viewDetail: "View Detail",
          assetSpecifications: "Asset Specifications",
          origin: "Origin",
          species: "Species",
          grade: "Grade",
          luster: "Luster",
          technicalSignature: "Technical Signature",
          visualId: "Visual ID",
          digitalDnaHash: "Digital DNA Hash",
          officialIssueStatus: "Official Issue Status",
          authenticityVerified: "Authenticity Verified",
          technicalDnaSignature: "Technical DNA Signature",
          acquisitionTrack: "Choose Certificate Acquisition Path:",
          hardCopyEdition: "Hard-Copy Edition",
          mintDigitalTwin: "Mint Digital Twin",
          productName: "Premium South Sea Gem",
          certificate: "Certificate",
          certificateValue: "Authenticity Certificate Included",
          free: "FREE",
          authenticating: "Authenticating...",
          encryptedAcquisition: "Encrypted Acquisition",
          simulationSaved: "This simulated purchase is now saved to profile and certificate flow.",
          viewProfile: "View Profile",
          viewCertificate: "View Certificate",
          verifyCertificate: "Verify Certificate",
          localOnly: "This simulation stores data on this device only.",
          minimalInput: "Minimal input for simulation",
          optional: "Optional",
          emailLabel: "Email",
          nameRequired: "Full name is required.",
          emailRequired: "Email is required.",
          emailInvalid: "Enter a valid email address.",
          acquiredAsset: "Simulated asset",
        };
  const productName = language === "ID" ? checkoutDetails.nameID : checkoutDetails.name;
  const productPrice = checkoutDetails.price.replace("USD ", "$" );
  const galleryImages = checkoutGalleryByProductId[checkoutProduct.id] ?? [checkoutDetails.image, checkoutDetails.image];

  const handleFieldChange = (field: keyof typeof formValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));
    setFormErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof typeof formValues, string>> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = checkoutUi.nameRequired;
    }

    if (!formValues.email.trim()) {
      nextErrors.email = checkoutUi.emailRequired;
    } else if (!emailPattern.test(formValues.email.trim())) {
      nextErrors.email = checkoutUi.emailInvalid;
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }
    
    // Check if user is authenticated
    const isAuthenticated = typeof window !== "undefined" && localStorage.getItem("user_auth") === "true";
    
    if (!isAuthenticated) {
      toast({
        variant: "destructive",
        title: data.authRequiredTitle,
        description: data.authRequiredDesc,
      });
      router.push("/login");
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      simulatePurchase(window.localStorage, {
        productId: checkoutProduct.id,
        productName,
        priceLabel: checkoutDetails.price,
        amountValue: 4750,
        certificateUrl: checkoutDetails.certificateUrl ?? null,
      });
      const certificate = issueSimulationCertificate(window.localStorage, {
        ownerName: formValues.fullName,
        ownerEmail: formValues.email,
        productId: checkoutProduct.id,
        productName,
      });
      window.dispatchEvent(new Event("storage"));
      setIssuedCertificate(certificate);
      setIsProcessing(false);
      setIsSuccess(true);
      toast({
        title: data.successTitle,
        description: data.successDesc,
        className: "bg-emerald-50 border-emerald-200 text-emerald-800 rounded-2xl",
      });
    }, 2000);
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <section className="flex-1 flex items-center justify-center p-6">
          <Card className="max-w-md w-full border-none shadow-2xl bg-white rounded-[3rem] text-center p-12 space-y-8 animate-fade-in">
            <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
            </div>
            <div className="space-y-4">
              <h1 className="text-3xl font-light text-primary uppercase tracking-widest">{data.successTitle}</h1>
              <p className="text-muted-foreground font-light italic leading-relaxed">{data.successDesc}</p>
              <p className="text-sm text-primary/60 font-light">
                {checkoutUi.acquiredAsset}: {productName} ({checkoutProduct.id})
              </p>
              {issuedCertificate && (
                <p className="text-sm text-primary/60 font-light">
                  {issuedCertificate.certificateNumber}
                </p>
              )}
              <p className="text-sm text-secondary uppercase tracking-widest">{checkoutUi.simulationSaved}</p>
            </div>
            <div className="grid gap-3">
              <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-7 font-bold uppercase tracking-widest">
                <Link href="/profile">{checkoutUi.viewProfile}</Link>
              </Button>
              <Button asChild variant="outline" className="w-full rounded-full py-7 font-bold uppercase tracking-widest border-primary/10">
                <Link href={`/pearl-details/${checkoutProduct.id}`}>{checkoutUi.viewCertificate}</Link>
              </Button>
              {issuedCertificate && (
                <Button asChild variant="outline" className="w-full rounded-full py-7 font-bold uppercase tracking-widest border-primary/10">
                  <Link href={issuedCertificate.verificationPath}>{checkoutUi.verifyCertificate}</Link>
                </Button>
              )}
            </div>
          </Card>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto space-y-12">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/shop">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.common.back}
              </Link>
            </Button>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{data.badge}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {checkoutUi.localOnly}
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                  {checkoutUi.minimalInput}
                </p>
                <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-wider">
                  {data.title}
                </h1>
              </div>
            </div>

            <form noValidate onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-12 items-start">
              {/* Shipping & Payment Form */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 md:p-10 border-b border-primary/5">
                    <CardTitle className="text-xl font-light text-primary uppercase tracking-widest flex items-center gap-3">
                      <Truck className="w-6 h-6 text-secondary" />
                      {data.shippingTitle}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 md:p-10 space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.fullName}</Label>
                        <Input
                          value={formValues.fullName}
                          onChange={(event) => handleFieldChange("fullName", event.target.value)}
                          className={cn(
                            "rounded-xl bg-white/50 h-12",
                            formErrors.fullName ? "border-destructive" : "border-primary/10"
                          )}
                        />
                        {formErrors.fullName && <p className="text-xs text-destructive ml-1">{formErrors.fullName}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{checkoutUi.emailLabel}</Label>
                        <Input
                          type="email"
                          value={formValues.email}
                          onChange={(event) => handleFieldChange("email", event.target.value)}
                          className={cn(
                            "rounded-xl bg-white/50 h-12",
                            formErrors.email ? "border-destructive" : "border-primary/10"
                          )}
                        />
                        {formErrors.email && <p className="text-xs text-destructive ml-1">{formErrors.email}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.phone} ({checkoutUi.optional})</Label>
                        <Input
                          type="tel"
                          value={formValues.phone}
                          onChange={(event) => handleFieldChange("phone", event.target.value)}
                          className="rounded-xl border-primary/10 bg-white/50 h-12"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.address} ({checkoutUi.optional})</Label>
                      <Input
                        value={formValues.address}
                        onChange={(event) => handleFieldChange("address", event.target.value)}
                        className="rounded-xl border-primary/10 bg-white/50 h-12"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.city} ({checkoutUi.optional})</Label>
                        <Input
                          value={formValues.city}
                          onChange={(event) => handleFieldChange("city", event.target.value)}
                          className="rounded-xl border-primary/10 bg-white/50 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.zip} ({checkoutUi.optional})</Label>
                        <Input
                          value={formValues.zip}
                          onChange={(event) => handleFieldChange("zip", event.target.value)}
                          className="rounded-xl border-primary/10 bg-white/50 h-12"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">{data.orderNote}</Label>
                      <Textarea
                        value={formValues.orderNote}
                        onChange={(event) => handleFieldChange("orderNote", event.target.value)}
                        className="rounded-xl border-primary/10 bg-white/50 resize-none h-24"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Main Product Slider */}
                <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 border-b border-primary/5">
                    <CardTitle className="text-xl font-light text-primary uppercase tracking-widest flex items-center gap-3">
                      <Shield className="w-6 h-6 text-secondary" />
                      {checkoutUi.productDetailTitle}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-8">
                    <div className="relative group">
                      <Carousel className="w-full">
                        <CarouselContent>
                          <CarouselItem>
                            <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden bg-white border border-primary/5 flex items-center justify-center p-8 group/item">
                              <Image 
                                src={galleryImages[0]} 
                                alt="Main Product Preview" 
                                fill 
                                sizes="(max-width: 768px) 100vw, 66vw"
                                className="object-contain transition-transform duration-1000 group-hover/item:scale-105"
                              />
                            </div>
                          </CarouselItem>
                          <CarouselItem>
                            <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden bg-white border border-primary/5 flex items-center justify-center p-8 group/item">
                              <Image 
                                src={galleryImages[1]} 
                                alt="Product Detail Preview" 
                                fill 
                                sizes="(max-width: 768px) 100vw, 66vw"
                                className="object-contain transition-transform duration-1000 group-hover/item:scale-105"
                              />
                            </div>
                          </CarouselItem>
                          <CarouselItem>
                            <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden bg-white border border-primary/5 flex items-center justify-center p-8 group/item">
                              <Image 
                                src={checkoutDetails.image}
                                alt={`${productName} certificate preview`}
                                fill 
                                sizes="(max-width: 768px) 100vw, 66vw"
                                className="object-contain transition-transform duration-1000 group-hover/item:scale-105"
                              />
                            </div>
                          </CarouselItem>
                        </CarouselContent>
                        
                        <CarouselPrevious type="button" className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border-none bg-black/5 hover:bg-black/10 text-primary opacity-40 group-hover:opacity-100 transition-opacity z-30" />
                        <CarouselNext type="button" className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border-none bg-black/5 hover:bg-black/10 text-primary opacity-40 group-hover:opacity-100 transition-opacity z-30" />
                      </Carousel>
                    </div>

                    <div className="text-center space-y-4 max-w-xl mx-auto">
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest">
                          <CheckCircle2 className="w-3 h-3" />
                          {checkoutUi.authenticatedBy}
                        </div>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="h-7 px-3 rounded-full text-[10px] font-bold uppercase tracking-widest border-primary/10 hover:bg-primary hover:text-white transition-all">
                              {checkoutUi.viewDetail}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md rounded-[2rem] bg-white/95 backdrop-blur-md border-none shadow-2xl p-8">
                            <DialogHeader>
                              <DialogTitle className="text-xl font-light text-primary uppercase tracking-widest mb-4">{checkoutUi.assetSpecifications}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-6">
                              <div className="grid grid-cols-2 gap-6 py-6 border-y border-primary/5">
                                <div className="space-y-1">
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.origin}</p>
                                  <p className="text-sm font-medium text-primary">Lombok, Indonesia</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.species}</p>
                                  <p className="text-sm font-medium text-primary">Pinctada Maxima</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.grade}</p>
                                  <p className="text-sm font-medium text-emerald-600">AAA+ (Elite)</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.luster}</p>
                                  <p className="text-sm font-medium text-primary">Exceptional</p>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.technicalSignature}</p>
                                <p className="text-[10px] font-mono text-primary/60 break-all bg-primary/5 p-4 rounded-2xl italic leading-relaxed">
                                  RFID-UID: 88x-GDP-LOMBOK-V01<br/>
                                  DNA-HASH: 0x9f7a23e1b7c4d5f2...
                                </p>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                      
                      <p className="text-xs text-muted-foreground italic leading-relaxed">
                        {checkoutUi.visualId}: 88x-GDP-LOMBOK • {checkoutUi.digitalDnaHash}: 0x9f...a23e
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Acquisition Method Card - Rebranded as Ownership Certificate */}
                <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 border-b border-primary/5">
                    <CardTitle className="text-lg font-light text-primary uppercase tracking-widest flex items-center gap-3">
                      <FileCheck className="w-5 h-5 text-secondary" />
                      {data.paymentMethod}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-primary/5">
                      <div className="space-y-3">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.officialIssueStatus}</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-xs font-medium text-emerald-600 italic">{checkoutUi.authenticityVerified}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{checkoutUi.technicalDnaSignature}</p>
                        <p className="text-[10px] font-mono text-primary/40 break-all">88x-GDP-LOMBOK-V01_0x9f7a...a23e</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] text-center">{checkoutUi.acquisitionTrack}</p>
                      <RadioGroup defaultValue="bank" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Label
                          htmlFor="bank"
                          className="flex items-center gap-4 rounded-2xl border-2 border-primary/5 bg-white p-6 hover:bg-primary/5 hover:border-secondary transition-all cursor-pointer [&:has([data-state=checked])]:border-secondary [&:has([data-state=checked])]:bg-primary/5 group"
                        >
                          <RadioGroupItem value="bank" id="bank" className="sr-only" />
                          <Building2 className="h-6 w-6 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">{data.bankTransfer}</span>
                            <span className="text-[8px] text-muted-foreground italic uppercase">{checkoutUi.hardCopyEdition}</span>
                          </div>
                        </Label>
                        <Label
                          htmlFor="crypto"
                          className="flex items-center gap-4 rounded-2xl border-2 border-primary/5 bg-white p-6 hover:bg-primary/5 hover:border-secondary transition-all cursor-pointer [&:has([data-state=checked])]:border-secondary [&:has([data-state=checked])]:bg-primary/5 group"
                        >
                          <RadioGroupItem value="crypto" id="crypto" className="sr-only" />
                          <Coins className="h-6 w-6 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">{data.crypto}</span>
                            <span className="text-[8px] text-muted-foreground italic uppercase">{checkoutUi.mintDigitalTwin}</span>
                          </div>
                        </Label>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <Card className="border-none shadow-2xl bg-primary text-white rounded-[2.5rem] overflow-hidden sticky top-32">
                  <CardHeader className="p-6 md:p-10 border-b border-white/5">
                    <CardTitle className="text-xl font-light text-secondary uppercase tracking-widest">{data.orderSummary}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 md:p-10 space-y-8">
                    <div className="space-y-6">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">{data.product}</p>
                          <p className="text-base md:text-lg font-light italic leading-tight">{productName}</p>
                        </div>
                        <p className="text-base md:text-lg font-light shrink-0">{productPrice}</p>
                      </div>
                      <div className="w-full h-px bg-white/5" />
                      <div className="space-y-4">
                        <div className="flex justify-between text-xs md:text-sm">
                          <span className="text-white/60 font-light uppercase tracking-widest">{data.shipping}</span>
                          <span className="font-light text-emerald-400">{checkoutUi.free}</span>
                        </div>
                        <div className="flex justify-between text-xs md:text-sm">
                          <span className="text-white/60 font-light uppercase tracking-widest">{checkoutUi.certificate}</span>
                          <span className="font-light">{checkoutUi.certificateValue}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Total Investment Section */}
                    <div className="pt-8 border-t border-white/10 space-y-2 text-center">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                        {data.total}
                      </p>
                      <p className="text-3xl md:text-4xl font-light tracking-tight">
                        $4,750.00
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isProcessing}
                      className="w-full bg-secondary hover:bg-secondary/90 text-primary rounded-full py-3 md:py-3.5 h-auto font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-2xl transition-all active:scale-95 disabled:opacity-50"
                    >
                      {isProcessing ? checkoutUi.authenticating : data.placeOrder}
                    </Button>

                    <div className="flex items-center justify-center gap-2 text-[9px] md:text-[10px] text-white/30 uppercase tracking-widest font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      {checkoutUi.encryptedAcquisition}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutContent />
    </Suspense>
  );
}
