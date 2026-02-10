
"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Languages, ChevronDown, Clock } from "lucide-react";
import { useLanguage, type Language } from "@/context/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LanguageSwitcherProps {
  className?: string;
  language: Language;
  setLanguage: (lang: Language) => void;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
}

const LanguageSwitcher = ({ 
  className, 
  language, 
  setLanguage, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen 
}: LanguageSwitcherProps) => {
  const languages: { code: Language; name: string }[] = [
    { code: "EN", name: "English" },
    { code: "ID", name: "Indonesia" },
  ];

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className={cn(
            "group flex items-center gap-2 text-primary hover:text-secondary h-10 px-4 rounded-full border border-primary/10 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer select-none hover:bg-white hover:border-secondary/30", 
            className
          )}
        >
          <Languages className="w-4 h-4 text-secondary shrink-0 transition-colors group-hover:text-secondary" />
          <span className="text-xs font-bold uppercase tracking-widest min-w-[1.5rem] text-center transition-colors group-hover:text-secondary">
            {language}
          </span>
          <ChevronDown className="w-3 h-3 opacity-50 transition-transform duration-300 group-data-[state=open]:rotate-180 group-hover:text-secondary group-hover:opacity-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        sideOffset={8}
        className="w-48 rounded-[1.25rem] p-2 shadow-2xl border-primary/5 bg-white/95 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200 z-[100]"
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onSelect={() => {
              setLanguage(lang.code);
              if (setIsMobileMenuOpen) setIsMobileMenuOpen(false);
            }}
            className={cn(
              "cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all outline-none focus:bg-primary/5",
              language === lang.code 
                ? "text-secondary bg-primary shadow-inner" 
                : "text-primary hover:bg-primary/5"
            )}
          >
            <div className="flex items-center justify-between w-full">
              {lang.name}
              {language === lang.code && <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState<Date | null>(null);
  const { language, setLanguage, t } = useLanguage();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Time update effect
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "/#home" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.news, href: "/news" },
    { name: t.nav.investor, href: "/investor" },
  ];

  const formattedTime = currentTime ? currentTime.toLocaleTimeString(language === 'ID' ? 'id-ID' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }) : '';

  const formattedDate = currentTime ? currentTime.toLocaleDateString(language === 'ID' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }) : '';

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-12",
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 md:gap-4">
        <Link href="/" className="flex items-center group shrink-0">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white flex items-center justify-center border border-secondary shadow-lg transition-transform group-hover:scale-105 overflow-hidden">
            <Image 
              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
              alt="Genesis Digital Pearl Logo" 
              width={44} 
              height={44} 
              className="object-cover w-full h-full"
            />
          </div>
        </Link>

        {/* Professional & Responsive Time/Date Display */}
        <div className="flex items-center space-x-2 md:space-x-3 text-[9px] md:text-[10px] font-bold uppercase tracking-tight md:tracking-[0.2em] text-primary-foreground bg-primary px-3 md:px-4 py-1.5 rounded-full border border-secondary/30 shadow-lg overflow-hidden animate-in fade-in zoom-in duration-500">
          <Clock className="w-3 h-3 text-secondary shrink-0" />
          <div className="flex items-center space-x-1.5 md:space-x-2 whitespace-nowrap">
            <span className="text-primary-foreground/90">{formattedDate}</span>
            <span className="text-secondary/50">|</span>
            <span className="text-secondary font-mono font-bold tracking-normal">{formattedTime}</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6 text-primary">
          <div className="flex items-center space-x-8 mr-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold hover:text-secondary transition-colors uppercase tracking-widest relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-3 border-l border-primary/10 pl-6">
            <LanguageSwitcher 
              language={language} 
              setLanguage={setLanguage} 
            />
            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 border border-secondary/20 transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95 h-10">
              <Link href="/shop">
                {t.nav.getStarted}
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="flex items-center space-x-2 lg:hidden">
          <div className="hidden sm:block">
            <LanguageSwitcher 
              language={language} 
              setLanguage={setLanguage} 
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          </div>
          <button
            className="text-primary p-2 transition-transform active:scale-90 hover:text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b animate-in slide-in-from-top duration-300 lg:hidden p-6 flex flex-col space-y-4 shadow-xl rounded-b-3xl">
          <div className="sm:hidden pb-2 border-b">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 px-4">Select Language</p>
            <div className="flex gap-2 px-4">
              <LanguageSwitcher 
                language={language} 
                setLanguage={setLanguage} 
                setIsMobileMenuOpen={setIsMobileMenuOpen}
                className="w-full justify-between"
              />
            </div>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold py-3 px-4 rounded-2xl hover:bg-primary/5 hover:text-secondary transition-all text-primary uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-6 h-auto text-lg font-bold shadow-lg">
            <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>
              {t.nav.getStarted}
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
