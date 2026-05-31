"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage, type Language } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { usePearlData } from "@/lib/use-pearl-data";
import { cn } from "@/lib/utils";

export default function TrackingPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const id = params.id as string;
  const localeByLanguage: Record<Language, string> = {
    EN: "en-US",
    ID: "id-ID",
    ZH: "zh-CN",
    ES: "es-ES",
    FR: "fr-FR",
    JA: "ja-JP",
    DE: "de-DE",
    AR: "ar-SA",
    RU: "ru-RU",
    KO: "ko-KR",
    IT: "it-IT",
    PT: "pt-BR",
    HI: "hi-IN",
    TR: "tr-TR",
    VI: "vi-VN",
    TH: "th-TH",
    NL: "nl-NL",
    SV: "sv-SE",
    PL: "pl-PL",
    MS: "ms-MY",
    UK: "uk-UA",
    EL: "el-GR",
  };
  
  // Get data dynamically from Supabase or fallback
  const { data: pearlData, loading } = usePearlData(id, language);

  // Show loading indicator for asynchronous non-cached resolves
  if (loading && !pearlData) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-40 pb-24 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-secondary border-t-transparent animate-spin mx-auto" />
            <p className="text-sm font-light text-muted-foreground tracking-widest uppercase">Loading Provenance...</p>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  // Check if pearl not found
  if (!pearlData) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        
        <section className="pt-40 pb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-red-500/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 font-light">
                <Link href="/">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  {t.tracking.backToHome}
                </Link>
              </Button>
              
              <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border p-16 space-y-8">
                <div className="w-24 h-24 mx-auto rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle className="w-12 h-12 text-red-500" />
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-3xl font-light text-primary">
                    {t.tracking.notFound}
                  </h1>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    {t.tracking.notFoundDesc}
                  </p>
                  <p className="text-sm text-muted-foreground font-mono bg-muted px-4 py-2 rounded-lg inline-block">
                    ID: {id}
                  </p>
                </div>

                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/">
                    {t.tracking.backToHome}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  // Format timestamp
  const formattedDate = new Date(pearlData.timestamp).toLocaleDateString(
    localeByLanguage[language] ?? "en-US",
    {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
    }
  );

  // Check if all stages completed
  const allStagesComplete = pearlData.stages.every(stage => stage.completed);
  const trackingText = t.tracking;
  const tStages = t.tracking.stages as unknown as Array<{ stage: string; title: string; meta: string; desc: string }> | undefined;
  const stages = pearlData.stages.map((stage, index) => ({
    ...stage,
    title: tStages?.[index]?.title ?? stage.title,
    desc: tStages?.[index]?.desc ?? stage.desc,
  }));

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 font-light">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {trackingText.backToHome}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                {/* Header */}
                <div className="text-center space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                      <path d="m9 12 2 2 4-4"/>
                    </svg>
                    <span>{trackingText.badge}</span>
                  </div>
                  
                  <div className="w-32 h-32 mx-auto rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-xl overflow-hidden relative">
                    <Image 
                      src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                      alt="GDP Logo" 
                      fill
                      sizes="128px"
                      className="object-cover"
                       priority
                    />
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-3xl md:text-4xl font-light text-primary leading-tight tracking-wider">
                      {trackingText.title}
                    </h1>
                    <p className="text-lg text-muted-foreground font-light">
                      {trackingText.subtitle}
                    </p>
                  </div>
                </div>

                {/* Pearl Information */}
                <dl className="grid md:grid-cols-2 gap-6 pt-8 border-t border-border">
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.origin}
                      </dt>
                      <dd className="text-xl font-light text-primary">
                        {pearlData.origin}
                      </dd>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.rfidUid}
                      </dt>
                      <dd className="text-xl font-light text-primary font-mono">
                        {pearlData.rfidUid}
                      </dd>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.dnaHash}
                      </dt>
                      <dd className="text-xl font-light text-primary font-mono">
                        {pearlData.dnaHash}
                      </dd>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.status}
                      </dt>
                      <dd className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <p className="text-xl font-light text-green-600">
                          {trackingText.verified}
                        </p>
                      </dd>
                    </CardContent>
                  </Card>
                </dl>

                {/* Timestamp */}
                <p className="text-center text-sm text-muted-foreground font-light">
                  {trackingText.timestamp}:{" "}
                  <time dateTime={new Date(pearlData.timestamp).toISOString()}>{formattedDate}</time>
                </p>

                {/* Provenance Timeline */}
                <div className="pt-12 space-y-8">
                  <div className="text-center space-y-4">
                    <h2 className="text-2xl font-light text-primary tracking-wider uppercase">
                      {trackingText.provenanceTimeline}
                    </h2>
                    <p className="text-muted-foreground font-light">
                      {allStagesComplete ? trackingText.allStagesComplete : trackingText.stagesInProgress}
                    </p>
                  </div>

                  <ol className="grid gap-6">
                    {stages.map((stage, index) => (
                      <li key={index} className="list-none">
                        <Card 
                          className={cn(
                            "border-2 transition-all",
                            stage.completed 
                              ? "border-secondary/30 bg-secondary/5" 
                              : "border-muted bg-muted/30"
                          )}
                        >
                          <CardContent className="p-8">
                            <div className="flex items-start gap-6">
                              <div className={cn(
                                "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-2",
                                stage.completed
                                  ? "bg-secondary text-white border-secondary"
                                  : "bg-muted text-muted-foreground border-muted-foreground/30"
                              )}>
                                {stage.completed ? (
                                  <CheckCircle2 className="w-6 h-6" />
                                ) : (
                                  <Clock className="w-6 h-6" />
                                )}
                              </div>

                              <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline" className="text-xs font-medium uppercase tracking-wider">
                                    {trackingText.stage} {stage.stage}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground uppercase tracking-widest">
                                    {stage.meta}
                                  </span>
                                </div>
                                
                                <h3 className="text-xl font-medium text-primary">
                                  {stage.title}
                                </h3>
                                
                                <p className="text-muted-foreground leading-relaxed font-light">
                                  {stage.desc}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* CTA */}
                <div className="pt-8 border-t border-border text-center">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 h-auto text-lg gap-3 shadow-lg shadow-primary/20">
                    <Link href={`/pearl-details/${id}`}>
                      {trackingText.viewDetails}
                    </Link>
                  </Button>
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
