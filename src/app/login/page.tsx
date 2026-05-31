
"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, LogIn, ShieldCheck, AlertCircle, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

function LoginContent() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const loginTitleId = "login-title";
  const userOrEmailFieldId = "login-user-or-email";
  const passwordFieldId = "login-password";
  const [mounted, setMounted] = useState(false);
  const [userOrEmail, setUserOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const userOrEmailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMounted(true);
    if (searchParams.get("registered") === "true") {
      setSuccess(t.login.registeredSuccess);
    }
  }, [searchParams, t.login.registeredSuccess]);

  if (!mounted) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const form = e.currentTarget as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // 1. Cek Akses Admin Utama (Kredensial Statis)
    if (userOrEmail === "Admin" && password === "Adminauthority") {
      localStorage.setItem("admin_auth", "true");
      localStorage.setItem("user_auth", "true");
      localStorage.setItem("username", "Admin");
      window.dispatchEvent(new Event("storage"));
      router.push("/admin");
      return;
    }

    // 2. Cek Akses Pengguna yang Terdaftar di localStorage
    const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
    const user = accounts.find((acc: any) => 
      (acc.username === userOrEmail || acc.email === userOrEmail) && acc.password === password
    );

    if (user) {
      // Pengguna bisa login meskipun status pending (untuk melihat status di profil)
      localStorage.setItem("user_auth", "true");
      localStorage.setItem("username", user.username);
      window.dispatchEvent(new Event("storage"));
      router.push("/profile");
    } else {
      setError(t.login.invalid);
      userOrEmailInputRef.current?.focus();
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8">
      <Button asChild variant="ghost" className="gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
        <Link href="/">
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
              <h1 id={loginTitleId} className="text-2xl font-light text-primary uppercase tracking-widest">
                {t.login.title}
              </h1>
            </CardTitle>
            <CardDescription className="font-light italic">
              {t.login.description}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-10 pb-12 space-y-6">
          <form aria-labelledby={loginTitleId} onSubmit={handleLogin} className="space-y-6">
            {error && (
              <Alert variant="destructive" className="rounded-2xl bg-destructive/5 border-destructive/20 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs font-bold uppercase tracking-widest">
                  {error}
                </AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert className="rounded-2xl bg-emerald-500/5 border-emerald-500/20 text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription className="text-xs font-bold uppercase tracking-widest">
                  {success}
                </AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor={userOrEmailFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                {t.login.emailLabel}
              </Label>
              <Input 
                id={userOrEmailFieldId}
                ref={userOrEmailInputRef}
                value={userOrEmail}
                onChange={(e) => setUserOrEmail(e.target.value)}
                placeholder={t.login.emailPlaceholder} 
                className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={passwordFieldId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                {t.login.passwordLabel}
              </Label>
              <div className="relative group">
                <Input 
                  id={passwordFieldId}
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.login.passwordPlaceholder} 
                  className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 pl-0 pr-10 bg-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-primary/30 hover:text-secondary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-[10px] font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors">
                {t.login.forgotPassword}
              </button>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-7 h-auto font-bold text-sm uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group">
              {t.login.signIn}
              <LogIn className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="pt-8 border-t border-primary/5 text-center space-y-4">
            <p className="text-xs text-muted-foreground font-light">
              {t.login.noAccount}{" "}
              <Link href="/register" className="text-secondary font-bold hover:underline underline-offset-4">
                {t.login.requestAccess}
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
  );
}

import { SOFT_LAUNCH_MODE } from "@/config/soft-launch";
import { PrivateBetaAccess } from "@/components/private-beta-access";

export default function LoginPage() {
  if (SOFT_LAUNCH_MODE) {
    return <PrivateBetaAccess moduleName="Login Access" />;
  }
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <section className="flex-1 pt-40 pb-24 relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <Suspense fallback={<div>Loading...</div>}>
            <LoginContent />
          </Suspense>
        </div>
      </section>
      <Footer />
    </main>
  );
}
