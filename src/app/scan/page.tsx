"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Keyboard, QrCode, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { QRScanner } from "@/components/qr-scanner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/context/language-context";
import { extractPearlIdFromScan } from "@/lib/qr-utils";

const scanCopy = {
  EN: {
    badge: "QR Entry",
    title: "Scan Pearl QR Code",
    subtitle: "Use your camera to jump straight into the provenance tracking flow, or enter a pearl ID manually if scanning is unavailable.",
    scannerReady: "Camera is ready. Point it at a GDP QR code.",
    loading: "Requesting camera access and preparing scanner...",
    permissionDenied: "Camera access was denied. You can still continue with manual pearl ID entry.",
    unavailable: "Scanner is unavailable on this device or browser. Use manual pearl ID entry instead.",
    invalidQR: "QR detected, but it does not contain a valid GDP pearl ID.",
    retry: "Retry Scanner",
    cameraHint: "Align QR inside frame",
    manualTitle: "Manual Tracking Entry",
    manualDesc: "Accepted formats: GDP001 or a full tracking URL that contains a pearl ID.",
    inputLabel: "Pearl ID",
    inputPlaceholder: "Enter GDP001",
    submit: "Open Tracking",
    helper: "Example: GDP001",
    invalidManual: "Enter a valid pearl ID such as GDP001.",
    backToHome: "Back to Home",
    scanBenefitsTitle: "Why this route",
    scanBenefits: [
      "Fast entry into the existing tracking flow",
      "No backend or account dependency",
      "Manual fallback when camera access fails",
    ],
  },
  ID: {
    badge: "Akses QR",
    title: "Scan QR Mutiara",
    subtitle: "Gunakan kamera untuk masuk langsung ke alur provenance tracking, atau masukkan ID mutiara secara manual jika scan tidak tersedia.",
    scannerReady: "Kamera siap. Arahkan ke QR code GDP.",
    loading: "Meminta akses kamera dan menyiapkan scanner...",
    permissionDenied: "Akses kamera ditolak. Anda tetap bisa lanjut dengan input ID mutiara manual.",
    unavailable: "Scanner tidak tersedia di perangkat atau browser ini. Gunakan input ID mutiara manual.",
    invalidQR: "QR terbaca, tetapi tidak berisi ID mutiara GDP yang valid.",
    retry: "Coba Lagi",
    cameraHint: "Posisikan QR di dalam frame",
    manualTitle: "Input Tracking Manual",
    manualDesc: "Format yang diterima: GDP001 atau URL tracking lengkap yang memuat ID mutiara.",
    inputLabel: "ID Mutiara",
    inputPlaceholder: "Masukkan GDP001",
    submit: "Buka Tracking",
    helper: "Contoh: GDP001",
    invalidManual: "Masukkan ID mutiara valid seperti GDP001.",
    backToHome: "Kembali ke Beranda",
    scanBenefitsTitle: "Kenapa route ini",
    scanBenefits: [
      "Akses cepat ke flow tracking yang sudah ada",
      "Tanpa backend atau akun",
      "Tetap bisa jalan saat akses kamera gagal",
    ],
  },
  ZH: {
    badge: "扫码入口",
    title: "扫描珍珠二维码",
    subtitle: "使用摄像头直接进入溯源追踪流程；如果无法扫描，也可以手动输入珍珠 ID。",
    scannerReady: "摄像头已准备就绪，请对准 GDP 二维码。",
    loading: "正在请求摄像头权限并准备扫描器...",
    permissionDenied: "摄像头权限被拒绝。您仍可通过手动输入珍珠 ID 继续。",
    unavailable: "当前设备或浏览器不支持扫描器，请改用手动输入。",
    invalidQR: "已识别二维码，但其中不包含有效的 GDP 珍珠 ID。",
    retry: "重试扫描",
    cameraHint: "将二维码置于框内",
    manualTitle: "手动输入追踪编号",
    manualDesc: "支持格式：GDP001，或包含珍珠 ID 的完整追踪链接。",
    inputLabel: "珍珠 ID",
    inputPlaceholder: "输入 GDP001",
    submit: "打开追踪页",
    helper: "示例：GDP001",
    invalidManual: "请输入有效珍珠 ID，例如 GDP001。",
    backToHome: "返回首页",
    scanBenefitsTitle: "为什么使用此入口",
    scanBenefits: [
      "快速进入现有追踪流程",
      "无需后端或账户系统",
      "摄像头不可用时仍可继续",
    ],
  },
} as const;

export default function ScanPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const copy = scanCopy[language as keyof typeof scanCopy] ?? scanCopy.EN;
  const [manualValue, setManualValue] = React.useState("");
  const [manualError, setManualError] = React.useState<string | null>(null);
  const [scannerError, setScannerError] = React.useState<string | null>(null);

  const openTracking = React.useCallback((value: string) => {
    const pearlId = extractPearlIdFromScan(value);

    if (!pearlId) {
      setManualError(copy.invalidManual);
      return;
    }

    setManualError(null);
    setScannerError(null);
    router.push(`/tracking/${pearlId}`);
  }, [copy.invalidManual, router]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-6xl space-y-8">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                {copy.backToHome}
              </Link>
            </Button>

            <div className="grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
              <Card className="overflow-hidden rounded-[2.5rem] border-primary/10 bg-white shadow-2xl">
                <CardContent className="space-y-8 p-8 md:p-10">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-secondary">
                      <QrCode className="h-4 w-4" />
                      {copy.badge}
                    </div>
                    <div className="space-y-3">
                      <h1 className="text-3xl font-light tracking-[0.16em] text-primary md:text-4xl">{copy.title}</h1>
                      <p className="max-w-3xl text-base font-light leading-8 text-muted-foreground">{copy.subtitle}</p>
                    </div>
                  </div>

                  <QRScanner
                    labels={{
                      loading: copy.loading,
                      scannerReady: copy.scannerReady,
                      permissionDenied: copy.permissionDenied,
                      unavailable: copy.unavailable,
                      invalidQR: copy.invalidQR,
                      retry: copy.retry,
                      cameraHint: copy.cameraHint,
                    }}
                    onError={setScannerError}
                    onScan={(pearlId) => openTracking(pearlId)}
                  />

                  {scannerError && (
                    <div className="rounded-[1.5rem] border border-destructive/20 bg-destructive/5 px-5 py-4 text-sm font-light text-destructive">
                      {scannerError}
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="space-y-8">
                <Card className="rounded-[2.5rem] border-primary/10 bg-primary text-white shadow-2xl">
                  <CardContent className="space-y-6 p-8 md:p-10">
                    <div className="flex items-center gap-3 text-secondary">
                      <Keyboard className="h-5 w-5" />
                      <p className="text-xs font-bold uppercase tracking-[0.24em]">{copy.manualTitle}</p>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-light uppercase tracking-[0.16em]">{copy.manualTitle}</h2>
                      <p className="text-sm font-light leading-7 text-white/75">{copy.manualDesc}</p>
                    </div>

                    <form
                      className="space-y-4"
                      onSubmit={(event) => {
                        event.preventDefault();
                        openTracking(manualValue);
                      }}
                    >
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70" htmlFor="manual-pearl-id">
                          {copy.inputLabel}
                        </label>
                        <Input
                          id="manual-pearl-id"
                          value={manualValue}
                          onChange={(event) => {
                            setManualValue(event.target.value.toUpperCase());
                            if (manualError) {
                              setManualError(null);
                            }
                          }}
                          placeholder={copy.inputPlaceholder}
                          className="h-12 rounded-2xl border-white/15 bg-white/10 text-white placeholder:text-white/45"
                        />
                        <p className="text-xs font-light text-white/55">{copy.helper}</p>
                      </div>

                      {manualError && <p className="text-sm font-light text-secondary">{manualError}</p>}

                      <Button type="submit" className="h-12 w-full rounded-full bg-secondary text-primary hover:bg-white">
                        {copy.submit}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="rounded-[2.5rem] border-primary/10 bg-white shadow-xl">
                  <CardContent className="space-y-5 p-8">
                    <div className="flex items-center gap-3 text-primary">
                      <ShieldCheck className="h-5 w-5 text-secondary" />
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-secondary">{copy.scanBenefitsTitle}</p>
                    </div>
                    <div className="space-y-3">
                      {copy.scanBenefits.map((item) => (
                        <div key={item} className="rounded-[1.25rem] border border-primary/10 bg-primary/5 px-4 py-3 text-sm font-light leading-7 text-primary">
                          {item}
                        </div>
                      ))}
                    </div>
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