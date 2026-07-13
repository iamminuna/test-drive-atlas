import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Plane, MessageSquare, Bot, Wallet, FileText,
  Luggage, Settings, LifeBuoy, Bell, Search, Compass, MapPinned,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { ReactNode } from "react";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; danger?: boolean };
const nav: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/trips", label: "Trips", icon: Plane },
  { to: "/chat", label: "AI Chat", icon: MessageSquare },
  { to: "/agents", label: "Agents", icon: Bot },
  { to: "/itinerary", label: "Itinerary", icon: MapPinned },
  { to: "/budget", label: "Budget", icon: Wallet },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/packing", label: "Packing List", icon: Luggage },
  { to: "/planner", label: "Trip Planner", icon: Compass },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/emergency", label: "Emergency", icon: LifeBuoy, danger: true },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 glass border-b">
        <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand shadow-glow">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-xl leading-none">AtlasAI</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Chief of Staff</div>
            </div>
          </Link>
          <div className="ml-6 hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Ask agents · search trips, cities, bookings…" className="h-10 rounded-full bg-secondary/50 pl-10" />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative grid h-10 w-10 place-items-center rounded-full bg-secondary/60 hover:bg-secondary transition">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <div className="hidden items-center gap-3 sm:flex">
              <div className="text-right">
                <div className="text-sm font-medium leading-tight">Arjun R.</div>
                <div className="text-[11px] text-muted-foreground">Kyoto · in 12 days</div>
              </div>
              <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                <AvatarFallback className="gradient-brand text-primary-foreground">AR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r bg-sidebar lg:block">
          <nav className="flex h-full flex-col gap-1 p-4">
            <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Navigate</div>
            {nav.map((item) => {
              const active = pathname === item.to || (item.to !== "/dashboard" && pathname.startsWith(item.to));
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-soft"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                  } ${item.danger ? "hover:text-destructive" : ""}`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                  <span>{item.label}</span>
                  {item.to === "/agents" && (
                    <Badge variant="secondary" className="ml-auto bg-emerald/15 text-emerald-foreground">4 live</Badge>
                  )}
                </Link>
              );
            })}
            <div className="mt-auto rounded-2xl gradient-brand p-4 text-primary-foreground shadow-glow">
              <div className="text-xs font-medium opacity-80">Travel Health</div>
              <div className="mt-1 font-display text-4xl">87</div>
              <div className="text-xs opacity-80">Trip is in great shape.</div>
            </div>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
