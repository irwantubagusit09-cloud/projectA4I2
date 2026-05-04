"use client";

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
import { TRACKING_DATA, TRACKING_DATA_ID } from "@/lib/tracking-data";
import { cn } from "@/lib/utils";

export default function PearlDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const id = params.id as string;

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
                <h1 className="text-3xl font-light text-primary">Pearl not found</h1>
                <p className="text-muted-foreground">The pearl ID you are looking for does not exist in our collection.</p>
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/shop">Browse Collection</Link>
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
                {language === "ID" ? "Kembali ke Tracking" : "Back to Tracking"}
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
                        {language === "ID" ? "Kualitas" : "Quality"}
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-4 text-center space-y-1">
                      <TrendingUp className="w-6 h-6 mx-auto text-secondary" />
                      <p className="text-2xl font-light text-primary">{details.size}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {language === "ID" ? "Ukuran" : "Size"}
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-4 text-center space-y-1">
                      <ShieldCheck className="w-6 h-6 mx-auto text-secondary" />
                      <p className="text-2xl font-light text-primary">{details.luster}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {language === "ID" ? "Kilau" : "Luster"}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                    <span>{language === "ID" ? "Koleksi Premium" : "Premium Collection"}</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-light text-primary leading-tight tracking-wide">
                    {displayName}
                  </h1>
                  
                  <div className="flex items-baseline gap-3">
                    <p className="text-4xl font-light text-secondary">{details.price}</p>
                    <span className="text-sm text-muted-foreground">
                      {language === "ID" ? "per butir" : "per piece"}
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
                      {language === "ID" ? "Spesifikasi" : "Specifications"}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {language === "ID" ? "ID Mutiara" : "Pearl ID"}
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
                          {language === "ID" ? "Warna" : "Color"}
                        </p>
                        <p className="text-sm font-light text-primary">{details.color}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {language === "ID" ? "Bentuk" : "Shape"}
                        </p>
                        <p className="text-sm font-light text-primary">{details.shape}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {language === "ID" ? "Berat" : "Weight"}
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
                          {language === "ID" ? "Keaslian Terverifikasi" : "Authenticity Verified"}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {t.tracking.dnaHash}: {pearlData.dnaHash}
                        </p>
                      </div>
                    </div>
                    
                    {details.certificateUrl && (
                      <Button variant="outline" size="sm" asChild className="w-full gap-2">
                        <a href={details.certificateUrl} download>
                          <Download className="w-4 h-4" />
                          {language === "ID" ? "Unduh Sertifikat" : "Download Certificate"}
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {/* CTA Buttons */}
                <div className="space-y-3 pt-4">
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-lg shadow-lg shadow-primary/20">
                    {language === "ID" ? "Hubungi Concierge" : "Contact Concierge"}
                  </Button>
                  
                  <Button asChild size="lg" variant="outline" className="w-full rounded-full py-6 text-lg">
                    <Link href={`/tracking/${id}`}>
                      {language === "ID" ? "Lihat Riwayat Provenans" : "View Provenance History"}
                    </Link>
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  <Badge variant="outline" className="text-xs">
                    {language === "ID" ? "Garansi Keaslian" : "Authenticity Guaranteed"}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {language === "ID" ? "Pelacakan Blockchain" : "Blockchain Tracked"}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {language === "ID" ? "Asuransi Tersedia" : "Insurance Available"}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {language === "ID" ? "Pengiriman Global" : "Worldwide Shipping"}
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
