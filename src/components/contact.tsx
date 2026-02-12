
"use client";

import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

interface ContactProps {
  hideImage?: boolean;
}

export function Contact({ hideImage = false }: ContactProps) {
  const { t } = useLanguage();
  const showcaseImage = PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")!;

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
          hideImage ? "max-w-4xl mx-auto text-center" : "lg:grid-cols-2"
        )}>
          <div className={cn("space-y-8", hideImage && "flex flex-col items-center")}>
            <div className="space-y-4">
              <h2 className="text-white font-light uppercase tracking-widest text-sm">{t.contact.badge}</h2>
              <h3 className="text-3xl md:text-4xl font-headline font-light text-secondary">{t.contact.title}</h3>
              <p className={cn(
                "text-white text-lg leading-relaxed font-light",
                !hideImage ? "max-w-lg" : "max-w-2xl mx-auto"
              )}>
                {t.contact.description}
              </p>
            </div>

            <div className={cn(
              "space-y-6 w-full",
              hideImage ? "flex flex-col items-center" : ""
            )}>
              {[
                { title: t.contact.labels.email, content: t.contact.emailContent },
                { title: t.contact.labels.phone, content: t.contact.phoneContent },
                { title: t.contact.labels.visit, content: t.contact.visitContent },
              ].map((item, i) => (
                <div key={i} className={cn("flex items-center space-x-4", hideImage && "justify-center")}>
                  <div className={cn(hideImage && "text-center")}>
                    {!hideImage && (
                      <p className="text-secondary text-sm font-light uppercase tracking-tighter">{item.title}</p>
                    )}
                    <p className="text-white text-lg font-light whitespace-pre-line">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {!hideImage && (
            /* Photo Frame Container - Adjusted for better height and responsiveness */
            <div className="relative max-w-2xl mx-auto lg:mx-0 w-full animate-fade-in">
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-4 bg-secondary/10 rounded-[2.5rem] blur-2xl opacity-50" />
              
              {/* The Luxury Frame */}
              <div className="relative bg-white p-3 rounded-[2.5rem] shadow-2xl border border-white/20 transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-muted">
                  <Image
                    src={showcaseImage.imageUrl}
                    alt={showcaseImage.description}
                    fill
                    className="object-cover transition-transform duration-1000 hover:scale-110"
                    data-ai-hint={showcaseImage.imageHint}
                  />
                  
                  {/* Frame Overlays */}
                  <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.2)] pointer-events-none" />
                  <div className="absolute inset-4 border border-secondary/20 rounded-[1.5rem] pointer-events-none" />
                  
                  {/* Brand Seal */}
                  <div className="absolute bottom-6 right-6 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-secondary/40 flex items-center justify-center animate-pulse">
                      <span className="text-[8px] md:text-[10px] text-secondary font-light tracking-widest">GDP</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Label */}
              <div className="absolute -bottom-6 -left-6 bg-white py-3 px-6 rounded-2xl shadow-xl border border-primary/5 hidden md:block">
                <p className="text-primary font-light text-xs uppercase tracking-widest">
                  {t.hero.badge}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
