"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Languages, ChevronDown, Clock, User, LogIn, LogOut, UserPlus } from "lucide-react";
import { useLanguage, type Language } from "@/context/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LanguageSwitcherProps {
  className?: string;
  language: Language;
  setLanguage: (lang: Language) => void;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
}

const languageLocales: Record<Language, string> = {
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
    { code: "ZH", name: "简体中文" },
    { code: "ES", name: "Español" },
    { code: "FR", name: "Français" },
    { code: "JA", name: "日本語" },
    { code: "DE", name: "Deutsch" },
    { code: "AR", name: "العربية" },
    { code: "RU", name: "Русский" },
    { code: "KO", name: "한국어" },
    { code: "IT", name: "Italiano" },
    { code: "PT", name: "Português" },
    { code: "HI", name: "हिन्दी" },
    { code: "TR", name: "Türkçe" },
    { code: "VI", name: "Tiếng Việt" },
    { code: "TH", name: "ไทย" },
    { code: "NL", name: "Nederlands" },
    { code: "SV", name: "Svenska" },
    { code: "PL", name: "Polski" },
    { code: "MS", name: "Bahasa Melayu" },
    { code: "UK", name: "Українська" },
    { code: "EL", name: "Ελληνικά" },
  ];
  const activeLanguageName = languages.find((lang) => lang.code === language)?.name ?? language;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          aria-label={`Change language, current language ${activeLanguageName}`}
          title={`Change language, current language ${activeLanguageName}`}
          className={cn(
            "group flex items-center gap-2 text-primary hover:bg-primary hover:text-secondary h-10 px-4 rounded-full border border-primary/10 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer select-none shrink-0", 
            className
          )}
        >
          <Languages className="w-4 h-4 text-secondary shrink-0 transition-colors group-hover:text-secondary" />
          <span className="text-xs font-bold uppercase tracking-widest min-w-[1.5rem] text-center transition-colors group-hover:text-secondary">
            {language}
          </span>
          <ChevronDown className="w-3 h-3 opacity-50 transition-transform duration-300 group-data-[state=open]:rotate-180 group-hover:text-secondary" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        sideOffset={8}
        className="w-56 rounded-[1.25rem] p-0 shadow-2xl border-primary/5 bg-white/95 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200 z-[100] overflow-hidden"
      >
        <ScrollArea className="h-[300px] w-full p-2">
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onSelect={() => {
                setLanguage(lang.code);
                if (setIsMobileMenuOpen) setIsMobileMenuOpen(false);
              }}
              className={cn(
                "cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all outline-none",
                language === lang.code 
                  ? "text-secondary bg-primary shadow-inner focus:bg-primary focus:text-secondary hover:bg-primary hover:text-secondary" 
                  : "text-primary hover:text-secondary focus:text-secondary focus:bg-primary/5 hover:bg-primary/5"
              )}
            >
              <div className="flex items-center justify-between w-full">
                {lang.name}
                {language === lang.code && <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />}
              </div>
            </DropdownMenuItem>
          ))}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export function Navbar() {
  const [mounted, setMounted] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState<Date | null>(null);
  const [loggedInUser, setLoggedInUser] = React.useState<string | null>(null);
  const mobileMenuId = React.useId();
  const mobileMenuButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const checkAuth = React.useCallback(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("user_auth");
      const user = localStorage.getItem("username");
      if (auth === "true" && user) {
        setLoggedInUser(user);
      } else {
        setLoggedInUser(null);
      }
    }
  }, []);

  React.useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check initial auth
    checkAuth();
    
    // Listen for storage changes (login/logout in other tabs/pages)
    window.addEventListener("storage", checkAuth);
    
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", checkAuth);
      clearInterval(timer);
    };
  }, [checkAuth]);

  // Re-check auth when path changes (navigation)
  React.useEffect(() => {
    if (mounted) {
      checkAuth();
    }
  }, [pathname, checkAuth, mounted]);

  const navLinks = [
    { name: t.nav.home, href: "/#home" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.services, href: "/services" },
    { name: t.nav.news, href: "/news" },
    { name: t.nav.scanQr, href: "/scan" },
    { name: t.nav.shop, href: "/shop" },
    { name: t.nav.investor, href: "/investor" },
  ];
  const primaryDesktopLinks = navLinks.slice(0, 5);
  const overflowDesktopLinks = navLinks.slice(5);

  const activeLocale = languageLocales[language] || "en-US";

  const formattedTime = currentTime ? currentTime.toLocaleTimeString(activeLocale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }) : '';

  const formattedDate = currentTime ? currentTime.toLocaleDateString(activeLocale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }) : '';

  const handleLogout = () => {
    // Clear simulated auth sessions
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("user_auth");
    localStorage.removeItem("username");
    setLoggedInUser(null);
    setIsMobileMenuOpen(false);
    router.push("/");
  };

  const handleMobileMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") {
      return;
    }

    setIsMobileMenuOpen(false);
    mobileMenuButtonRef.current?.focus();
  };

  // Skip rendering content until mounted to ensure ID stability between server and client
  if (!mounted) {
    return (
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-6 lg:px-4 xl:px-8 py-6 bg-transparent"
        )}
      >
        <div className="max-w-[1750px] mx-auto flex items-center justify-between">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white border border-secondary shadow-sm" />
          <div className="flex gap-4">
            <div className="h-10 w-24 bg-primary/5 rounded-full animate-pulse" />
            <div className="h-10 w-32 bg-primary/10 rounded-full animate-pulse" />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-6 lg:px-4 xl:px-8",
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1750px] mx-auto flex items-center justify-between gap-2 md:gap-6">
        <Link href="/" aria-label="Genesis Digital Pearl home" title="Genesis Digital Pearl home" className="flex items-center group shrink-0">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white flex items-center justify-center border border-secondary shadow-lg transition-transform group-hover:scale-105 overflow-hidden">
            <Image 
              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
              alt="Genesis Digital Pearl Logo" 
              width={44} 
              height={44} 
                priority
              className="object-cover w-full h-full"
            />
          </div>
        </Link>

        {/* Clock Section - full on mobile/tablet, icon-only on lg, time+date on xl+ */}
        <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
          <div className="flex items-center space-x-1.5 md:space-x-2 text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-tight text-primary-foreground bg-primary px-2.5 sm:px-3 xl:px-4 py-1.5 md:py-2 rounded-full border border-secondary/30 shadow-lg overflow-hidden animate-in fade-in zoom-in duration-500">
            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-secondary shrink-0" />
            {/* Mobile & tablet: show date + time; lg: hidden; xl+: show time (date at 2xl) */}
            <div className="flex lg:hidden xl:flex items-center space-x-1.5 md:space-x-2 2xl:space-x-3 whitespace-nowrap">
              <span className="hidden sm:inline lg:hidden 2xl:inline text-primary-foreground/90 font-bold">{formattedDate}</span>
              <span className="hidden sm:inline lg:hidden 2xl:inline text-secondary/40 font-thin">|</span>
              <span className="text-secondary font-mono font-bold text-[10px] sm:text-[11px] md:text-sm 2xl:text-sm tracking-tighter">
                {formattedTime}
              </span>
            </div>
          </div>
          
          {/* Mobile-only switcher next to Clock */}
          <div className="lg:hidden">
            <LanguageSwitcher 
              language={language} 
              setLanguage={setLanguage}
              className="h-8 md:h-9 px-2 md:px-3 text-[10px]"
            />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center text-primary flex-1 justify-end min-w-0">
          <div className="flex items-center space-x-3 xl:space-x-6 2xl:space-x-8 mr-3 xl:mr-6 2xl:mr-8 shrink-0">
            {primaryDesktopLinks.map((link) => {
              const isActive = (link.href === '/#home' && pathname === '/') || pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "text-[11px] xl:text-[14px] 2xl:text-[15px] font-bold hover:text-secondary transition-colors uppercase tracking-widest relative group whitespace-nowrap",
                    isActive ? "text-secondary" : "text-primary"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              );
            })}

            {overflowDesktopLinks.map((link) => {
              const isActive = (link.href === '/#home' && pathname === '/') || pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "hidden xl:inline text-[11px] xl:text-[14px] 2xl:text-[15px] font-bold hover:text-secondary transition-colors uppercase tracking-widest relative group whitespace-nowrap",
                    isActive ? "text-secondary" : "text-primary"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              );
            })}

            {overflowDesktopLinks.length > 0 && (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="xl:hidden h-9 px-3 text-[11px] font-bold uppercase tracking-widest rounded-full border border-primary/10 hover:bg-primary/5"
                  >
                    More
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={10}
                  className="xl:hidden w-52 rounded-[1rem] p-2 shadow-2xl border-primary/5 bg-white/95 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200 z-[100]"
                >
                  {overflowDesktopLinks.map((link) => {
                    const isActive = (link.href === '/#home' && pathname === '/') || pathname === link.href;
                    return (
                      <DropdownMenuItem
                        key={link.name}
                        asChild
                        className={cn(
                          "cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all hover:bg-primary/5 hover:text-secondary focus:bg-primary/5 focus:text-secondary",
                          isActive ? "text-secondary bg-primary/5" : "text-primary"
                        )}
                      >
                        <Link href={link.href} aria-current={isActive ? "page" : undefined}>
                          {link.name}
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <div className="flex items-center space-x-3 xl:space-x-4 border-l border-primary/10 pl-4 xl:pl-10 shrink-0 min-w-fit">
            <LanguageSwitcher 
              language={language} 
              setLanguage={setLanguage} 
            />
            
            {/* INVESTOR Dropdown */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-5 xl:px-10 border border-secondary/20 transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95 h-11 font-bold whitespace-nowrap min-w-fit gap-2 uppercase">
                  {loggedInUser || t.nav.getStarted}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                sideOffset={12}
                className="w-56 rounded-[1.25rem] p-2 shadow-2xl border-primary/5 bg-white/95 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200 z-[100]"
              >
                <DropdownMenuItem asChild className="cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all hover:bg-primary/5 hover:text-secondary focus:bg-primary/5 focus:text-secondary">
                  <Link href="/profile" className="flex items-center gap-3 w-full">
                    <User className="w-4 h-4 text-secondary" />
                    {t.nav.profile}
                  </Link>
                </DropdownMenuItem>
                {!loggedInUser && (
                  <>
                    <DropdownMenuItem asChild className="cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all hover:bg-primary/5 hover:text-secondary focus:bg-primary/5 focus:text-secondary">
                      <Link href="/login" className="flex items-center gap-3 w-full">
                        <LogIn className="w-4 h-4 text-secondary" />
                        {t.nav.login}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all hover:bg-primary/5 hover:text-secondary focus:bg-primary/5 focus:text-secondary">
                      <Link href="/register" className="flex items-center gap-3 w-full">
                        <UserPlus className="w-4 h-4 text-secondary" />
                        {t.nav.register}
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator className="bg-primary/5 my-1" />
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="cursor-pointer font-bold text-xs uppercase tracking-widest rounded-xl p-3 my-1 transition-all text-destructive hover:bg-destructive/5 hover:text-destructive focus:bg-destructive/5 focus:text-destructive outline-none"
                >
                  <div className="flex items-center gap-3 w-full">
                    <LogOut className="w-4 h-4" />
                    {t.nav.logout}
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center lg:hidden shrink-0">
          <button
            ref={mobileMenuButtonRef}
            type="button"
            className="text-primary p-2 transition-transform active:scale-90 hover:text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobileMenuId}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        id={mobileMenuId}
        hidden={!isMobileMenuOpen}
        onKeyDown={handleMobileMenuKeyDown}
        className={cn(
          "absolute top-full left-0 right-0 bg-background border-b duration-300 lg:hidden p-4 flex-col space-y-2 shadow-xl rounded-b-3xl",
          isMobileMenuOpen ? "flex animate-in slide-in-from-top" : "hidden"
        )}
      >
          {navLinks.map((link) => {
            const isActive = (link.href === '/#home' && pathname === '/') || pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-bold py-2 px-4 rounded-xl hover:bg-primary/5 transition-all uppercase tracking-widest",
                  isActive ? "text-secondary bg-primary/5" : "text-primary"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-4 h-auto text-base font-bold shadow-lg mt-2 gap-2 uppercase">
                {loggedInUser || t.nav.getStarted}
                <ChevronDown className="w-4 h-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="center" 
              className="w-[calc(100vw-2rem)] rounded-2xl p-2 shadow-2xl border-primary/5 bg-white mt-2"
            >
              <DropdownMenuItem asChild className="p-4 font-bold text-sm uppercase tracking-widest rounded-xl">
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
                  <User className="w-5 h-5 text-secondary" />
                  {t.nav.profile}
                </Link>
              </DropdownMenuItem>
              {!loggedInUser && (
                <>
                  <DropdownMenuItem asChild className="p-4 font-bold text-sm uppercase tracking-widest rounded-xl">
                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
                      <LogIn className="w-5 h-5 text-secondary" />
                      {t.nav.login}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="p-4 font-bold text-sm uppercase tracking-widest rounded-xl">
                    <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
                      <UserPlus className="w-5 h-5 text-secondary" />
                      {t.nav.register}
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="p-4 font-bold text-sm uppercase tracking-widest rounded-xl text-destructive"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5" />
                  {t.nav.logout}
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
      </div>
    </nav>
  );
}
