'use client';

import { useGetApiProductsId } from '@/api/generated';
import { useParams } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw, Star, Heart, Minus, Plus, Check } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const productId = Array.isArray(id) ? id[0] : id;
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: product, isLoading, error } = useGetApiProductsId(productId as string, {
    query: {
      enabled: !!productId,
    }
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 min-h-[80vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Skeleton className="aspect-square w-full rounded-[2rem] bg-card" />
          <div className="space-y-8 py-8">
            <Skeleton className="h-6 w-32 bg-card rounded-full" />
            <Skeleton className="h-14 w-3/4 bg-card rounded-xl" />
            <Skeleton className="h-8 w-1/4 bg-card rounded-xl" />
            <Skeleton className="h-32 w-full bg-card rounded-xl" />
            <Skeleton className="h-14 w-full bg-card rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-black mb-4 tracking-tight">Product not found.</h2>
        <p className="text-muted-foreground mb-8">The item you are looking for does not exist or has been removed.</p>
        <Link
          href="/products"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold bg-foreground text-background hover:opacity-90 transition-opacity"
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  const inStock = (product.stockQuantity ?? 0) > 0;
  const maxQty = Math.min(product.stockQuantity ?? 0, 10);

  const handleAddToCart = () => {
    if (added) return;
    useCartStore.getState().addItem({
      productId: product.id!,
      name: product.name ?? 'Unknown',
      price: product.price ?? 0,
      imageUrl: product.imageUrl ?? '',
      stockQuantity: product.stockQuantity ?? 0,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Link 
          href="/products" 
          className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground mb-10 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* ── Left: Image Gallery (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden bg-card border border-border group w-full">
              <Image
                src={product.imageUrl || 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=1200'}
                alt={product.name ?? 'Product'}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem]" />
            </div>

            {/* Thumbnail grid */}
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 md:gap-4 mt-2">
                <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-primary cursor-pointer">
                  <Image src={product.imageUrl || ''} alt="Main" fill className="object-cover" />
                </div>
                {product.images?.map((img, idx) => (
                  <div key={img.id ?? idx} className="relative aspect-square rounded-2xl overflow-hidden border border-border hover:border-primary/50 cursor-pointer transition-colors opacity-70 hover:opacity-100">
                    <Image src={img.url ?? ''} alt="Thumbnail" fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Product Info (5 cols) ── */}
          <div className="lg:col-span-5 flex flex-col top-24 sticky">
            <div className="mb-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
                  {product.categoryName || 'General'}
                </span>
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${
                  inStock 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}>
                  {inStock ? 'In Stock' : 'Sold Out'}
                </span>
                <span className="text-xs font-mono text-muted-foreground ml-auto">SKU: {product.sku}</span>
              </div>

              {/* Title & Rating */}
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4 leading-[1.1]">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">(24 Reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-black">${(product.price ?? 0).toFixed(2)}</span>
                <span className="text-lg text-muted-foreground line-through decoration-muted-foreground/50">
                   ${((product.price ?? 0) * 1.25).toFixed(2)}
                </span>
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  20% OFF
                </span>
              </div>

              {/* Description */}
              <div className="prose prose-sm prose-invert text-muted-foreground leading-relaxed mb-8">
                <p>{product.description}</p>
                <ul className="mt-4 space-y-2">
                  <li>Premium build quality</li>
                  <li>Includes manufacturer warranty</li>
                  <li>Eligible for fast delivery</li>
                </ul>
              </div>
            </div>

            {/* Quantity Selector */}
            {inStock && (
              <div className="mb-6">
                <label className="text-sm font-bold text-foreground mb-3 block">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="w-11 h-11 flex items-center justify-center hover:bg-muted disabled:opacity-40 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                      disabled={quantity >= maxQty}
                      className="w-11 h-11 flex items-center justify-center hover:bg-muted disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.stockQuantity} available
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-4 mb-10">
              {inStock && (
                <div className="flex items-center gap-2 mb-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-sm font-medium text-muted-foreground">
                     Only {product.stockQuantity ?? 0} items left in stock — order soon.
                   </span>
                </div>
              )}
              
              <div className="flex gap-3">
                <button
                  disabled={!inStock}
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-3 h-14 rounded-2xl font-bold text-lg text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl ${
                    added
                      ? "bg-emerald-500 shadow-emerald-500/20 scale-[0.98]"
                      : "gradient-brand hover:opacity-90 shadow-primary/20"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      {inStock ? `Add ${quantity > 1 ? `(${quantity})` : ""} to Cart` : 'Out of Stock'}
                    </>
                  )}
                </button>
                <button className="flex items-center justify-center w-14 h-14 rounded-2xl border-2 border-border text-muted-foreground hover:text-rose-500 hover:border-rose-500/50 hover:bg-rose-500/10 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border mt-auto">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-sm font-bold">Free Shipping</h4>
                <p className="text-xs text-muted-foreground leading-normal">On all orders over $150.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-sm font-bold">Secure Checkout</h4>
                <p className="text-xs text-muted-foreground leading-normal">256-bit SSL encrypted.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border">
                  <RefreshCw className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-sm font-bold">Easy Returns</h4>
                <p className="text-xs text-muted-foreground leading-normal">30-day return policy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
