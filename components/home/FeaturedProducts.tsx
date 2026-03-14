"use client";

import { useGetApiProducts } from "@/api/generated";
import { ProductCard } from "@/components/product/ProductCard";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

function ProductSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[4/5] bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-muted rounded w-1/3" />
        <div className="h-5 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-2/3" />
        <div className="flex justify-between mt-3">
          <div className="h-7 bg-muted rounded w-1/4" />
          <div className="h-6 bg-muted rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedProducts() {
  const { data, isLoading } = useGetApiProducts({ PageIndex: 1, PageSize: 3 });

  const products = data?.data?.slice(0, 3) ?? [];

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Live from the API
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
              Featured{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-indigo-500">
                Products.
              </span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md leading-relaxed">
              Real data fetched from our .NET 8 REST API in real-time — no mock
              data.
            </p>
          </div>
          <Link
            href="/products"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-xl gap-2 group shrink-0"
            )}
          >
            View All Products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))
            : products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </div>
    </section>
  );
}
