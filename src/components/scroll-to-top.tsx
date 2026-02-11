"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={cn(
        "fixed bottom-8 right-8 z-[60] transition-all duration-300",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}
    >
      <Button
        onClick={scrollToTop}
        className="flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-full bg-secondary hover:bg-secondary/90 text-primary shadow-2xl border border-primary/20 transition-transform active:scale-90 group"
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        <span className="text-[10px] font-bold tracking-widest uppercase">
          {t.common.backToTop}
        </span>
      </Button>
    </div>
  );
}
