"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRight,
  ShoppingBag,
  Zap,
  ShieldCheck,
  Globe,
  Star,
  TrendingUp,
  Package,
  Github,
  Code2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TechStackSection } from "@/components/home/TechStackSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Optimized with Next.js Server Components and React Query for near-instant transitions.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    desc: "JWT authentication with .NET 8 Identity ensuring your data stays safe and protected.",
    gradient: "from-green-400 to-emerald-600",
  },
  {
    icon: Globe,
    title: "Headless Agility",
    desc: "Fully decoupled architecture for ultimate scaling and deployment flexibility.",
    gradient: "from-violet-500 to-indigo-600",
  },
];

const stats = [
  { label: "Products Available", value: "12+", icon: Package },
  { label: "API Endpoints", value: "20+", icon: TrendingUp },
  { label: "TypeScript coverage", value: "100%", icon: Star },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Portfolio Project · .NET 8 + Next.js 15
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            <span className="block text-white">MODERN</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400">
              COMMERCE.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-xl mx-auto mb-10 font-light leading-relaxed">
            Premium headless e-commerce built with Clean Architecture, JWT Auth,
            and a world-class developer experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full px-8 py-6 text-base font-semibold group bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/25 border-transparent"
              )}
            >
              <ShoppingBag className="mr-2 w-5 h-5" />
              Browse Collection
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/admin"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full px-8 py-6 text-base font-semibold border-white/15 text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              Admin Dashboard
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="w-5 h-5 text-violet-400 mb-1" />
                <span className="text-3xl font-black text-white">{value}</span>
                <span className="text-sm text-white/40">{label}</span>
              </div>
            ))}
          </div>

          {/* GitHub / Source code links */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-white/50 hover:text-white/80 hover:border-white/20 hover:bg-white/10 transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              View Source Code
            </a>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-white/50">
              <Code2 className="w-3.5 h-3.5" />
              Full-Stack Portfolio Project
            </span>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
          <span className="text-white text-xs tracking-widest uppercase">
            Scroll
          </span>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <TechStackSection />

      {/* ── Features ── */}
      <section className="py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Why LUXE
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Built for the modern web.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc, gradient }) => (
              <div
                key={title}
                className="group relative p-8 rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 rounded-full blur-2xl transition-opacity`}
                />
                <div
                  className={`w-12 h-12 mb-6 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products (Real API Data) ── */}
      <FeaturedProducts />

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
            Ready to explore?
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-md mx-auto">
            Browse the product catalog or jump directly into the admin dashboard
            to see the full platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full px-8 py-6 bg-white text-violet-700 hover:bg-white/90 font-semibold border-transparent"
              )}
            >
              <ShoppingBag className="mr-2 w-5 h-5" /> Shop Now
            </Link>
            <Link
              href="/admin"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full px-8 py-6 border-white/30 text-white hover:bg-white/10 font-semibold"
              )}
            >
              Admin Panel
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
