
"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-background py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-8 md:space-y-0">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-secondary shadow overflow-hidden">
              <Image 
                src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                alt="Genesis Digital Pearl Logo" 
                width={32} 
                height={32} 
                className="object-cover w-full h-full"
              />
            </div>
            <span className="font-axiforma font-light text-lg tracking-tight text-primary">
              Genesis <span className="text-secondary">Digital Pearl</span>
            </span>
          </Link>

          <div className="flex space-x-8">
            <Link href="#home" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.footer.links.home}</Link>
            <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.footer.links.about}</Link>
            <Link href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.footer.links.contact}</Link>
            <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.footer.links.privacy}</Link>
          </div>

          <div className="flex space-x-4">
            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
              <Link key={i} href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center border-t border-border pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Genesis Digital Pearl. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
