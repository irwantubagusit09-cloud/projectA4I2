
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  ShieldCheck, 
  MessageSquare, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Search,
  Eye,
  EyeOff,
  ArrowRight,
  Clock,
  FileImage
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function AdminDashboard() {
  const { t } = useLanguage();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<number, boolean>>({});
  
  // Real Account States
  const [verifications, setVerifications] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState([
    { id: 1, name: "Budi Hartono", product: "Genesis Core Emerald", date: "2024-02-12", type: "Custom Order" },
    { id: 2, name: "Sarah Jenkins", product: "Heritage Digital Asset", date: "2024-02-11", type: "Certification" },
  ]);

  useEffect(() => {
    setMounted(true);
    const auth = localStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
      loadAccounts();
    } else {
      router.push("/login");
    }
  }, [router]);

  const loadAccounts = () => {
    const accounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
    setVerifications([...accounts].reverse());
  };

  const handleApprove = (id: number) => {
    const allAccounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
    const updatedAccounts = allAccounts.map((acc: any) => 
      acc.id === id ? { ...acc, status: "approved" } : acc
    );
    localStorage.setItem("gdp_accounts", JSON.stringify(updatedAccounts));
    window.dispatchEvent(new Event("storage")); 
    loadAccounts();
  };

  const handleReject = (id: number) => {
    const allAccounts = JSON.parse(localStorage.getItem("gdp_accounts") || "[]");
    const updatedAccounts = allAccounts.filter((acc: any) => acc.id !== id);
    localStorage.setItem("gdp_accounts", JSON.stringify(updatedAccounts));
    window.dispatchEvent(new Event("storage"));
    loadAccounts();
  };

  const togglePasswordVisibility = (id: number) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  if (!mounted || !isAuthenticated) return null;

  const adminData = t.admin;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-12 space-y-6 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>{adminData.badge}</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-wider">
                  {adminData.title}
                </h1>
                <p className="text-lg text-muted-foreground font-light italic max-w-2xl">
                  {adminData.description}
                </p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search assets or users..." 
                  className="pl-10 rounded-full border-primary/10 focus-visible:ring-secondary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: adminData.stats.totalInvestors, value: verifications.length.toString(), icon: Users, color: "text-blue-600" },
              { label: adminData.stats.pendingVerifications, value: verifications.filter(v => v.status === 'pending').length.toString(), icon: ShieldCheck, color: "text-secondary" },
              { label: adminData.stats.activeInquiries, value: inquiries.length.toString(), icon: MessageSquare, color: "text-emerald-600" },
              { label: adminData.stats.revenueVolume, value: "$4.2M", icon: TrendingUp, color: "text-primary" },
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden group hover:-translate-y-1 transition-all">
                <CardContent className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <Badge variant="outline" className="bg-primary/5 text-[10px] font-bold uppercase tracking-widest border-none">
                      Live
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-light text-primary tracking-tight mt-1">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="verifications" className="space-y-8">
            <TabsList className="bg-white/50 backdrop-blur-sm p-1 rounded-full border border-primary/5 inline-flex">
              <TabsTrigger value="verifications" className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-xs uppercase tracking-widest transition-all">
                {adminData.tabs.verifications}
              </TabsTrigger>
              <TabsTrigger value="inquiries" className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-xs uppercase tracking-widest transition-all">
                {adminData.tabs.inquiries}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="verifications" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
                <Table>
                  <TableHeader className="bg-primary/5">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.user}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.tlpNumber}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.idPhoto}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.date}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.password}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6 text-center">{t.common.status}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6 text-right">{adminData.verificationTable.actions}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {verifications.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="p-20 text-center text-muted-foreground font-light italic">
                          {adminData.empty}
                        </TableCell>
                      </TableRow>
                    ) : (
                      verifications.map((user) => (
                        <TableRow key={user.id} className="hover:bg-primary/5 transition-colors border-b border-primary/5">
                          <TableCell className="p-6">
                            <div className="flex flex-col">
                              <span className="font-bold text-primary">{user.name}</span>
                              <span className="text-xs text-muted-foreground">@{user.username} · {user.email}</span>
                            </div>
                          </TableCell>
                          <TableCell className="p-6">
                            <code className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-md font-bold">
                              {user.phone}
                            </code>
                          </TableCell>
                          <TableCell className="p-6">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-xl bg-primary/5 text-secondary hover:bg-secondary hover:text-white">
                                  <FileImage className="w-5 h-5" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl p-0 bg-transparent border-none overflow-hidden shadow-none">
                                <DialogHeader className="sr-only">
                                  <DialogTitle>ID Document Preview</DialogTitle>
                                </DialogHeader>
                                <div className="relative aspect-video w-full bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                  {user.idPhoto ? (
                                    <Image src={user.idPhoto} alt="ID Document" fill className="object-contain" />
                                  ) : (
                                    <div className="flex items-center justify-center h-full text-muted-foreground italic">No document attached</div>
                                  )}
                                </div>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                          <TableCell className="p-6 text-muted-foreground text-sm italic">{user.date}</TableCell>
                          <TableCell className="p-6">
                            <div className="flex items-center gap-2">
                              <code className="text-xs bg-muted px-2 py-1 rounded">
                                {visiblePasswords[user.id] ? user.password : "••••••••"}
                              </code>
                              <button 
                                className="h-8 w-8 hover:bg-primary/5 text-muted-foreground hover:text-secondary flex items-center justify-center rounded-full transition-colors"
                                onClick={() => togglePasswordVisibility(user.id)}
                              >
                                {visiblePasswords[user.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </TableCell>
                          <TableCell className="p-6 text-center">
                            <Badge 
                              variant={user.status === 'approved' ? 'default' : 'outline'} 
                              className={cn(
                                "text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full",
                                user.status === 'approved' 
                                  ? "bg-emerald-500 hover:bg-emerald-600 text-white border-none" 
                                  : "text-amber-600 border-amber-200 bg-amber-50 animate-pulse"
                              )}
                            >
                              {user.status === 'approved' ? (
                                <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {t.profile.statusActive}</span>
                              ) : (
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {t.profile.statusPending}</span>
                              )}
                            </Badge>
                          </TableCell>
                          <TableCell className="p-6 text-right">
                            <div className="flex justify-end gap-2">
                              {user.status === 'pending' ? (
                                <>
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    onClick={() => handleReject(user.id)}
                                    className="text-destructive hover:bg-destructive/10 rounded-full"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    onClick={() => handleApprove(user.id)}
                                    className="bg-primary hover:bg-primary/90 text-white rounded-full gap-2 px-4 shadow-md shadow-primary/10"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                                    {t.common.approve}
                                  </Button>
                                </>
                              ) : (
                                <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 px-4 py-2 bg-emerald-50 rounded-full">
                                  <CheckCircle2 className="w-3 h-3" /> COMPLETED
                                </span>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="inquiries" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
                <Table>
                  <TableHeader className="bg-primary/5">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.inquiryTable.sender}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.inquiryTable.subject}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.inquiryTable.date}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6 text-right">{t.common.status}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inquiries.map((inquiry) => (
                      <TableRow key={inquiry.id} className="hover:bg-primary/5 transition-colors border-b border-primary/5">
                        <TableCell className="p-6 font-bold text-primary">{inquiry.name}</TableCell>
                        <TableCell className="p-6">
                          <div className="flex flex-col">
                            <span className="font-medium">{inquiry.product}</span>
                            <span className="text-[10px] text-secondary font-bold uppercase tracking-widest">{inquiry.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="p-6 text-muted-foreground text-sm italic">{inquiry.date}</TableCell>
                        <TableCell className="p-6 text-right">
                          <Button variant="outline" size="sm" className="rounded-full border-primary/10 text-primary gap-2 hover:bg-primary hover:text-white group">
                            Respond <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  );
}
