import { cn } from "@/lib/utils";

const techStack = [
  {
    category: "Backend",
    color: "from-blue-500 to-blue-700",
    items: [
      { name: ".NET 8", icon: "⚡", desc: "C# Web API" },
      { name: "EF Core", icon: "🗄️", desc: "ORM & Migrations" },
      { name: "SQL Server", icon: "🛢️", desc: "Relational DB" },
      { name: "JWT Auth", icon: "🔐", desc: "Secure tokens" },
    ],
  },
  {
    category: "Frontend",
    color: "from-violet-500 to-violet-700",
    items: [
      { name: "Next.js 15", icon: "▲", desc: "App Router + RSC" },
      { name: "React 19", icon: "⚛️", desc: "UI library" },
      { name: "TypeScript", icon: "🔷", desc: "Type-safe code" },
      { name: "Tailwind v4", icon: "🎨", desc: "Utility CSS" },
    ],
  },
  {
    category: "Architecture",
    color: "from-emerald-500 to-emerald-700",
    items: [
      { name: "Clean Arch", icon: "🏗️", desc: "Layered design" },
      { name: "CQRS", icon: "↔️", desc: "Command & Query" },
      { name: "React Query", icon: "🔄", desc: "Server state" },
      { name: "Zustand", icon: "🐻", desc: "Client state" },
    ],
  },
];

export function TechStackSection() {
  return (
    <section className="py-28 bg-[#0a0a0f] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-white/50 mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Technology Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            Built with modern{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400">
              technologies.
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto leading-relaxed">
            Every layer of the stack carefully chosen for performance,
            scalability, and developer experience.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {techStack.map(({ category, color, items }) => (
            <div
              key={category}
              className="relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 backdrop-blur-sm hover:border-white/15 transition-all duration-300 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={cn(
                    "w-2 h-8 rounded-full bg-gradient-to-b",
                    color
                  )}
                />
                <span className="text-white/50 text-xs font-bold uppercase tracking-widest">
                  {category}
                </span>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {items.map(({ name, icon, desc }) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.08] transition-all duration-200"
                  >
                    <span className="text-xl w-8 text-center flex-shrink-0">
                      {icon}
                    </span>
                    <div>
                      <p className="text-white text-sm font-bold leading-none mb-0.5">
                        {name}
                      </p>
                      <p className="text-white/40 text-xs">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom badge row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-14">
          {[
            "REST API",
            "Server Components",
            "ISR",
            "Optimistic UI",
            "Headless Architecture",
            "Clean Code",
            "SOLID Principles",
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-white/50 border border-white/[0.08] bg-white/[0.03] hover:text-white/70 hover:border-white/15 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
