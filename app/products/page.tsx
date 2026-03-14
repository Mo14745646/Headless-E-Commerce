"use client";

import { useState } from "react";
import { useGetApiProducts, useGetApiCategories } from "@/api/generated";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize] = useState(9);
  const [categoryId, setCategoryId] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const { data, isLoading } = useGetApiProducts({
    PageIndex: pageIndex,
    PageSize: pageSize,
    CategoryId: categoryId || undefined,
    Search: search,
    Sort: sort,
  });

  const { data: categories = [] } = useGetApiCategories();

  const handleSearch = (val: string) => { setSearch(val); setPageIndex(1); };
  const handleCategoryChange = (val: string) => { setCategoryId(val); setPageIndex(1); };
  const handleSortChange = (val: string) => { setSort(val); setPageIndex(1); };

  const totalPages = data ? Math.ceil((data.count ?? 0) / pageSize) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden bg-[#0a0a0f] pt-20">
        {/* Orbs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-violet-600/15 rounded-full blur-[100px]" />
        <div className="absolute -top-10 right-10 w-80 h-80 bg-indigo-600/15 rounded-full blur-[100px]" />

        <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
          <div className="max-w-2xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-white/60 mb-5 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              Curated for you · {data?.count ?? "…"} Products
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4 leading-none">
              Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400">Collection.</span>
            </h1>
            <p className="text-white/50 text-lg leading-relaxed">
              Discover premium products, handpicked for quality and style.
              Fast delivery, free returns, and world-class support.
            </p>
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 mt-8 flex-wrap">
            <button
              onClick={() => handleCategoryChange("")}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold transition-all",
                !categoryId
                  ? "gradient-brand text-white shadow-md"
                  : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
              )}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id ?? "")}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-all",
                  categoryId === cat.id
                    ? "gradient-brand text-white shadow-md"
                    : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Divider wave */}
        <div className="h-8 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* ── Main Content ── */}
      <div className="container mx-auto px-4 py-10">
        {/* Filters */}
        <ProductFilters
          categories={categories}
          categoryId={categoryId}
          onCategoryChange={handleCategoryChange}
          onSearchChange={handleSearch}
          onSortChange={handleSortChange}
          sort={sort}
          search={search}
          totalCount={data?.count}
        />

        {/* Product Grid */}
        <ProductGrid products={data?.data as any || []} loading={isLoading} />

        {/* Pagination */}
        {data && (data.count ?? 0) > pageSize && (
          <div className="flex justify-center items-center gap-3 mt-14">
            <Button
              variant="outline"
              disabled={pageIndex === 1}
              onClick={() => setPageIndex((prev) => prev - 1)}
              className="rounded-xl gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setPageIndex(page)}
                  className={cn(
                    "w-9 h-9 rounded-xl text-sm font-semibold transition-all",
                    page === pageIndex
                      ? "gradient-brand text-white shadow-md"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  )}
                >
                  {page}
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              disabled={pageIndex >= totalPages}
              onClick={() => setPageIndex((prev) => prev + 1)}
              className="rounded-xl gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
