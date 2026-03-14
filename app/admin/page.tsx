"use client";

import {
  TrendingUp,
  ShoppingBag,
  Package,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const kpis = [
  {
    title: "Total Revenue",
    value: "$12,430",
    change: "+18.2%",
    up: true,
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-500/10",
  },
  {
    title: "Total Orders",
    value: "127",
    change: "+8.1%",
    up: true,
    icon: ShoppingBag,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    title: "Products",
    value: "3",
    change: "Launch Ready",
    up: true,
    icon: Package,
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    title: "Customers",
    value: "48",
    change: "-2.1%",
    up: false,
    icon: Users,
    color: "text-rose-600",
    bg: "bg-rose-50 dark:bg-rose-500/10",
  },
];

const revenueData = [
  { day: "Mon", revenue: 1200 },
  { day: "Tue", revenue: 1900 },
  { day: "Wed", revenue: 1500 },
  { day: "Thu", revenue: 2800 },
  { day: "Fri", revenue: 2200 },
  { day: "Sat", revenue: 3100 },
  { day: "Sun", revenue: 2600 },
];

const recentOrders = [
  { id: "#ORD-001", customer: "Ahmed Al-Rashid", product: "High-End Laptop", amount: "$1,200", status: "completed" },
  { id: "#ORD-002", customer: "Sarah Mitchell", product: "Wireless Headphones", amount: "$250", status: "shipped" },
  { id: "#ORD-003", customer: "Omar Abdullah", product: "Classic Sneakers", amount: "$85", status: "pending" },
  { id: "#ORD-004", customer: "Lena Fischer", product: "High-End Laptop", amount: "$1,200", status: "completed" },
  { id: "#ORD-005", customer: "Carlos Rivera", product: "Wireless Headphones", amount: "$250", status: "shipped" },
];

const statusColors: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  shipped: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
};

const topProducts = [
  { name: "High-End Laptop", sales: 42, revenue: "$50,400" },
  { name: "Wireless Headphones", sales: 58, revenue: "$14,500" },
  { name: "Classic Sneakers", sales: 27, revenue: "$2,295" },
];

export default function AdminDashboardPage() {
  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Welcome back, Admin. Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card border border-border rounded-lg px-3 py-2">
          <Clock className="w-4 h-4" />
          <span>Last updated: just now</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="border-border hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">{kpi.title}</p>
                    <p className="text-3xl font-black mt-1 tracking-tight">{kpi.value}</p>
                  </div>
                  <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${kpi.color}`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1.5">
                  {kpi.up ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-rose-500" />
                  )}
                  <span className={`text-sm font-semibold ${kpi.up ? "text-emerald-600" : "text-rose-500"}`}>
                    {kpi.change}
                  </span>
                  <span className="text-xs text-muted-foreground">vs last week</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue Chart + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="xl:col-span-2 border-border">
          <CardHeader>
            <CardTitle className="font-bold">Revenue Overview</CardTitle>
            <CardDescription>Weekly revenue performance</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.22 265)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.55 0.22 265)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 265)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(value) => [`$${value}`, "Revenue"]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid oklch(0.91 0.01 265)",
                    fontSize: "13px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="oklch(0.55 0.22 265)"
                  strokeWidth={2.5}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-bold">Top Products</CardTitle>
            <CardDescription>By total sales volume</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {topProducts.map((p, i) => (
              <div key={p.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <span className="font-medium truncate">{p.name}</span>
                  </div>
                  <span className="text-muted-foreground text-xs">{p.sales} sold</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full gradient-brand"
                    style={{ width: `${(p.sales / 70) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">{p.revenue}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-bold">Recent Orders</CardTitle>
            <CardDescription>Latest 5 transactions</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Product</th>
                  <th className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider">Amount</th>
                  <th className="text-left px-6 py-3 text-muted-foreground font-semibold text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-xs">{order.id}</td>
                    <td className="px-6 py-4 font-medium">{order.customer}</td>
                    <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">{order.product}</td>
                    <td className="px-6 py-4 font-bold">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
