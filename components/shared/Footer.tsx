import Link from "next/link";
import { ShoppingBag, Github, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold tracking-tight">LUXE</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A production-grade headless e-commerce platform built with .NET 8
              and Next.js 15. Showcasing Clean Architecture, JWT Auth, and
              modern web patterns.
            </p>

            {/* Portfolio / Source badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors border border-border"
              >
                <Github className="w-3.5 h-3.5" />
                Source Code
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary/5 text-primary border border-primary/10">
                Portfolio Project 2026
              </span>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Shop</h4>
            <ul className="space-y-2.5">
              {["Products", "Categories", "New Arrivals", "Sale"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/products"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Tech Stack</h4>
            <ul className="space-y-2.5">
              {[
                ".NET 8 Web API",
                "Next.js 15 App Router",
                "SQL Server + EF Core",
                "JWT Authentication",
                "Tailwind CSS v4",
                "React Query + Zustand",
              ].map((tech) => (
                <li
                  key={tech}
                  className="text-sm text-muted-foreground leading-none"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} LUXE Commerce. Built with passion
            &amp; precision.
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by{" "}
            <span className="text-primary font-medium">.NET 8</span> +{" "}
            <span className="text-primary font-medium">Next.js 15</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
