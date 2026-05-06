"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  SIMULATION_CERTIFICATE_LAYOUT,
  SIMULATION_CERTIFICATE_PAGE,
  SIMULATION_CERTIFICATE_TEMPLATE_PATH,
} from "@/lib/simulation/certificateLayout";
import { getStoredCertificateById, getStoredCertificates } from "@/lib/simulation/client";
import type { SimulationCertificate } from "@/lib/simulation/types";

function toPercentX(x: number) {
  return `${(x / SIMULATION_CERTIFICATE_PAGE.widthMm) * 100}%`;
}

function toPercentY(y: number) {
  return `${(y / SIMULATION_CERTIFICATE_PAGE.heightMm) * 100}%`;
}

function toPercentWidth(width: number) {
  return `${(width / SIMULATION_CERTIFICATE_PAGE.widthMm) * 100}%`;
}

function getPreviewFontSize(
  value: string,
  maxFontSize: number,
  minFontSize: number,
) {
  const overflowBias = Math.max(0, value.length - 18);
  const nextSize = maxFontSize - overflowBias * 0.12;
  return `${Math.max(minFontSize, nextSize) * 1.45}px`;
}

export function CertificatePreviewClient() {
  const searchParams = useSearchParams();
  const [certificate, setCertificate] = useState<SimulationCertificate | null | undefined>(undefined);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const requestedId = searchParams.get("id");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const selectedCertificate = requestedId
      ? getStoredCertificateById(window.localStorage, requestedId)
      : getStoredCertificates(window.localStorage)[0] ?? null;

    setCertificate(selectedCertificate);
  }, [requestedId]);

  useEffect(() => {
    if (!certificate || typeof window === "undefined") {
      return;
    }

    QRCode.toDataURL(`${window.location.origin}${certificate.verificationPath}`, {
      margin: 1,
      width: 240,
    }).then(setQrCodeUrl);
  }, [certificate]);

  const issueDate = useMemo(() => {
    if (!certificate) {
      return "";
    }

    return new Date(certificate.issuedAt).toLocaleDateString();
  }, [certificate]);

  return (
    <main className="min-h-screen bg-[#0b1f16] text-white">
      <Navbar />

      <section className="pt-36 pb-20">
        <div className="container mx-auto px-6 space-y-8">
          <Button asChild variant="ghost" className="gap-2 text-white hover:bg-white/10 hover:text-white rounded-full px-6 font-light">
            <Link href="/profile">
              <ArrowLeft className="w-4 h-4" />
              Back to Profile
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
            <Card className="border border-[#cfa84f]/20 bg-[#081811] shadow-2xl">
              <CardContent className="p-4 md:p-8">
                {certificate === undefined ? (
                  <div className="py-24 text-center text-white/70">Loading certificate preview...</div>
                ) : certificate ? (
                  <div className="mx-auto w-full max-w-[760px]">
                    <div
                      className="relative aspect-[1054/1492] w-full overflow-hidden rounded-[24px] bg-cover bg-center shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
                      style={{ backgroundImage: `url(${SIMULATION_CERTIFICATE_TEMPLATE_PATH})` }}
                    >
                      <div
                        className="absolute text-[#d6b053] font-normal uppercase tracking-[0.02em]"
                        style={{
                          left: toPercentX(SIMULATION_CERTIFICATE_LAYOUT.ownerName.x),
                          top: toPercentY(SIMULATION_CERTIFICATE_LAYOUT.ownerName.y),
                          width: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.ownerName.maxWidth),
                          fontSize: getPreviewFontSize(
                            certificate.ownerName,
                            SIMULATION_CERTIFICATE_LAYOUT.ownerName.maxFontSize,
                            SIMULATION_CERTIFICATE_LAYOUT.ownerName.minFontSize,
                          ),
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {certificate.ownerName.toUpperCase()}
                      </div>

                      <div
                        className="absolute text-[#d6b053] font-normal tracking-[0.01em]"
                        style={{
                          left: toPercentX(SIMULATION_CERTIFICATE_LAYOUT.productName.x),
                          top: toPercentY(SIMULATION_CERTIFICATE_LAYOUT.productName.y),
                          width: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.productName.maxWidth),
                          fontSize: getPreviewFontSize(
                            certificate.productName,
                            SIMULATION_CERTIFICATE_LAYOUT.productName.maxFontSize,
                            SIMULATION_CERTIFICATE_LAYOUT.productName.minFontSize,
                          ),
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        {certificate.productName}
                      </div>

                      <div
                        className="absolute text-[#d6b053] font-normal tracking-[0.01em]"
                        style={{
                          left: toPercentX(SIMULATION_CERTIFICATE_LAYOUT.certificateNumber.x),
                          top: toPercentY(SIMULATION_CERTIFICATE_LAYOUT.certificateNumber.y),
                          width: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.certificateNumber.maxWidth),
                          fontSize: getPreviewFontSize(
                            certificate.certificateNumber,
                            SIMULATION_CERTIFICATE_LAYOUT.certificateNumber.maxFontSize,
                            SIMULATION_CERTIFICATE_LAYOUT.certificateNumber.minFontSize,
                          ),
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {certificate.certificateNumber}
                      </div>

                      <div
                        className="absolute text-[#d6b053] font-normal tracking-[0.01em]"
                        style={{
                          left: toPercentX(SIMULATION_CERTIFICATE_LAYOUT.issueDate.x),
                          top: toPercentY(SIMULATION_CERTIFICATE_LAYOUT.issueDate.y),
                          width: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.issueDate.maxWidth),
                          fontSize: getPreviewFontSize(
                            issueDate,
                            SIMULATION_CERTIFICATE_LAYOUT.issueDate.maxFontSize,
                            SIMULATION_CERTIFICATE_LAYOUT.issueDate.minFontSize,
                          ),
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {issueDate}
                      </div>

                      {qrCodeUrl && (
                        <img
                          src={qrCodeUrl}
                          alt="Certificate verification QR"
                          className="absolute"
                          style={{
                            left: toPercentX(SIMULATION_CERTIFICATE_LAYOUT.qrCode.x),
                            top: toPercentY(SIMULATION_CERTIFICATE_LAYOUT.qrCode.y),
                            width: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.qrCode.size),
                            height: toPercentWidth(SIMULATION_CERTIFICATE_LAYOUT.qrCode.size),
                          }}
                        />
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center text-white/70">No certificate found to preview.</div>
                )}
              </CardContent>
            </Card>

            <Card className="border border-[#cfa84f]/20 bg-[#081811] text-white shadow-2xl">
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#d6b053]/70">Preview Notes</p>
                  <h1 className="mt-2 text-2xl font-light text-[#f4deb0]">Certificate Layout</h1>
                </div>

                <p className="text-sm leading-6 text-white/70">
                  This preview uses the same template image and coordinate config as the PDF generator, so visual tuning here maps directly to the exported certificate.
                </p>

                {certificate && (
                  <dl className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                    <div>
                      <dt className="text-[#d6b053]">Owner</dt>
                      <dd>{certificate.ownerName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#d6b053]">Product</dt>
                      <dd>{certificate.productName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#d6b053]">Number</dt>
                      <dd>{certificate.certificateNumber}</dd>
                    </div>
                    <div>
                      <dt className="text-[#d6b053]">Issued</dt>
                      <dd>
                        <time dateTime={new Date(certificate.issuedAt).toISOString()}>{issueDate}</time>
                      </dd>
                    </div>
                  </dl>
                )}

                <div className="grid gap-3">
                  <Button asChild className="rounded-full bg-[#d6b053] text-[#102116] hover:bg-[#e0bc68]">
                    <Link href="/profile">Back to Certificates</Link>
                  </Button>
                  {certificate && (
                    <Button asChild variant="outline" className="rounded-full border-[#d6b053]/40 bg-transparent text-[#f4deb0] hover:bg-[#d6b053]/10 hover:text-[#f4deb0]">
                      <Link href={certificate.verificationPath}>Open Verify Page</Link>
                    </Button>
                  )}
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
