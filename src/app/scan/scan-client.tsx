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

export default function ScanClient() {
  const router = useRouter();
  const { t } = useLanguage();
  const copy = t.scanner;
  const [manualValue, setManualValue] = React.useState("");
  const [manualError, setManualError] = React.useState<string | null>(null);
  const manualInputRef = React.useRef<HTMLInputElement | null>(null);
  const manualFormTitleId = "manual-tracking-title";
  const helperTextId = "manual-pearl-id-helper";
  const errorTextId = "manual-pearl-id-error";

  const openTracking = React.useCallback((value: string) => {
    const pearlId = extractPearlIdFromScan(value);

    if (!pearlId) {
      setManualError(copy.invalidManual);
      manualInputRef.current?.focus();
      return;
    }

    setManualError(null);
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

                  <div aria-live="polite" aria-atomic="true" className="sr-only" role="status">
                    {/* Scanner status updates for screen readers */}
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
                      cameraSelectLabel: copy.cameraSelectLabel,
                      cameraSelectPlaceholder: copy.cameraSelectPlaceholder,
                      toggleCamera: copy.toggleCamera,
                    }}
                    onScan={(pearlId) => openTracking(pearlId)}
                  />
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
                      <h2 id={manualFormTitleId} className="text-2xl font-light uppercase tracking-[0.16em]">{copy.manualTitle}</h2>
                      <p className="text-sm font-light leading-7 text-white/75">{copy.manualDesc}</p>
                    </div>

                    <form
                      aria-labelledby={manualFormTitleId}
                      className="space-y-4"
                      role="form"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (manualValue.trim()) {
                          openTracking(manualValue);
                        } else {
                          setManualError(copy.invalidManual);
                          manualInputRef.current?.focus();
                        }
                      }}
                    >
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/70" htmlFor="manual-pearl-id">
                          {copy.inputLabel}
                        </label>
                        <Input
                          ref={manualInputRef}
                          id="manual-pearl-id"
                          value={manualValue}
                          aria-describedby={manualError ? `${helperTextId} ${errorTextId}` : helperTextId}
                          aria-invalid={manualError ? "true" : "false"}
                          onChange={(event) => {
                            setManualValue(event.target.value.toUpperCase());
                            if (manualError) {
                              setManualError(null);
                            }
                          }}
                          placeholder={copy.inputPlaceholder}
                          className="h-12 rounded-2xl border-white/15 bg-white/10 text-white placeholder:text-white/45"
                        />
                        <p id={helperTextId} className="text-xs font-light text-white/55">{copy.helper}</p>
                      </div>

                      {manualError && (
                        <p id={errorTextId} className="text-sm font-light text-secondary" aria-live="assertive">
                          {manualError}
                        </p>
                      )}

                      <Button
                        type="submit"
                        className="h-12 w-full rounded-full bg-secondary text-primary hover:bg-white"
                        aria-label={`${copy.submit}: ${manualValue || copy.inputPlaceholder}`}
                      >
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
