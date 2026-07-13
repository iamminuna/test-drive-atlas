import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { agents } from "@/lib/mock-data";
import {
  Brain, Plane, Hotel, Utensils, Camera, CloudSun, Train, Wallet,
  Shield, Luggage, ArrowRight, Play, Pause, RotateCw,
} from "lucide-react";

export const Route = createFileRoute("/agents")({
  head: () => ({ meta: [{ title: "Agent Swarm · AtlasAI" }] }),
  component: AgentsPage,
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: Brain, plane: Plane, hotel: Hotel, utensils: Utensils, camera: Camera,
  "cloud-sun": CloudSun, train: Train, wallet: Wallet, shield: Shield, luggage: Luggage,
};

const statusMap = {
  running: { label: "Working…", dot: "bg-emerald animate-pulse", ring: "ring-emerald/40" },
  completed: { label: "Completed", dot: "bg-sky", ring: "ring-sky/30" },
  waiting: { label: "Waiting", dot: "bg-muted-foreground/40", ring: "ring-muted-foreground/20" },
} as const;

function AgentsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="rounded-full">OpenSwarm · Live</Badge>
            <h1 className="mt-3 font-display text-5xl">Agent Swarm</h1>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Ten specialists collaborating on your Kyoto trip, coordinated by a Chief of Staff.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full"><Pause className="mr-1.5 h-3.5 w-3.5" /> Pause swarm</Button>
            <Button className="rounded-full gradient-brand text-primary-foreground shadow-glow"><RotateCw className="mr-1.5 h-3.5 w-3.5" /> Rerun cycle</Button>
          </div>
        </div>

        {/* Orchestra graph */}
        <Card className="mt-8 overflow-hidden border-0 shadow-glow">
          <div className="relative gradient-hero p-8">
            <div className="absolute inset-0 map-grid opacity-40" />
            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Live orchestration</div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" /> streaming
                </div>
              </div>
              <SwarmGraph />
            </div>
          </div>
        </Card>

        {/* Agent grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => {
            const Icon = iconMap[a.icon] ?? Brain;
            const s = statusMap[a.status as keyof typeof statusMap];
            return (
              <Card key={a.id} className={`group relative overflow-hidden shadow-soft transition hover:-translate-y-1 hover:shadow-glow ring-1 ${s.ring}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-primary-foreground shadow-glow">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge className="rounded-full border-0 bg-secondary text-secondary-foreground">
                      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${s.dot}`} /> {s.label}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-lg">{a.name}</CardTitle>
                  <div className="text-xs text-muted-foreground">{a.role}</div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-xl bg-secondary/50 p-3 text-xs text-muted-foreground">
                    <div className="mb-1 font-medium uppercase tracking-widest text-[10px]">Last action</div>
                    {a.lastAction}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 rounded-full"><Play className="mr-1.5 h-3 w-3" /> Task</Button>
                    <Button size="sm" variant="ghost" className="rounded-full">Logs <ArrowRight className="ml-1 h-3 w-3" /></Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

function SwarmGraph() {
  // Positions on a 800x360 canvas
  const chief = { x: 400, y: 60 };
  const nodes = [
    { x: 90,  y: 200, label: "Flight",   status: "completed" },
    { x: 210, y: 280, label: "Hotel",    status: "completed" },
    { x: 330, y: 230, label: "Food",     status: "running" },
    { x: 470, y: 230, label: "Activity", status: "running" },
    { x: 590, y: 280, label: "Weather",  status: "completed" },
    { x: 710, y: 200, label: "Transport", status: "waiting" },
    { x: 160, y: 130, label: "Budget",   status: "running" },
    { x: 640, y: 130, label: "Safety",   status: "completed" },
    { x: 400, y: 320, label: "Packing",  status: "waiting" },
  ];
  const color = (s: string) =>
    s === "running" ? "oklch(0.68 0.15 165)" : s === "completed" ? "oklch(0.65 0.16 235)" : "oklch(0.75 0.02 240)";

  return (
    <div className="relative">
      <svg viewBox="0 0 800 360" className="w-full">
        {nodes.map((n, i) => (
          <line
            key={i}
            x1={chief.x} y1={chief.y} x2={n.x} y2={n.y}
            stroke={color(n.status)}
            strokeOpacity="0.4"
            strokeWidth="1.5"
            className={n.status === "running" ? "animate-dash" : ""}
          />
        ))}
        {/* Chief */}
        <g>
          <circle cx={chief.x} cy={chief.y} r="34" fill="url(#brandGrad)" />
          <text x={chief.x} y={chief.y - 44} textAnchor="middle" className="fill-foreground text-[11px] font-semibold">Chief of Staff</text>
          <text x={chief.x} y={chief.y + 5} textAnchor="middle" className="fill-white text-[11px] font-semibold">Atlas</text>
        </g>
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="22" fill="white" stroke={color(n.status)} strokeWidth="2" />
            {n.status === "running" && (
              <circle cx={n.x} cy={n.y} r="22" fill="none" stroke={color(n.status)} strokeOpacity="0.5" strokeWidth="2" className="animate-pulse-ring" />
            )}
            <text x={n.x} y={n.y + 40} textAnchor="middle" className="fill-foreground text-[10px] font-medium">{n.label}</text>
          </g>
        ))}
        <defs>
          <linearGradient id="brandGrad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.62 0.16 235)" />
            <stop offset="1" stopColor="oklch(0.68 0.15 165)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
