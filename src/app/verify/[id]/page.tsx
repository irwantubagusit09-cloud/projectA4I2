"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShieldCheck, XCircle } from "lucide-react";
import { getStoredCertificateById } from "@/lib/simulation/client";
import type { SimulationCertificate } from "@/lib/simulation/types";

export default function VerifyCertificatePage() {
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
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-8">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white rounded-full px-6 font-light">
              <Link href="/profile">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Link>
            </Button>

            <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-10 space-y-8 text-center">
                {certificate ? (
                  <>
                    <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-10 h-10 text-emerald-600" />
                    </div>
                    <div className="space-y-2">
                      <h1 className="text-3xl font-light text-primary uppercase tracking-widest">Certificate Verified</h1>
                      <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">VALID (simulation)</p>
                    </div>

                    <div className="grid gap-4 text-left max-w-xl mx-auto">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Owner</p>
                        <p className="text-base font-light text-primary">{certificate.ownerName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Product</p>
                        <p className="text-base font-light text-primary">{certificate.productName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Certificate Number</p>
                        <p className="text-base font-light text-primary">{certificate.certificateNumber}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Issued Date</p>
                        <p className="text-base font-light text-primary">{new Date(certificate.issuedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto">
                      <XCircle className="w-10 h-10 text-red-600" />
                    </div>
                    <div className="space-y-2">
                      <h1 className="text-3xl font-light text-primary uppercase tracking-widest">Invalid Certificate</h1>
                      <p className="text-muted-foreground font-light">The certificate could not be verified in this simulation environment.</p>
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