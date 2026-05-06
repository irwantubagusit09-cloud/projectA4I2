
"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getSimulationCheckoutHref } from "@/lib/simulation/catalog";

export default function ProductCategoryPage() {
  const { category } = useParams();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Find category data based on slug
  const categoryKey = Array.isArray(category) ? category[0] : category;
  const categoryPages = t.shop.categoryPages;
  const categoryData =
    categoryKey && Object.prototype.hasOwnProperty.call(categoryPages, categoryKey)
      ? categoryPages[categoryKey as keyof typeof categoryPages]
      : undefined;

  if (!categoryData) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <section className="pt-40 pb-24 text-center">
          <h1 className="text-2xl font-light uppercase tracking-widest text-primary">Category Not Found</h1>
          <Button asChild variant="ghost" className="mt-8 text-secondary hover:bg-primary hover:text-white rounded-full px-8">
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </section>
        <Footer />
      </main>
    );
  }

  // Placeholder images cycle
  const productImages = [
    PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "digital-pearl")?.imageUrl,
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Top Navigation Row */}
          <div className="max-w-[1400px] mx-auto mb-12 flex justify-between items-center">
            <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-secondary hover:bg-transparent group transition-colors font-light text-xs uppercase tracking-widest gap-2">
              <Link href="/shop">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                {categoryData.backToShop}
              </Link>
            </Button>
          </div>

          {/* Header Section */}
          <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center border-b border-primary/5 pb-12 mb-16 gap-6">
            <h1 className="text-xl md:text-2xl font-headline font-extralight text-primary tracking-[0.2em] uppercase">
              {categoryData.title}
            </h1>
          </div>

          {/* Product Grid */}
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20 max-w-[1400px] mx-auto">
            {categoryData.items.map((item: any, i: number) => {
              const imageSrc = productImages[i % productImages.length];
              return (
                <li key={i} className="list-none flex flex-col group animate-fade-in" style={{ animationDelay: `${(i % 6) * 100}ms` }}>
                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-primary/10 bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(248,245,239,0.9)_100%)] p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] mb-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] md:p-6">
                    {imageSrc && (
                      <Image 
                        src={imageSrc} 
                        alt={item.title} 
                        fill 
                        className="object-contain p-4 transition-transform duration-1000 group-hover:scale-105 md:p-6"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    )}
                  </div>

                  {/* Product Meta */}
                  <div className="text-center flex flex-col items-center">
                    <Link 
                      href={getSimulationCheckoutHref(i)}
                      className="text-[11px] font-bold tracking-[0.25em] text-primary/70 hover:text-secondary transition-all active:scale-95 uppercase mb-2 cursor-pointer border-b border-primary/10 hover:border-secondary/40 pb-1 outline-none no-underline"
                    >
                      {categoryData.quickBuy}
                    </Link>
                    <div className="space-y-1">
                      <h3 className="text-lg font-light text-primary tracking-wide leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-primary/60 font-light tracking-widest uppercase">
                        {item.price}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="py-20" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
