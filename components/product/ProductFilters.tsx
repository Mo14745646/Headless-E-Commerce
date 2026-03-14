"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategoryDto } from "@/api/generated";
import { Search, SlidersHorizontal } from "lucide-react";

interface ProductFiltersProps {
  categories: CategoryDto[];
  categoryId?: string;
  onCategoryChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: string) => void;
  sort?: string;
  search?: string;
  totalCount?: number;
}

export function ProductFilters({
  categories,
  categoryId,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  sort,
  search,
  totalCount,
}: ProductFiltersProps) {
  return (
    <div className="mb-10">
      <div className="flex flex-col md:flex-row gap-3 items-center bg-card border border-border rounded-2xl p-3 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search products..."
            className="pl-10 rounded-xl border-0 bg-muted/50 focus:bg-background focus:ring-1 focus:ring-primary/30"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-7 bg-border" />

        {/* Filters */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground flex-shrink-0" />

          <Select
            value={categoryId || "all"}
            onValueChange={(val) => onCategoryChange(val === "all" ? "" : (val ?? ""))}
          >
            <SelectTrigger className="w-full md:w-[160px] rounded-xl border-0 bg-muted/50">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id ?? ""}>
                  {category.name ?? "Unnamed"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort || "name"} onValueChange={(val) => onSortChange(val ?? "")}>
            <SelectTrigger className="w-full md:w-[170px] rounded-xl border-0 bg-muted/50">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name A–Z</SelectItem>
              <SelectItem value="priceAsc">Price: Low to High</SelectItem>
              <SelectItem value="priceDesc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        {totalCount !== undefined && (
          <div className="hidden md:block flex-shrink-0 text-sm text-muted-foreground font-medium px-2">
            {totalCount} items
          </div>
        )}
      </div>
    </div>
  );
}
