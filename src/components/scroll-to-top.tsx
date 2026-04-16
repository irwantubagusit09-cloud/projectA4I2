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
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        // Reset status peluncuran jika kita kembali ke atas secara manual
        if (window.scrollY === 0) {
          setIsLaunching(false);
        }
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    setIsLaunching(true);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    
    // Reset status peluncuran setelah durasi animasi agar tombol bisa muncul kembali nanti
    setTimeout(() => {
      setIsLaunching(false);
    }, 1000);
  };

  return (
    <div
      className={cn(
        "fixed bottom-8 right-8 z-[60] transition-all duration-700",
        isLaunching 
          ? "animate-rocket-launch pointer-events-none" 
          : isVisible 
            ? "opacity-100 translate-y-0 scale-100" 
            : "opacity-0 -translate-y-32 scale-75 pointer-events-none"
      )}
    >
      <Button
        onClick={scrollToTop}
        className="flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-full bg-secondary hover:bg-secondary/90 text-primary shadow-2xl border border-primary/20 transition-transform active:scale-90 group relative overflow-hidden"
        aria-label="Scroll to top"
      >
        {isLaunching ? (
          <Rocket className="w-5 h-5 animate-bounce" />
        ) : (
          <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        )}
        <span className="text-[10px] font-bold tracking-widest uppercase">
          {t.common.backToTop}
        </span>
        
        {/* Efek Api Peluncuran */}
        {isLaunching && (
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-10 bg-gradient-to-t from-orange-600 via-yellow-400 to-transparent blur-sm animate-pulse" />
        )}
      </Button>
    </div>
  );
}
