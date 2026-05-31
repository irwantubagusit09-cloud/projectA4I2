
"use client";

import { useState, useEffect, useId, useRef, useMemo, Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Gem, Search, MapPin, ChevronDown, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getSimulationCheckoutHref } from "@/lib/simulation/catalog";
import { TRACKING_DATA } from "@/lib/tracking-data";
import { cn } from "@/lib/utils";

function ShopContent() {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [displayItems, setDisplayItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const storeLocatorTitleId = useId();
  const shopAllTriggerRef = useRef<HTMLButtonElement | null>(null);
  const featuredPearls = [TRACKING_DATA.GDP001, TRACKING_DATA.GDP002, TRACKING_DATA.GDP003];

  const searchUi = t.shop.searchUi;

  const toNumericPrice = (value: string) => {
    const parsed = Number(value.replace(/[^\d.]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const hasActiveFilters = searchQuery.trim().length > 0 || sortBy !== "featured" || selectedCategory !== "all";

  const categoryOptions = useMemo(() => {
    const entries = new Map<string, string>();

    displayItems.forEach((item) => {
      const raw = String(item.category ?? "").trim();
      if (!raw) {
        return;
      }

      const value = raw.toLowerCase().replace(/\s+/g, "-");
      if (!entries.has(value)) {
        entries.set(value, raw);
      }
    });

    return Array.from(entries.entries()).map(([value, label]) => ({ value, label }));
  }, [displayItems]);

  useEffect(() => {
    setMounted(true);
    // Load products from Admin Inventory
    const adminProducts = JSON.parse(localStorage.getItem("gdp_shop_products") || "[]");
    
    // Combine Admin products with translated defaults
    const defaultItems = t.shop.items.map((item, i) => ({
      id: `default-${i}`,
      name: item.name,
      price: item.price,
      description: item.desc,
      imageUrl: featuredPearls[i]?.details?.image || PlaceHolderImages[i % PlaceHolderImages.length].imageUrl,
      category: "Default"
    }));

    if (adminProducts.length > 0) {
      setDisplayItems([...adminProducts, ...defaultItems]);
    } else {
      setDisplayItems(defaultItems);
    }
  }, [t.shop.items]);

  useEffect(() => {
    const nextQuery = searchParams.get("q") ?? "";
    const nextSort = searchParams.get("sort") ?? "featured";
    const nextCategory = searchParams.get("cat") ?? "all";
    setSearchQuery(nextQuery);
    setSortBy(nextSort);
    setSelectedCategory(nextCategory);
  }, [searchParams]);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextParams = new URLSearchParams(searchParams.toString());
      const normalizedQuery = searchQuery.trim();

      if (normalizedQuery) {
        nextParams.set("q", normalizedQuery);
      } else {
        nextParams.delete("q");
      }

      if (sortBy !== "featured") {
        nextParams.set("sort", sortBy);
      } else {
        nextParams.delete("sort");
      }

      if (selectedCategory !== "all") {
        nextParams.set("cat", selectedCategory);
      } else {
        nextParams.delete("cat");
      }

      const current = searchParams.toString();
      const next = nextParams.toString();

      if (current !== next) {
        router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
    };
  }, [mounted, pathname, router, searchParams, searchQuery, sortBy, selectedCategory]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    let nextItems = [...displayItems];

    if (normalizedQuery) {
      nextItems = nextItems.filter((item) => {
        const haystack = [item.id, item.name, item.description, item.category]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    if (selectedCategory !== "all") {
      nextItems = nextItems.filter((item) => {
        const categoryValue = String(item.category ?? "").trim().toLowerCase().replace(/\s+/g, "-");
        return categoryValue === selectedCategory;
      });
    }

    if (sortBy === "name_asc") {
      nextItems.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    } else if (sortBy === "price_asc") {
      nextItems.sort((a, b) => toNumericPrice(String(a.price)) - toNumericPrice(String(b.price)));
    } else if (sortBy === "price_desc") {
      nextItems.sort((a, b) => toNumericPrice(String(b.price)) - toNumericPrice(String(a.price)));
    }

    return nextItems;
  }, [displayItems, searchQuery, sortBy, selectedCategory]);

  if (!mounted) return null;

  const clearFilters = () => {
    setSearchQuery("");
    setSortBy("featured");
    setSelectedCategory("all");
  };

  const handleShopAllKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      shopAllTriggerRef.current?.click();
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="flex justify-center animate-fade-in">
              <div className="w-48 h-48 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-2xl overflow-hidden transition-transform hover:scale-105 relative">
                <Image src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" alt="Logo" fill className="object-cover" priority sizes="192px" />
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.shop.badge}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight uppercase tracking-wider">{t.shop.title}</h1>
            <p className="text-xl text-foreground font-light leading-relaxed max-w-2xl mx-auto italic">{t.shop.description}</p>
          </div>

          <div className="mt-10 rounded-3xl border border-primary/10 bg-white/80 p-4 backdrop-blur-sm md:p-6">
            <div className="grid gap-4 md:grid-cols-[1fr_220px_220px_auto] md:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={searchUi.searchPlaceholder}
                  aria-label={searchUi.searchPlaceholder}
                  className="h-12 rounded-2xl border-primary/10 pl-10"
                />
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-12 rounded-2xl border-primary/10" aria-label={searchUi.sortLabel}>
                  <SelectValue placeholder={searchUi.sortLabel} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">{searchUi.sortFeatured}</SelectItem>
                  <SelectItem value="name_asc">{searchUi.sortNameAsc}</SelectItem>
                  <SelectItem value="price_asc">{searchUi.sortPriceAsc}</SelectItem>
                  <SelectItem value="price_desc">{searchUi.sortPriceDesc}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="h-12 rounded-2xl border-primary/10" aria-label={searchUi.categoryLabel}>
                  <SelectValue placeholder={searchUi.categoryLabel} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{searchUi.allCategories}</SelectItem>
                  {categoryOptions.map((categoryOption) => (
                    <SelectItem key={categoryOption.value} value={categoryOption.value}>
                      {categoryOption.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                type="button"
                variant="outline"
                className="h-12 rounded-2xl border-primary/10"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
              >
                {searchUi.clearFilters}
              </Button>
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {filteredItems.length} {searchUi.resultsCount}
            </p>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={searchUi.categoryLabel}>
              <Button
                type="button"
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                className={cn(
                  "rounded-full border-primary/20 px-4 text-[10px] font-bold uppercase tracking-[0.15em]",
                  selectedCategory === "all" ? "bg-primary text-white hover:bg-primary/90" : "hover:bg-primary/5"
                )}
                onClick={() => setSelectedCategory("all")}
              >
                {searchUi.allCategories}
              </Button>

              {categoryOptions.map((categoryOption) => {
                const isActive = selectedCategory === categoryOption.value;
                return (
                  <Button
                    key={categoryOption.value}
                    type="button"
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "rounded-full border-primary/20 px-4 text-[10px] font-bold uppercase tracking-[0.15em]",
                      isActive ? "bg-primary text-white hover:bg-primary/90" : "hover:bg-primary/5"
                    )}
                    onClick={() => setSelectedCategory(categoryOption.value)}
                  >
                    {categoryOption.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Category Tabs Section */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24 mt-20 mb-4 animate-fade-in [animation-delay:400ms]">
            <button 
              type="button"
              onClick={() => setSelectedCategory("new-arrivals")}
              className={cn(
                "text-sm md:text-base font-light tracking-[0.15em] transition-colors uppercase outline-none",
                selectedCategory === "new-arrivals" 
                  ? "text-secondary font-medium border-b-2 border-secondary pb-1" 
                  : "text-primary/80 hover:text-secondary"
              )}
            >
              {t.shop.categories.newArrivals}
            </button>
            
            {/* SHOP ALL Dropdown - Opens on Hover */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  ref={shopAllTriggerRef}
                  type="button"
                  className={cn(
                    "text-sm md:text-base font-light tracking-[0.15em] transition-colors uppercase outline-none cursor-pointer",
                    selectedCategory === "all" 
                      ? "text-secondary font-medium border-b-2 border-secondary pb-1" 
                      : "text-primary/80 hover:text-secondary border-b border-secondary/30 pb-1"
                  )}
                  onKeyDown={handleShopAllKeyDown}
                >
                  {t.shop.categories.shopAll}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="center" 
                sideOffset={10}
                className="bg-white/95 backdrop-blur-md border-primary/5 rounded-[1.25rem] p-2 min-w-[220px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] animate-in fade-in zoom-in-95 duration-300"
                onCloseAutoFocus={(event) => {
                  event.preventDefault();
                  requestAnimationFrame(() => {
                    shopAllTriggerRef.current?.focus();
                  });
                }}
                onEscapeKeyDown={() => {
                  requestAnimationFrame(() => {
                    shopAllTriggerRef.current?.focus();
                  });
                }}
              >
                {t.shop.categories.shopAllItems.map((item, idx) => {
                  const slug = item.toLowerCase().replace(/ /g, '-');
                  return (
                    <DropdownMenuItem 
                      key={idx} 
                      asChild
                      className="text-[10px] font-bold tracking-[0.2em] uppercase py-1.5 px-4 hover:bg-primary/5 cursor-pointer rounded-lg transition-all focus:bg-primary/5 focus:text-secondary"
                    >
                      <button type="button" onClick={() => setSelectedCategory(slug)} className="w-full text-left">
                        {item}
                      </button>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            <button 
              type="button"
              onClick={() => setSelectedCategory("custom-orders")}
              className={cn(
                "text-sm md:text-base font-light tracking-[0.15em] transition-colors uppercase outline-none",
                selectedCategory === "custom-orders" 
                  ? "text-secondary font-medium border-b-2 border-secondary pb-1" 
                  : "text-primary/80 hover:text-secondary"
              )}
            >
              {t.shop.categories.collections}
            </button>

            <button 
              type="button"
              onClick={() => setSelectedCategory("best-seller")}
              className={cn(
                "text-sm md:text-base font-light tracking-[0.15em] transition-colors uppercase outline-none",
                selectedCategory === "best-seller" 
                  ? "text-secondary font-medium border-b-2 border-secondary pb-1" 
                  : "text-primary/80 hover:text-secondary"
              )}
            >
              {t.shop.categories.bestSeller}
            </button>
          </div>

          {/* Large Square Grid - Displaying top 4 items with edge-to-edge compact layout */}
          {filteredItems.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-primary/10 bg-white/80 p-10 text-center text-muted-foreground">
              {searchUi.noResults}
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-2 mt-12 max-w-[2200px] mx-auto md:grid-cols-2 lg:grid-cols-4">
            {filteredItems.slice(0, 12).map((product: any, i: number) => {
              return (
                <li key={i} className="list-none flex flex-col space-y-4 group animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-primary/10 bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(248,245,239,0.9)_100%)] p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] md:p-6">
                    <Image 
                      src={product.imageUrl} 
                      alt={product.name} 
                      fill 
                      className="object-contain p-4 transition-transform [transition-duration:2500ms] ease-out group-hover:scale-105 md:p-6" 
                      priority={i < 4}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700 pointer-events-none" />
                    
                    {/* Hover Quick Buy Overlay */}
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <Button asChild className="bg-white/95 backdrop-blur-md text-primary hover:bg-secondary hover:text-white rounded-full px-8 py-6 shadow-2xl font-bold uppercase tracking-widest text-[10px]">
                        <a href="mailto:partnership@gdppearl.com?subject=Contact%20Concierge%20-%20Inquiry%20Asset%20GDP">Contact Concierge</a>
                      </Button>
                    </div>
                  </div>

                  {/* Centered Minimalist Text below image */}
                  <div className="text-center px-4 space-y-1 pb-6">
                    <p className="text-[10px] md:text-[11px] font-bold text-primary uppercase tracking-[0.15em] leading-relaxed">
                      {product.name}
                    </p>
                    <p className="text-[9px] md:text-[10px] font-medium text-secondary/80 uppercase tracking-[0.2em]">
                      {product.price}
                    </p>
                  </div>
                </li>
              );
            })}
            </ul>
          )}

          {/* GALLERY GDP 88 Featured Section - Larger Frame */}
          <section className="mt-48 bg-[#F9F7F2] overflow-hidden -mx-6 md:-mx-12 lg:-mx-24">
            <div className="max-w-[1900px] mx-auto grid md:grid-cols-2 items-center">
              {/* Left: Collection Image with larger square frame */}
              <div className="p-8 md:p-16 lg:p-24 flex items-center justify-center bg-[#F9F7F2]">
                <div className="relative aspect-square w-full max-w-[850px] overflow-hidden shadow-2xl bg-white p-10 border border-primary/5">
                  <Image 
                    src={PlaceHolderImages.find(img => img.id === "collection-ophidia")?.imageUrl || ""} 
                    alt="Gallery GDP 88"
                    fill
                    className="object-contain transition-transform [transition-duration:2000ms] hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
              {/* Right: Elegant Typography */}
              <div className="p-12 md:p-20 lg:p-32 space-y-10 flex flex-col justify-center items-center text-center bg-[#F9F7F2]">
                <div className="space-y-6">
                  <p className="text-[11px] font-bold tracking-[0.4em] text-primary/40 uppercase">
                    {t.shop.collectionSection.label}
                  </p>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-primary tracking-wide leading-tight italic">
                    {t.shop.collectionSection.title}
                  </h2>
                </div>
                <p className="text-primary/70 text-sm md:text-base leading-relaxed font-light max-w-xl text-center">
                  {t.shop.collectionSection.description}
                </p>
                <div className="pt-6">
                  <Button variant="outline" className="rounded-none border-primary/20 px-12 py-8 h-auto text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-700 bg-transparent">
                    {t.shop.collectionSection.button}
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* CERTIFICATE OF AUTHENTICITY Featured Section - Larger Frame */}
          <section className="bg-[#F9F7F2] overflow-hidden -mx-6 md:-mx-12 lg:-mx-24 border-t border-primary/5">
            <div className="max-w-[1900px] mx-auto grid md:grid-cols-2 items-center">
              {/* Left: Elegant Typography */}
              <div className="p-12 md:p-20 lg:p-32 space-y-10 flex flex-col justify-center items-center text-center bg-[#F9F7F2] md:order-1">
                <div className="space-y-6">
                  <p className="text-[11px] font-bold tracking-[0.4em] text-primary/40 uppercase">
                    {t.shop.papillionSection.label}
                  </p>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-primary tracking-wide leading-tight italic">
                    {t.shop.papillionSection.title}
                  </h2>
                </div>
                <p className="text-primary/70 text-sm md:text-base leading-relaxed font-light max-w-xl text-center">
                  {t.shop.papillionSection.description}
                </p>
                <div className="pt-6">
                  <Button variant="outline" className="rounded-none border-primary/20 px-12 py-8 h-auto text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-700 bg-transparent">
                    {t.shop.papillionSection.button}
                  </Button>
                </div>
              </div>
              {/* Right: Collection Image with larger square frame */}
              <div className="p-8 md:p-16 lg:p-24 flex items-center justify-center bg-[#F9F7F2] md:order-2">
                <div className="relative aspect-square w-full max-w-[850px] overflow-hidden shadow-2xl bg-white p-10 border border-primary/5">
                  <Image 
                    src={PlaceHolderImages.find(img => img.id === "collection-papillion")?.imageUrl || ""} 
                    alt="Certificate of Authenticity"
                    fill
                    className="object-contain transition-transform [transition-duration:2000ms] hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* STORE LOCATOR SECTION */}
          <section className="mt-48 max-w-[1400px] mx-auto animate-fade-in">
            <div className="space-y-12">
              <h2 id={storeLocatorTitleId} className="text-3xl font-light italic font-headline text-primary mb-10">
                {t.shop.storeLocator.title}
              </h2>

              {/* Filter Bar */}
              <form className="flex flex-wrap items-center gap-4 bg-white/50 p-6 rounded-2xl border border-primary/5 backdrop-blur-sm" aria-labelledby={storeLocatorTitleId}>
                <div className="flex-1 min-w-[200px]">
                  <Select>
                    <SelectTrigger className="rounded-none border-primary/20 h-12 bg-white" aria-label={t.shop.storeLocator.countryPlaceholder}>
                      <SelectValue placeholder={t.shop.storeLocator.countryPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {t.shop.storeLocator.countries.map((c: any) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Select>
                    <SelectTrigger className="rounded-none border-primary/20 h-12 bg-white" aria-label={t.shop.storeLocator.regionPlaceholder}>
                      <SelectValue placeholder={t.shop.storeLocator.regionPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {t.shop.storeLocator.regions.map((r: any) => (
                        <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-40 min-w-[120px]">
                  <Input 
                    placeholder={t.shop.storeLocator.zipPlaceholder} 
                    aria-label={t.shop.storeLocator.zipPlaceholder}
                    className="rounded-none border-primary/20 h-12 bg-white"
                  />
                </div>
                <Button type="submit" className="rounded-none bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white px-10 h-12 font-bold tracking-widest transition-all">
                  {t.shop.storeLocator.search}
                </Button>
                <div className="w-px h-12 bg-primary/10 hidden md:block mx-2" />
                <Button type="button" variant="ghost" className="rounded-none border border-primary/20 text-primary hover:bg-primary/5 h-12 gap-3 px-6 font-bold tracking-widest">
                  <Navigation className="w-4 h-4" />
                  {t.shop.storeLocator.currentLocation}
                </Button>
              </form>

              {/* Stores Grid */}
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {t.shop.storeLocator.stores.map((store: any, idx: number) => (
                  <li key={idx} className="list-none">
                    <Card className="rounded-none border-none shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] bg-white group hover:shadow-xl transition-all duration-500">
                      <CardContent className="p-10 space-y-6">
                        <h3 className="text-xl font-headline font-light tracking-widest text-primary uppercase">
                          {store.name}
                        </h3>
                        <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
                          <p className="text-sm">
                            {store.address}
                          </p>
                          <p className="text-sm font-medium text-primary">
                            {t.shop.storeLocator.tel} : {store.phone}
                          </p>
                        </div>
                        <div className="pt-4">
                          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60 border-b border-primary/20 pb-1">
                            {t.shop.storeLocator.directions}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Concierge Inquiry Info (Simplified) */}
          <div className="mt-48 max-w-5xl mx-auto">
            <Card className="border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] bg-white rounded-[4rem] overflow-hidden">
              <div className="p-16 bg-primary text-white flex flex-col items-center text-center space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-4">
                  <Gem className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-light text-secondary uppercase tracking-widest">{t.shop.inquiry.title}</h2>
                <p className="text-white/80 text-xl font-light italic max-w-2xl">{t.shop.inquiry.subtitle}</p>
                <div className="pt-8">
                  <p className="text-sm font-bold uppercase tracking-widest text-secondary">{t.shop.inquiry.conciergeLabel}</p>
                  <p className="text-white/40 text-xs tracking-wide">{t.shop.inquiry.conciergeSub}</p>
                </div>
                <Button asChild variant="outline" className="rounded-full border-white/20 text-white hover:bg-white hover:text-primary px-12 py-8 h-auto font-light text-lg uppercase tracking-widest transition-all">
                  <a href="mailto:partnership@gdppearl.com?subject=Contact%20Concierge%20-%20Inquiry%20Asset%20GDP">Contact Concierge</a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
