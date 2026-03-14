"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

export function CartSheet() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity } = useCartStore();

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!mounted) return null;

  return (
    <Sheet>
      {/* Using render prop instead of asChild for Base UI */}
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="relative hover:bg-white/10" />}
      >
        <ShoppingBag className="w-5 h-5" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-primary text-[10px] font-bold text-primary-foreground rounded-full border-2 border-background">
            {totalItems}
          </span>
        )}
      </SheetTrigger>
      
      <SheetContent className="flex flex-col w-full sm:max-w-md p-0 bg-background/95 backdrop-blur-xl border-l-border/50">
        <SheetHeader className="p-6 border-b border-border/50">
          <SheetTitle className="text-xl font-black flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Your Cart
            <span className="text-sm font-medium text-muted-foreground ml-2 font-normal">
              ({totalItems} items)
            </span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-6">
              <ShoppingBag className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-bold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-8 max-w-[250px]">
              Looks like you haven't added anything to your cart yet.
            </p>
            <SheetClose
              nativeButton={false}
              render={
                <Link href="/products" className={cn(buttonVariants({ size: "lg" }), "rounded-xl font-bold px-8")} />
              }
            >
              Continue Shopping
            </SheetClose>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-6">
              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4 group">
                    {/* Item Image */}
                    <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-muted border border-border/50 flex-shrink-0">
                      <Image
                        src={item.imageUrl || "/placeholder-product.jpg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div className="flex justify-between items-start gap-2">
                        <Link href={`/products/${item.productId}`} className="font-bold text-sm line-clamp-2 hover:text-primary transition-colors">
                          {item.name}
                        </Link>
                        <span className="font-black text-sm whitespace-nowrap">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-3 bg-muted/50 rounded-lg p-1 border border-border/50">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background disabled:opacity-50 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            disabled={item.quantity >= (item.stockQuantity ?? 0)}
                            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background disabled:opacity-50 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-muted-foreground hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Bottom Summary */}
            <div className="p-6 border-t border-border/50 bg-background/50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground font-medium">Subtotal</span>
                <span className="text-xl font-black">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/checkout"
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl gradient-brand text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                  />
                }
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </SheetClose>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
