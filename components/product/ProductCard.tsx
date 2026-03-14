"use client";

import Link from "next/link";
import Image from "next/image";
import { ProductDto } from "@/api/generated";
import { ShoppingCart, Eye, Star, Check } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: ProductDto;
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const inStock = (product.stockQuantity ?? 0) > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (added) return;
    if (!product.id) return;
    addItem({
      productId: product.id,
      name: product.name ?? 'Unknown',
      price: product.price ?? 0,
      imageUrl: product.imageUrl ?? '',
      stockQuantity: product.stockQuantity ?? 0,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="group relative flex flex-col bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Area */}
      <div className="block relative aspect-[4/5] overflow-hidden bg-muted">
        <Link href={`/products/${product.id}`} className="absolute inset-0 z-0">
          <Image
            src={
              product.imageUrl ||
              "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800"
            }
            alt={product.name ?? 'Product'}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {/* Gradient overlay on hover */}
        <div
          className={`absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Overlay actions */}
        <div
          className={`absolute bottom-4 left-0 right-0 px-4 flex gap-2 justify-center z-10 transition-all duration-300 ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            href={`/products/${product.id}`}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            <Eye className="w-4 h-4" />
            View
          </Link>
          <button
            disabled={!inStock}
            onClick={handleAddToCart}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
              added
                ? "bg-emerald-500 text-white"
                : "gradient-brand text-white hover:opacity-90"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add
              </>
            )}
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none z-10">
          {!inStock && (
            <span className="px-2.5 py-1 rounded-full bg-black/80 text-white text-[10px] font-bold uppercase tracking-widest">
              Sold Out
            </span>
          )}
          {(product.stockQuantity ?? 0) > 0 && (product.stockQuantity ?? 0) <= 5 && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest">
              Low Stock
            </span>
          )}
        </div>

        {/* Category pill */}
        <div className="absolute top-3 right-3 pointer-events-none z-10">
          <span className="px-2.5 py-1 rounded-full glass text-xs font-semibold backdrop-blur-sm bg-white/80 dark:bg-black/50">
            {product.categoryName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(24)</span>
        </div>

        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-base leading-snug truncate hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div>
            <span className="text-xl font-black tracking-tight">
              ${(product.price ?? 0).toFixed(2)}
            </span>
          </div>
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              inStock
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                : "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400"
            }`}
          >
            {inStock ? `${product.stockQuantity} left` : "Out of Stock"}
          </span>
        </div>
      </div>
    </div>
  );
}
