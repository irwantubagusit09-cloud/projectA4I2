"use client";

import { useEffect, useState } from "react";
import { ChevronUp, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;

    const toggleVisibility = () => {
      const currentScrollY = window.scrollY;

      // Logika munculnya tombol
      if (currentScrollY > 400) {
        setIsVisible(true);
      } else if (currentScrollY < 10) {
        // Jika sudah di paling atas, pastikan status reset
        if (!isLaunching) {
          setIsVisible(false);
        }
      }

      // Trigger peluncuran roket saat scrol manual mencapai batas atas (jika sebelumnya tombol muncul)
      if (isVisible && currentScrollY < 50 && currentScrollY < lastScrollY && !isLaunching) {
        triggerLaunch();
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [isVisible, isLaunching]);

  const triggerLaunch = () => {
    if (isLaunching) return;
    
    setIsLaunching(true);
    
    // Jika dipicu manual (klik), lakukan scroll ke atas
    if (window.scrollY > 0) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    // Reset status setelah animasi selesai (0.4s sesuai config kencang)
    setTimeout(() => {
      setIsVisible(false);
      setIsLaunching(false);
    }, 400);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerLaunch();
  };

  return (
    <div
      className={cn(
        "fixed bottom-8 right-8 z-[60] transition-all duration-500",
        isLaunching 
          ? "animate-rocket-launch pointer-events-none" 
          : isVisible 
            ? "opacity-100 translate-y-0 scale-100" 
            : "opacity-0 translate-y-20 scale-75 pointer-events-none"
      )}
    >
      <div className="relative">
        <Button
          onClick={scrollToTop}
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-full bg-secondary hover:bg-secondary/90 text-primary shadow-2xl border border-primary/20 transition-all active:scale-95 group relative overflow-visible",
            isLaunching && "shadow-[0_0_50px_rgba(212,175,55,0.8)]"
          )}
          aria-label="Scroll to top"
        >
          {isLaunching ? (
            <Rocket className="w-6 h-6 text-primary fill-primary" />
          ) : (
            <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          )}
          <span className="text-[10px] font-bold tracking-widest uppercase">
            {t.common.backToTop}
          </span>
        </Button>

        {/* Efek Semburan Api Roket - Lurus ke bawah */}
        {isLaunching && (
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center w-full">
            {/* Api Inti */}
            <div className="w-4 h-16 bg-gradient-to-t from-transparent via-yellow-300 to-orange-600 blur-[1px] rounded-full animate-pulse" />
            {/* Cahaya Samping */}
            <div className="absolute top-0 w-10 h-10 bg-orange-500/50 rounded-full blur-xl animate-ping" />
            <div className="absolute top-2 w-6 h-12 bg-yellow-400/40 rounded-full blur-md" />
          </div>
        )}
      </div>
    </div>
  );
}
