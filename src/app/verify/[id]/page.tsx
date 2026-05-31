"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, ShieldCheck, XCircle } from "lucide-react";
import { getStoredCertificateById } from "@/lib/simulation/client";
import type { SimulationCertificate } from "@/lib/simulation/types";

import { SOFT_LAUNCH_MODE } from "@/config/soft-launch";
import { PrivateBetaAccess } from "@/components/private-beta-access";

export default function VerifyCertificatePage() {
  if (SOFT_LAUNCH_MODE) {
    return <PrivateBetaAccess moduleName="Verification Service" />;
  }
  const params = useParams();
  const id = params.id as string;
  const [certificate, setCertificate] = useState<SimulationCertificate | null | undefined>(undefined);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    setCertificate(getStoredCertificateById(window.localStorage, id));
  }, [id]);

  if (certificate === undefined) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f5efe0_0%,#faf8f2_32%,#efe8db_100%)]">
      <Navbar />

      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(193,154,59,0.08),transparent_35%,rgba(14,66,42,0.06)_100%)] pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-8">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white rounded-full px-6 font-light">
              <Link href="/profile">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Link>
            </Button>

            <Card className="border border-[#caa85a]/15 shadow-[0_30px_80px_rgba(25,25,25,0.12)] bg-white/90 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-10 md:p-12 space-y-8 text-center">
                {certificate ? (
                  <>
                    <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center mx-auto shadow-inner shadow-emerald-100">
                      <ShieldCheck className="w-11 h-11 text-emerald-600" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#b49247]">Certificate Status</p>
                      <h1 className="text-3xl md:text-4xl font-light text-primary uppercase tracking-widest">Certificate Verified</h1>
                      <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">VALID (simulation)</p>
                    </div>

                    <dl className="grid gap-4 text-left max-w-xl mx-auto rounded-[2rem] border border-primary/5 bg-primary/[0.02] p-6 md:grid-cols-2">
                      <div className="space-y-1">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Owner</dt>
                        <dd className="text-base font-light text-primary">{certificate.ownerName}</dd>
                      </div>
                      <div className="space-y-1">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Product</dt>
                        <dd className="text-base font-light text-primary">{certificate.productName}</dd>
                      </div>
                      <div className="space-y-1">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Certificate Number</dt>
                        <dd className="text-base font-light text-primary">{certificate.certificateNumber}</dd>
                      </div>
                      <div className="space-y-1">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Issued Date</dt>
                        <dd className="text-base font-light text-primary">
                          <time dateTime={new Date(certificate.issuedAt).toISOString()}>{new Date(certificate.issuedAt).toLocaleDateString()}</time>
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                      <Button asChild className="rounded-full bg-primary px-6 uppercase tracking-widest text-xs font-bold">
                        <Link href={`/certificate-preview?id=${certificate.id}`}>
                          <Eye className="w-4 h-4 mr-2" />
                          Open Preview
                        </Link>
                      </Button>
                      <Button asChild variant="outline" className="rounded-full border-primary/10 px-6 uppercase tracking-widest text-xs font-bold">
                        <Link href="/profile">Back to Profile</Link>
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center mx-auto shadow-inner shadow-red-100">
                      <XCircle className="w-11 h-11 text-red-600" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#b49247]">Certificate Status</p>
                      <h1 className="text-3xl md:text-4xl font-light text-primary uppercase tracking-widest">Invalid Certificate</h1>
                      <p className="text-muted-foreground font-light max-w-lg mx-auto">The certificate could not be verified in this simulation environment.</p>
                    </div>

                    <div className="flex justify-center">
                      <Button asChild variant="outline" className="rounded-full border-primary/10 px-6 uppercase tracking-widest text-xs font-bold">
                        <Link href="/profile">Back to Profile</Link>
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}