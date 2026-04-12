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
  ArrowRight,
  Lock,
  LogIn,
  AlertCircle
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";

// Mock data for the dashboard
const mockVerifications = [
  { id: 1, name: "Ahmad Subarjo", email: "ahmad.s@email.com", idNumber: "GDP-10293", date: "2024-02-10", status: "pending" },
  { id: 2, name: "Clara Wijaya", email: "clara.w@luxury.id", idNumber: "GDP-88271", date: "2024-02-11", status: "pending" },
  { id: 3, name: "David Sterling", email: "d.sterling@private.com", idNumber: "GDP-00912", date: "2024-02-12", status: "pending" },
];

const mockInquiries = [
  { id: 1, name: "Budi Hartono", product: "Genesis Core Emerald", date: "2024-02-12", type: "Custom Order" },
  { id: 2, name: "Sarah Jenkins", product: "Heritage Digital Asset", date: "2024-02-11", type: "Certification" },
  { id: 3, name: "Liem Sioe", product: "Loose Pearl Grade A", date: "2024-02-10", type: "Wholesale" },
];

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const adminData = t.admin;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Exact credentials as requested: Admin / Adminauthority
    if (adminUser === "Admin" && adminPass === "Adminauthority") {
      setIsAuthenticated(true);
    } else {
      setError(t.language === 'ID' ? "Kredensial tidak valid. Akses ditolak." : "Invalid credentials. Access denied.");
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <section className="flex-1 pt-40 pb-24 relative overflow-hidden flex items-center justify-center">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-md mx-auto">
              <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                <CardHeader className="space-y-6 pt-12 pb-8 text-center border-b border-primary/5 bg-primary/5">
                  <div className="flex justify-center mb-2">
                    <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center border border-secondary/20 shadow-xl overflow-hidden relative group">
                      <ShieldCheck className="w-10 h-10 text-secondary relative z-10 transition-transform group-hover:scale-110" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-light text-primary uppercase tracking-widest">
                      {adminData.login.title}
                    </CardTitle>
                    <CardDescription className="font-light italic text-secondary font-bold">
                      {adminData.login.subtitle}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="px-10 py-12 space-y-8">
                  <form onSubmit={handleAdminLogin} className="space-y-6">
                    {error && (
                      <Alert variant="destructive" className="rounded-2xl bg-destructive/5 border-destructive/20 text-destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-xs font-bold uppercase tracking-widest">
                          {error}
                        </AlertDescription>
                      </Alert>
                    )}
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                        {adminData.login.userLabel}
                      </Label>
                      <Input 
                        value={adminUser}
                        onChange={(e) => setAdminUser(e.target.value)}
                        placeholder="Authorized User"
                        className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 ml-1">
                        {adminData.login.passLabel}
                      </Label>
                      <Input 
                        type="password"
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        placeholder="••••••••"
                        className="rounded-none border-0 border-b border-primary/10 focus-visible:ring-0 focus-visible:border-secondary transition-colors h-12 px-0 bg-transparent"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-7 h-auto font-bold text-sm uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group">
                      {adminData.login.button}
                      <LogIn className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                  <div className="flex items-center justify-center gap-2 text-[9px] text-primary/30 uppercase tracking-[0.2em] font-bold pt-4">
                    <Lock className="w-3 h-3" />
                    {adminData.login.secureNote}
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

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Header Section */}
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

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: adminData.stats.totalInvestors, value: "1,284", icon: Users, color: "text-blue-600" },
              { label: adminData.stats.pendingVerifications, value: "42", icon: ShieldCheck, color: "text-secondary" },
              { label: adminData.stats.activeInquiries, value: "18", icon: MessageSquare, color: "text-emerald-600" },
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

          {/* Main Content Tabs */}
          <Tabs defaultValue="verifications" className="space-y-8">
            <TabsList className="bg-white/50 backdrop-blur-sm p-1 rounded-full border border-primary/5 inline-flex">
              <TabsTrigger value="verifications" className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-xs uppercase tracking-widest transition-all">
                {adminData.tabs.verifications}
              </TabsTrigger>
              <TabsTrigger value="inquiries" className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-xs uppercase tracking-widest transition-all">
                {adminData.tabs.inquiries}
              </TabsTrigger>
              <TabsTrigger value="inventory" className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-xs uppercase tracking-widest transition-all">
                {adminData.tabs.inventory}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="verifications" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
                <Table>
                  <TableHeader className="bg-primary/5">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.user}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.idNumber}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.idPhoto}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6">{adminData.verificationTable.date}</TableHead>
                      <TableHead className="font-bold text-xs uppercase tracking-widest text-primary p-6 text-right">{adminData.verificationTable.actions}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockVerifications.map((user) => (
                      <TableRow key={user.id} className="hover:bg-primary/5 transition-colors border-b border-primary/5">
                        <TableCell className="p-6">
                          <div className="flex flex-col">
                            <span className="font-bold text-primary">{user.name}</span>
                            <span className="text-xs text-muted-foreground">{user.email}</span>
                          </div>
                        </TableCell>
                        <TableCell className="p-6">
                          <code className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-md font-bold">
                            {user.idNumber}
                          </code>
                        </TableCell>
                        <TableCell className="p-6">
                          <Button variant="ghost" size="sm" className="text-secondary gap-2 hover:bg-secondary/10 hover:text-secondary rounded-full">
                            <Eye className="w-4 h-4" />
                            {t.common.view}
                          </Button>
                        </TableCell>
                        <TableCell className="p-6 text-muted-foreground text-sm italic">{user.date}</TableCell>
                        <TableCell className="p-6 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10 rounded-full">
                              <XCircle className="w-4 h-4" />
                            </Button>
                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full gap-2 px-4 shadow-md shadow-primary/10">
                              <CheckCircle2 className="w-4 h-4 text-secondary" />
                              {t.common.approve}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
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
                    {mockInquiries.map((inquiry) => (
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
