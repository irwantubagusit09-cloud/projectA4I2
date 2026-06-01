"use client";

import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { MessageCircle, Mail } from "lucide-react";

interface ContactProps {
  hideImage?: boolean;
}

export function Contact({ hideImage = false }: ContactProps) {
  const { t, language } = useLanguage();
  const showcaseImage = PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")!;

  const isIndonesian = language === "ID";
  const partnershipLabel = isIndonesian ? "Kemitraan Strategis" : "Strategic Partnership";

  return (
    <section id="contact" className="py-24 bg-primary text-white relative">
      {/* Abstract Background Element */}
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx="90" cy="10" r="40" fill="white" />
          <circle cx="10" cy="90" r="30" fill="white" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={cn(
          "grid gap-16 items-center",
          hideImage ? "max-w-5xl mx-auto text-center" : "lg:grid-cols-2"
        )}>
          <div className="space-y-12">
            <div className="space-y-6">
              {/* Elegant Badge */}
              <div className={cn(
                "inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-[0.3em] animate-fade-in shadow-sm",
                hideImage && "mx-auto"
              )}>
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <span>{t.contact.badge}</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl md:text-5xl font-headline font-light text-secondary uppercase tracking-wider">{t.contact.title}</h3>
                <p className={cn(
                  "text-white/80 text-lg font-light leading-relaxed italic",
                  !hideImage ? "max-w-lg" : "max-w-3xl mx-auto"
                )}>
                  {t.contact.description}
                </p>
              </div>
            </div>

            <div className={cn(
              "w-full",
              hideImage ? "flex flex-col items-center space-y-6 md:space-y-10" : "space-y-6"
            )}>
              {hideImage ? (
                /* Home Page Layout: Responsive Horizontal/Vertical Hybrid */
                <div className="flex flex-col items-center space-y-10 w-full">
                  <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8 w-full">
                    {/* Official Inquiry Email Button */}
                    <a 
                      href={`mailto:${t.contact.emailContent}`}
                      className="flex items-center gap-4 bg-white/5 border border-white/10 px-4 md:px-6 py-3.5 rounded-2xl hover:bg-white/10 hover:border-secondary/30 transition-all duration-300 group cursor-pointer shadow-sm w-full md:w-auto md:min-w-[320px] lg:min-w-0"
                    >
                      <div className="flex items-center gap-2 shrink-0">
                        <Mail className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                        <span className="text-secondary text-[10px] md:text-sm font-bold uppercase tracking-widest">{t.contact.labels.email}</span>
                      </div>
                      <div className="w-px h-5 bg-white/20 shrink-0" />
                      <p className="text-white text-sm md:text-lg font-light tracking-wide break-all text-left">
                        {t.contact.emailContent}
                      </p>
                    </a>

                    {/* Strategic Partnership Email Button */}
                    <a 
                      href="mailto:partnership@gdppearl.com?subject=Strategic%20Partnership%20Inquiry"
                      className="flex items-center gap-4 bg-white/5 border border-white/10 px-4 md:px-6 py-3.5 rounded-2xl hover:bg-white/10 hover:border-secondary/30 transition-all duration-300 group cursor-pointer shadow-sm w-full md:w-auto md:min-w-[320px] lg:min-w-0"
                    >
                      <div className="flex items-center gap-2 shrink-0">
                        <Mail className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                        <span className="text-secondary text-[10px] md:text-sm font-bold uppercase tracking-widest">{partnershipLabel}</span>
                      </div>
                      <div className="w-px h-5 bg-white/20 shrink-0" />
                      <p className="text-white text-sm md:text-lg font-light tracking-wide break-all text-left">
                        partnership@gdppearl.com
                      </p>
                    </a>
                    
                    {/* WhatsApp Corporate Button */}
                    <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-4 md:px-6 py-3.5 rounded-2xl hover:bg-white/10 transition-all duration-300 group shadow-sm w-full md:w-auto md:min-w-[320px] lg:min-w-0">
                      <div className="flex items-center gap-2 shrink-0">
                        <MessageCircle className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                        <span className="text-secondary text-[10px] md:text-sm font-bold uppercase tracking-widest">{t.contact.labels.whatsapp}</span>
                      </div>
                      <div className="w-px h-5 bg-white/20 shrink-0" />
                      <p className="text-white text-sm md:text-lg font-light tracking-wide text-left">
                        {t.contact.phoneContent}
                      </p>
                    </div>
                  </div>
                  
                  {/* Centered Addresses */}
                  <div className="text-center max-w-2xl mx-auto space-y-10 px-4">
                    {/* Head Office Section */}
                    <div className="space-y-3">
                      <div className="w-12 h-px bg-secondary/30 mx-auto mb-4" />
                      <p className="text-secondary text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-1">
                        {t.contact.labels.headOffice} :
                      </p>
                      <p className="text-white text-sm md:text-lg font-light whitespace-pre-line leading-relaxed italic">
                        {t.contact.visitContent}
                      </p>
                    </div>

                    {/* Farm Section */}
                    <div className="space-y-3">
                      <div className="w-12 h-px bg-secondary/30 mx-auto mb-4" />
                      <p className="text-secondary text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-1">
                        {t.contact.labels.pearlFarm} :
                      </p>
                      <p className="text-white text-sm md:text-lg font-light whitespace-pre-line leading-relaxed italic">
                        {t.contact.pearlFarmContent}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Default Page Layout: Vertical with Labels */
                [
                  { title: t.contact.labels.email, content: t.contact.emailContent, icon: Mail, isLink: true, href: `mailto:${t.contact.emailContent}` },
                  { title: partnershipLabel, content: "partnership@gdppearl.com", icon: Mail, isLink: true, href: "mailto:partnership@gdppearl.com?subject=Strategic%20Partnership%20Inquiry" },
                  { title: t.contact.labels.whatsapp, content: t.contact.phoneContent, icon: MessageCircle, isLink: false, href: "" },
                  { title: t.contact.labels.visit, content: t.contact.visitContent, icon: null, isLink: false, href: "" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="mt-1">
                      {item.icon && <item.icon className="w-5 h-5 text-secondary" />}
                    </div>
                    <div>
                      <p className="text-secondary text-[10px] font-light uppercase tracking-widest">{item.title}</p>
                      {item.isLink ? (
                        <a href={item.href} className="text-white text-base md:text-lg font-light hover:text-secondary transition-colors break-words">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-white text-base md:text-lg font-light whitespace-pre-line break-words">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {!hideImage && (
            /* Photo Frame Container */
            <div className="relative max-w-2xl mx-auto lg:mx-0 w-full animate-fade-in">
              <div className="absolute -inset-4 bg-secondary/10 rounded-[2.5rem] blur-2xl opacity-50" />
              <div className="relative bg-white p-2 md:p-3 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-white/20 transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div className="relative aspect-video rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-muted">
                  <Image
                    src={showcaseImage.imageUrl}
                    alt={showcaseImage.description}
                    fill
                    className="object-cover transition-transform duration-1000 hover:scale-110"
                    data-ai-hint={showcaseImage.imageHint}
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.2)] pointer-events-none" />
                  <div className="absolute inset-4 border border-secondary/20 rounded-[1rem] md:rounded-[1.5rem] pointer-events-none" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}