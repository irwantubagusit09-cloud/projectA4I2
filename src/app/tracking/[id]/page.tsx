"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { TRACKING_DATA, TRACKING_DATA_ID } from "@/lib/tracking-data";
import { cn } from "@/lib/utils";

export default function TrackingPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const id = params.id as string;

  // Get data based on language
  const dataSource = language === "ID" ? TRACKING_DATA_ID : TRACKING_DATA;
  const pearlData = dataSource[id.toUpperCase()];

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
    language === "ID" ? "id-ID" : language === "ZH" ? "zh-CN" : "en-US",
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
  const trackingText = language === "ZH"
    ? {
        ...t.tracking,
        title: "珍珠溯源追踪",
        subtitle: "验证真实性与产地",
        badge: "认证系统",
        origin: "产地",
        status: "状态",
        timestamp: "验证时间",
        verified: "真伪已验证",
        notFound: "系统中未找到该珍珠 ID",
        notFoundDesc: "您输入的 ID 与数据库中的任何珍珠都不匹配。请检查后再试。",
        viewDetails: "查看完整详情",
        backToHome: "返回首页",
        provenanceTimeline: "溯源时间线",
        stage: "阶段",
        allStagesComplete: "所有验证阶段已完成",
        stagesInProgress: "验证进行中",
      }
    : t.tracking;
  const zhStages = [
    {
      title: "龙目岛来源",
      desc: "该资产始于清晰可追溯的养殖来源，可作为初始产地参考点。",
    },
    {
      title: "RFID 身份",
      desc: "每颗珍珠都分配唯一的 RFID UID，使实体资产具备可追踪身份。",
    },
    {
      title: "溯源记录",
      desc: "养殖、质量验证与交易准备等关键触点都会被持续记录。",
    },
    {
      title: "区块链验证",
      desc: "关键记录会被哈希并绑定到数字记录上，以保护资产历史完整性。",
    },
    {
      title: "技术凭证",
      desc: "用户可在证明页面查看产地、RFID-UID、DNA-HASH 与验证状态。",
    },
  ];
  const stages = language === "ZH"
    ? pearlData.stages.map((stage, index) => ({
        ...stage,
        title: zhStages[index]?.title ?? stage.title,
        desc: zhStages[index]?.desc ?? stage.desc,
      }))
    : pearlData.stages;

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
                <div className="grid md:grid-cols-2 gap-6 pt-8 border-t border-border">
                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.origin}
                      </p>
                      <p className="text-xl font-light text-primary">
                        {pearlData.origin}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.rfidUid}
                      </p>
                      <p className="text-xl font-light text-primary font-mono">
                        {pearlData.rfidUid}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.dnaHash}
                      </p>
                      <p className="text-xl font-light text-primary font-mono">
                        {pearlData.dnaHash}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/10">
                    <CardContent className="p-6 space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {trackingText.status}
                      </p>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <p className="text-xl font-light text-green-600">
                          {trackingText.verified}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Timestamp */}
                <div className="text-center text-sm text-muted-foreground font-light">
                  {trackingText.timestamp}: {formattedDate}
                </div>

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

                  <div className="grid gap-6">
                    {stages.map((stage, index) => (
                      <Card 
                        key={index}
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
                    ))}
                  </div>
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
