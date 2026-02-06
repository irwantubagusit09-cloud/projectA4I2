"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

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
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-secondary font-bold uppercase tracking-widest text-sm">{t.contact.badge}</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold">{t.contact.title}</h3>
              <p className="text-primary-foreground/70 text-lg leading-relaxed max-w-lg">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Mail, title: t.contact.labels.email, content: "concierge@genesispearl.com" },
                { icon: Phone, title: t.contact.labels.phone, content: "+1 (888) PEARL-DIGITAL" },
                { icon: MapPin, title: t.contact.labels.visit, content: "Emerald Heights, Suite 1200, Singapore" },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <item.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-secondary text-sm font-bold uppercase tracking-tighter">{item.title}</p>
                    <p className="text-white text-lg">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-primary">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center space-y-6 py-12 text-center animate-in zoom-in-95">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold">{t.contact.form.successTitle}</h4>
                  <p className="text-muted-foreground">{t.contact.form.successDesc}</p>
                </div>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full">
                  {t.contact.form.another}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-bold">{t.contact.form.nameLabel}</Label>
                  <Input 
                    id="name" 
                    placeholder={t.contact.form.namePlaceholder} 
                    required 
                    className="border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl py-6"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-bold">{t.contact.form.emailLabel}</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder={t.contact.form.emailPlaceholder} 
                    required 
                    className="border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl py-6"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-bold">{t.contact.form.projectLabel}</Label>
                  <Textarea 
                    id="message" 
                    placeholder={t.contact.form.projectPlaceholder} 
                    required 
                    className="min-h-[150px] border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl p-4"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 h-auto text-lg group">
                  {t.contact.form.submit}
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  {t.contact.form.terms}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}