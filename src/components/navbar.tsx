
"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Languages, ChevronDown } from "lucide-react";
import { useLanguage, type Language } from "@/context/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { language, setLanguage, t } = useLanguage();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "/#home" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.news, href: "/news" },
    { name: t.nav.investor, href: "/investor" },
  ];

  const languages: { code: Language; name: string }[] = [
    { code: "EN", name: "English" },
    { code: "ID", name: "Indonesia" },
  ];

  const LanguageSwitcher = ({ className }: { className?: string }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn("gap-2 text-primary hover:text-secondary h-9 px-3 rounded-full border border-primary/10", className)}>
          <Languages className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">{language}</span>
          <ChevronDown className="w-3 h-3 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 rounded-xl">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={cn(
              "cursor-pointer font-medium text-sm",
              language === lang.code ? "text-secondary bg-primary/5" : "text-primary"
            )}
          >
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12",
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-secondary shadow-lg transition-transform group-hover:scale-105 overflow-hidden">
            <Image 
              src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
              alt="Genesis Digital Pearl Logo" 
              width={40} 
              height={40} 
              className="object-cover w-full h-full"
            />
          </div>
          <span className="font-axiforma font-light text-xl tracking-tight text-primary">
            Genesis <span className="text-secondary">Digital Pearl</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-8 mr-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-secondary transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-3 border-l border-primary/10 pl-6">
            <LanguageSwitcher />
            <Button asChild className="bg-black hover:bg-black/90 text-white rounded-full px-8 border border-secondary/20 transition-all">
              <Link href="/shop">
                {t.nav.getStarted}
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center space-x-4 md:hidden">
          <LanguageSwitcher />
          <button
            className="text-primary p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b animate-in slide-in-from-top duration-300 md:hidden p-6 flex flex-col space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium py-2 hover:text-secondary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="w-full bg-black hover:bg-black/90 text-white rounded-full py-6 h-auto text-lg">
            <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>
              {t.nav.getStarted}
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
