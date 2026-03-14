"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShoppingCart, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type OrderStatus = "all" | "pending" | "shipped" | "completed" | "cancelled";

const mockOrders = [
  { id: "#ORD-001", customer: "Ahmed Al-Rashid", email: "ahmed@email.com", product: "High-End Laptop", date: "Mar 13, 2026", amount: "$1,200.00", status: "completed" },
  { id: "#ORD-002", customer: "Sarah Mitchell", email: "sarah@email.com", product: "Wireless Headphones", date: "Mar 12, 2026", amount: "$250.00", status: "shipped" },
  { id: "#ORD-003", customer: "Omar Abdullah", email: "omar@email.com", product: "Classic Sneakers", date: "Mar 12, 2026", amount: "$85.00", status: "pending" },
  { id: "#ORD-004", customer: "Lena Fischer", email: "lena@email.com", product: "High-End Laptop", date: "Mar 11, 2026", amount: "$1,200.00", status: "completed" },
  { id: "#ORD-005", customer: "Carlos Rivera", email: "carlos@email.com", product: "Wireless Headphones", date: "Mar 11, 2026", amount: "$250.00", status: "shipped" },
  { id: "#ORD-006", customer: "Yuki Tanaka", email: "yuki@email.com", product: "Classic Sneakers", date: "Mar 10, 2026", amount: "$85.00", status: "cancelled" },
  { id: "#ORD-007", customer: "Priya Sharma", email: "priya@email.com", product: "High-End Laptop", date: "Mar 10, 2026", amount: "$1,200.00", status: "pending" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  completed: { label: "Completed", className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400" },
  shipped: { label: "Shipped", className: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400" },
  pending: { label: "Pending", className: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400" },
  cancelled: { label: "Cancelled", className: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400" },
};

const tabs: { label: string; value: OrderStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Shipped", value: "shipped" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function AdminOrdersPage() {
  const [activeTab, setActiveTab] = useState<OrderStatus>("all");
  const [search, setSearch] = useState("");

  const filtered = mockOrders.filter((o) => {
    const matchesTab = activeTab === "all" || o.status === activeTab;
    const matchesSearch =
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight">Orders</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage and track all customer orders. {mockOrders.length} orders total.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === tab.value
                ? "gradient-brand text-white shadow-md"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.value ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
              {tab.value === "all" ? mockOrders.length : mockOrders.filter((o) => o.status === tab.value).length}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <Card className="border-border">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by customer or order ID…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-muted-foreground">
              <ShoppingCart className="w-10 h-10 opacity-30" />
              <p className="text-sm">No orders found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {["Order ID", "Customer", "Product", "Date", "Amount", "Status"].map((h) => (
                      <th key={h} className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((order) => {
                    const cfg = statusConfig[order.status];
                    return (
                      <tr key={order.id} className="hover:bg-muted/40 transition-colors">
                        <td className="px-6 py-4 font-mono font-bold text-xs">{order.id}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold">{order.customer}</p>
                            <p className="text-xs text-muted-foreground">{order.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{order.product}</td>
                        <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">{order.date}</td>
                        <td className="px-6 py-4 font-bold">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.className}`}>
                            {cfg.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
