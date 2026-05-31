
"use client";

import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, UserPlus, ShieldCheck, Eye, EyeOff, AlertCircle, FileImage } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { SOFT_LAUNCH_MODE } from "@/config/soft-launch";
import { PrivateBetaAccess } from "@/components/private-beta-access";

export default function RegisterPage() {
  if (SOFT_LAUNCH_MODE) {
    return <PrivateBetaAccess moduleName="Registration" />;
  }
  const { t } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  const registerTitleId = "register-title";
  const usernameFieldId = "register-username";
  const fullNameFieldId = "register-full-name";
  const emailFieldId = "register-email";
  const phoneFieldId = "register-phone";
  const passwordFieldId = "register-password";
  const confirmPasswordFieldId = "register-confirm-password";
  const referralCodeFieldId = "register-referral-code";
  const [mounted, setMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form States
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [idPhoto, setIdPhoto] = useState<string | null>(null);
  const [error, setError] = useState("");
  const usernameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const passwordInputRef = useRef<HTMLInputElement | null>(null);
  const confirmPasswordInputRef = useRef<HTMLInputElement | null>(null);
  const idPhotoTriggerRef = useRef<HTMLLabelElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError(t.register.fileSizeError);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError(t.register.passwordMismatch);
      confirmPasswordInputRef.current?.focus();
      return;
    }

    if (password.length < 8) {
      setError(t.register.passwordTooShort);
      passwordInputRef.current?.focus();
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError(t.register.passwordHint);
      passwordInputRef.current?.focus();
      return;
    }

    if (!idPhoto) {
      setError(t.register.idPhotoMissing);
      idPhotoTriggerRef.current?.focus();
      return;
    }
    
    const existingAccounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
    const duplicateAccount = existingAccounts.find((acc: any) => acc.username === username || acc.email === email);
    
    if (duplicateAccount) {
      setError(t.register.duplicateAccount);
      if (duplicateAccount.username === username) {
        usernameInputRef.current?.focus();
      } else {
        emailInputRef.current?.focus();
      }
      return;
    }

    const newAccount = {
      id: Date.now(),
      username,
      name: fullName,
      email,
      phone,
      password,
      idPhoto,
      referralCode,
      status: "pending",
      level: "SILVER",
      balance: 0,
      assets: [],
      totalInvestment: 0,
      swapHistory: [],
      date: new Date().toISOString().split('T')[0]
    };

    localStorage.setItem("gdp_accounts", JSON.stringify([...existingAccounts, newAccount]));
    
    toast({
      title: t.register.successTitle,
      description: t.register.successDesc,
      className: "bg-white border-secondary text-primary rounded-2xl shadow-2xl",
    });

    setTimeout(() => {
      router.push("/login?registered=true");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <section className="flex-1 pt-40 pb-24 relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-md mx-auto space-y-8">
            <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/login">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.common.back}
              </Link>
            </Button>

            <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
              <CardHeader className="space-y-6 pt-12 pb-8 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center border border-secondary/20 shadow-xl overflow-hidden relative">
                    <Image 
                      src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                      alt="Logo" 
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-2xl font-light text-primary uppercase tracking-widest">
                    <h1 id={registerTitleId} className="text-2xl font-light text-primary uppercase tracking-widest">
                      {t.register.title}
                    </h1>
                  </CardTitle>
                  <CardDescription className="font-light italic">
                    {t.register.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="px-10 pb-12 space-y-6">
                <form aria-labelledby={registerTitleId} onSubmit={handleRegister} className="space-y-6">
                  {error && (
                    <Alert variant="destructive" className="rounded-2xl bg-destructive/5 border-destructive/20 text-destructive animate-in fade-in zoom-in-95">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-[10px] font-bold uppercase tracking-wider leading-relaxed">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor={usernameFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.usernameLabel}
                    </Label>
                    <Input 
                      id={usernameFieldId}
                      ref={usernameInputRef}
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={t.register.usernamePlaceholder} 
                      className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={fullNameFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.nameLabel}
                    </Label>
                    <Input 
                      id={fullNameFieldId}
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.register.namePlaceholder} 
                      className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={emailFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.emailLabel}
                    </Label>
                    <Input 
                      id={emailFieldId}
                      ref={emailInputRef}
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.register.emailPlaceholder} 
                      className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={phoneFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.tlpLabel}
                    </Label>
                    <Input 
                      id={phoneFieldId}
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.register.tlpPlaceholder} 
                      className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="id-photo-upload" className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.idPhotoLabel}
                    </Label>
                    <div className="relative">
                      <Input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                        id="id-photo-upload"
                      />
                      <label 
                        ref={idPhotoTriggerRef}
                        htmlFor="id-photo-upload"
                        tabIndex={0}
                        className="flex items-center justify-between gap-4 w-full h-12 border-b border-primary/10 cursor-pointer hover:border-secondary transition-colors text-xs text-muted-foreground italic"
                      >
                        <span className="truncate">{idPhoto ? t.register.photoSelected : t.register.clickToUpload}</span>
                        <FileImage className={cn("w-5 h-5", idPhoto ? "text-emerald-500" : "text-primary/30")} />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={passwordFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.passwordLabel}
                    </Label>
                    <div className="relative group">
                      <Input 
                        id={passwordFieldId}
                        ref={passwordInputRef}
                        type={showPassword ? "text" : "password"} 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={t.register.passwordPlaceholder} 
                        className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 pl-0 pr-10 bg-transparent"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-primary/30 hover:text-secondary transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[9px] text-muted-foreground font-light leading-tight ml-1 mt-1">
                      {t.register.passwordHint}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={confirmPasswordFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.confirmPasswordLabel}
                    </Label>
                    <div className="relative group">
                      <Input 
                        id={confirmPasswordFieldId}
                        ref={confirmPasswordInputRef}
                        type={showConfirmPassword ? "text" : "password"} 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t.register.confirmPasswordPlaceholder} 
                        className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 pl-0 pr-10 bg-transparent"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label={showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"}
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-primary/30 hover:text-secondary transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={referralCodeFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                      {t.register.referralLabel}
                    </Label>
                    <Input 
                      id={referralCodeFieldId}
                      type="text" 
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      placeholder={t.register.referralPlaceholder} 
                      className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                    />
                  </div>
                  
                  <div className="pt-2">
                    <p className="text-[10px] text-muted-foreground font-light text-center leading-relaxed">
                      {t.register.terms}
                    </p>
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-7 h-auto font-bold text-sm uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group">
                    {t.register.signUp}
                    <UserPlus className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>

                <div className="pt-8 border-t border-primary/5 text-center space-y-4">
                  <p className="text-xs text-muted-foreground font-light">
                    {t.register.hasAccount}{" "}
                    <Link href="/login" className="text-secondary font-bold hover:underline underline-offset-4">
                      {t.register.signIn}
                    </Link>
                  </p>
                  <div className="flex items-center justify-center gap-2 text-[10px] text-primary/30 uppercase tracking-[0.2em] font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    {t.login.securePortal}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
