import type { Metadata } from 'next';
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ShieldCheck, Cpu, Waves, Database, Compass, Eye, TrendingUp } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: 'Bablla IDOC | Operational Visibility Platform | Genesis Digital Pearl',
  description: 'Bablla Integrated Digital Operations Center (IDOC) showcases operational visibility, executive monitoring, and digital transformation capabilities within the Genesis Digital Pearl ecosystem.',
  alternates: {
    canonical: 'https://gdppearl.com/projects/bablla-idoc',
  },
  openGraph: {
    title: 'Bablla IDOC | Operational Visibility Platform | Genesis Digital Pearl',
    description: 'Bablla Integrated Digital Operations Center (IDOC) showcases operational visibility, executive monitoring, and digital transformation capabilities within the Genesis Digital Pearl ecosystem.',
    url: 'https://gdppearl.com/projects/bablla-idoc',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Bablla IDOC Platform Overview',
      }
    ],
  },
  twitter: {
    title: 'Bablla IDOC | Operational Visibility Platform | Genesis Digital Pearl',
    description: 'Bablla Integrated Digital Operations Center (IDOC) showcases operational visibility, executive monitoring, and digital transformation capabilities within the Genesis Digital Pearl ecosystem.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg'],
  }
};

export default function BabllaIdocPage() {
  const diagnosticLogs = [
    { time: "18:42:01", msg: "Lombok South grid connection stable", status: "ok" },
    { time: "18:42:04", msg: "Nursery Wave Sensor [Grid-1A] transmitting", status: "ok" },
    { time: "18:42:15", msg: "Sea Surface Temperature stable at 28.2°C", status: "ok" },
    { time: "18:43:10", msg: "Vault Gate 02 status: SECURE (Autolock active)", status: "ok" },
    { time: "18:43:12", msg: "Biometric and RFID synchronization match: 100%", status: "ok" }
  ];

  return (
    <main className="min-h-screen bg-background relative">
      <Navbar />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-border bg-primary text-white">
        <div className="absolute inset-0 z-0 opacity-15">
          <Image 
            src="/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg" 
            alt="Lombok Maritime Grid" 
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-primary/95 z-0" />
        
        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-secondary text-[10px] font-bold uppercase tracking-[0.3em] mx-auto">
            <span>Strategic Showcase</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-headline font-light tracking-widest uppercase leading-tight">
            Bablla Integrated Operations Center (IDOC)
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide italic text-primary-foreground/90 max-w-2xl mx-auto">
            Operational visibility and executive monitoring platform supporting transparent, secure, and efficient digital operations across the pearl aquaculture grid.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl space-y-20">
          
          {/* Executive Summary */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">01 / OVERVIEW</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">Executive Summary</h2>
            </div>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed text-justify">
              <p>
                Biological assets and vaulted reserves are the physical backbones of PT. Genesis Digital Pearl’s (GDP) digital tokenization and dynamic digital twin networks. Managing offshore aquacultures in Lombok Selatan and secure processing environments requires high-level risk mitigation and absolute visibility.
              </p>
              <p>
                The <strong>Bablla Integrated Digital Operations Center (IDOC)</strong> establishes the definitive physical intelligence layer. By combining multi-point remote marine camera feeds, water telemetry sensor grids, and automated vault audit trails, the Bablla grid provides executive management and strategic investment partners with an immutable, live observation window into daily offshore realities.
              </p>
            </div>
          </div>

          {/* Business Challenge */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">02 / RISK MANAGEMENT</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">The Business Challenge</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 text-muted-foreground font-light text-sm">
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">Fragmented Remote Sites</h4>
                <p className="leading-relaxed">Offshore cultivation grids and vaulted holdings exist in remote marine zones, historically cut off from unified management portals.</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">Delayed Awareness</h4>
                <p className="leading-relaxed">Traditional aquaculture relies on manual data recording, making environmental shifts or physical security alerts visible only hours too late.</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">Lack of Custody Visibility</h4>
                <p className="leading-relaxed">Premium asset movements inside physical vault areas require visible, real-time logging to prove secure chain of custody to underwriters.</p>
              </div>
              <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 space-y-3">
                <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
                <h4 className="font-bold text-primary uppercase tracking-wider text-xs">Disconnected Metrics</h4>
                <p className="leading-relaxed">Physical custody records and marine environmental grids are treated as software silos, decoupled from corporate financial ledgers.</p>
              </div>
            </div>
          </div>

          {/* Strategic Vision */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start border-b border-primary/10 pb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">03 / FUTURE STATE</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">Strategic Vision</h2>
            </div>
            <div className="bg-primary text-white rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl space-y-6">
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl md:text-2xl font-light uppercase tracking-widest text-secondary">
                "Securing the Physical Anchor of Digital Trust"
              </h3>
              <p className="text-base md:text-lg leading-relaxed font-light italic text-primary-foreground/90">
                PT. Genesis Digital Pearl is bridging the physical world with immutable digital ledgers. The Bablla IDOC is our standard for remote operations oversight, guaranteeing crop safety, lowering bank underwriting margins, and providing military-grade custody audit trails for international jewelry commerce.
              </p>
            </div>
          </div>

          {/* Mockup Dashboard wireframe */}
          <div className="space-y-6 border-b border-primary/10 pb-16">
            <div className="text-center space-y-2">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">04 / THE SYSTEM</span>
              <h2 className="text-2xl font-light tracking-widest uppercase text-primary">Executive Dashboard Concept</h2>
              <p className="text-muted-foreground font-light text-sm italic">Simulated real-time tracking interface designed for executive board auditing.</p>
            </div>

            <div className="rounded-[3rem] border border-primary/15 bg-slate-950 p-6 md:p-10 shadow-2xl font-mono text-[11px] leading-6 text-emerald-300">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row justify-between border-b border-emerald-500/20 pb-4 mb-6 gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white font-bold tracking-widest uppercase text-xs">GDP LOMBOK IDOC SYSTEM</span>
                </div>
                <div className="flex gap-4 text-emerald-400/70 text-[10px]">
                  <span>NODE: ACTIVE</span>
                  <span>SECURITY CODE: GDP-88X-OK</span>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div className="space-y-4 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5">
                  <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">Active Site Directory</p>
                  <ul className="space-y-2 text-emerald-300/80">
                    <li className="flex justify-between"><span>[+] Lombok South Cluster</span> <span className="text-emerald-400">ONLINE</span></li>
                    <li className="pl-4 flex justify-between"><span>|- Farm Grid 01 (Nurseries)</span> <span className="text-emerald-400">ACTIVE</span></li>
                    <li className="pl-4 flex justify-between"><span>|- Farm Grid 02 (Grow-out)</span> <span className="text-emerald-400">ACTIVE</span></li>
                    <li className="flex justify-between"><span>[+] Primary Vault Reserve</span> <span className="text-emerald-400">SECURE</span></li>
                    <li className="pl-4 flex justify-between"><span>|- Vault Gate 02 Vault Portal</span> <span className="text-emerald-400">MONITORED</span></li>
                  </ul>
                </div>

                <div className="space-y-4 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5">
                  <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">Nursery Marine Telemetry</p>
                  <ul className="space-y-2 text-emerald-300/80">
                    <li className="flex justify-between"><span>- Sea Surface Temp:</span> <span className="text-white">28.2 °C (Optimal)</span></li>
                    <li className="flex justify-between"><span>- Salinity Level  :</span> <span className="text-white">34.1 ppt (Optimal)</span></li>
                    <li className="flex justify-between"><span>- Active Wave Amp :</span> <span className="text-white">1.15 m</span></li>
                    <li className="flex justify-between"><span>- Nacre Growth Rate:</span> <span className="text-emerald-400">98% (Excellent)</span></li>
                  </ul>
                </div>
              </div>

              {/* Console Logs */}
              <div className="rounded-2xl border border-emerald-500/10 bg-slate-900 p-5 space-y-3">
                <p className="text-white font-bold uppercase tracking-wider text-xs border-b border-emerald-500/10 pb-2">Live Vault Gate Audit Feed</p>
                <div className="space-y-1 font-mono text-[10px] text-emerald-400/90">
                  {diagnosticLogs.map((log, i) => (
                    <div key={i} className="flex justify-between gap-4 border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
                      <span className="text-emerald-400/70">{log.time} -- {log.msg}</span>
                      <span className="text-emerald-400 font-bold">[VERIFIED]</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Relationship and Roadmap */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">INTEGRATION</span>
              <h3 className="text-xl font-headline font-light tracking-widest text-primary uppercase">Relationship to GDP</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed text-justify">
                The Bablla IDOC links biological realities to decentralized data structures. By securing the offshore environments and physical vault assets, it guarantees the validity of our NFT provenance certificates and dynamic digital twin ledgers. It provides the immutable operational anchor that makes tokenized luxury commodities verifiable.
              </p>
            </div>

            <div className="space-y-4 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
              <span className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase block">ROADMAP</span>
              <h3 className="text-xl font-headline font-light tracking-widest text-primary uppercase">Future Capabilities</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed text-justify">
                Future phases will integrate automated multispectral drone diagnostics for nacre health auditing, real-time smart-contract triggers linked to telemetry arrays, and secure biometric vault linkages for third-party custodian vault operations, cementing Lombok's status as a global leader in high-tech digital luxury.
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
