"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{ width: size, height: size }}
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TiktokIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{ width: size, height: size }}
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
  </svg>
);

export function Footer() {
  const { t } = useLanguage();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const socialLinks = [
    { label: "X", icon: XIcon, href: "#", hoverColor: "hover:bg-black hover:text-white" },
    { label: "TikTok", icon: TiktokIcon, href: "#", hoverColor: "hover:bg-black hover:text-white" },
    { label: "Instagram", icon: Instagram, href: "#", hoverColor: "hover:bg-[#E4405F] hover:text-white" },
    { label: "Facebook", icon: Facebook, href: "#", hoverColor: "hover:bg-[#1877F2] hover:text-white" },
  ];

  return (
    <footer className="bg-background py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-8 md:space-y-0">
          <Link href="/" aria-label="Genesis Digital Pearl home" title="Genesis Digital Pearl home" className="flex items-center group">
            <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center border border-secondary shadow overflow-hidden">
              <Image 
                src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                alt="Genesis Digital Pearl Logo" 
                width={36} 
                height={36} 
                className="object-cover w-full h-full"
              />
            </div>
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <Link href="/#home" className="text-sm font-light uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.footer.links.home}</Link>
            <Link href="/about" className="text-sm font-light uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.footer.links.about}</Link>
            <Link href="/investor/roadmap" className="text-sm font-light uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.footer.links.contact}</Link>
            <Link href="/direksi" className="text-sm font-light uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.footer.links.directors}</Link>
          </nav>

          <div className="flex space-x-4">
            {socialLinks.map((social, i) => (
              social.href === "#" ? (
                <span
                  key={i}
                  aria-label={`${social.label} coming soon`}
                  title={`${social.label} coming soon`}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground opacity-60"
                >
                  <social.icon size={18} />
                </span>
              ) : (
                <Link 
                  key={i} 
                  href={social.href} 
                  aria-label={social.label}
                  title={social.label}
                  className={cn(
                    "w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground transition-all",
                    social.hoverColor
                  )}
                >
                  <social.icon size={18} />
                </Link>
              )
            ))}
          </div>
        </div>

        <div className="text-center border-t border-border pt-8">
          <p className="text-sm text-muted-foreground font-light">
            © {currentYear || "..."} Genesis Digital Pearl. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
