"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle2, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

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
              <h2 className="text-white font-light uppercase tracking-widest text-sm">{t.contact.badge}</h2>
              <h3 className="text-3xl md:text-4xl font-headline font-light text-secondary">{t.contact.title}</h3>
              <p className="text-white text-lg leading-relaxed max-w-lg font-light">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: t.contact.labels.email, content: t.contact.emailContent },
                { title: t.contact.labels.phone, content: t.contact.phoneContent },
                { title: t.contact.labels.visit, content: t.contact.visitContent },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div>
                    <p className="text-secondary text-sm font-light uppercase tracking-tighter">{item.title}</p>
                    <p className="text-white text-lg font-light whitespace-pre-line">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl text-primary max-w-lg mx-auto lg:mx-0 w-full">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center space-y-6 py-12 text-center animate-in zoom-in-95">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-light">{t.contact.form.successTitle}</h4>
                  <p className="text-muted-foreground font-light">{t.contact.form.successDesc}</p>
                </div>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full font-light">
                  {t.contact.form.another}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="name" className="text-xs font-light">{t.contact.form.nameLabel}</Label>
                  <Input 
                    id="name" 
                    placeholder={t.contact.form.namePlaceholder} 
                    required 
                    className="border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl py-5 font-light h-11"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email" className="text-xs font-light">{t.contact.form.emailLabel}</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder={t.contact.form.emailPlaceholder} 
                    required 
                    className="border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl py-5 font-light h-11"
                  />
                </div>
                
                <div className="space-y-1">
                  <Label htmlFor="photo" className="text-xs font-light">{t.contact.form.photoLabel}</Label>
                  <div className="flex flex-col gap-3">
                    <Input 
                      id="photo" 
                      type="file" 
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl py-2 font-light h-11 text-xs cursor-pointer file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-light file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                    />
                    {photo && (
                      <div className="relative w-full aspect-video max-h-40 rounded-xl overflow-hidden border border-primary/10 shadow-sm group">
                        <img src={photo} alt="Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <button 
                          type="button"
                          onClick={() => setPhoto(null)}
                          className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-full hover:bg-black/70 transition-colors shadow-lg"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="message" className="text-xs font-light">{t.contact.form.projectLabel}</Label>
                  <Textarea 
                    id="message" 
                    placeholder={t.contact.form.projectPlaceholder} 
                    required 
                    className="min-h-[100px] border-primary/20 bg-background/50 focus:border-secondary focus:ring-secondary rounded-xl p-3 font-light text-sm"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-5 h-11 text-base group font-light mt-2">
                  {t.contact.form.submit}
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                <p className="text-center text-[10px] text-muted-foreground mt-2 font-light">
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