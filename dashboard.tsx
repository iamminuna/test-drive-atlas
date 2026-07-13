import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Plane, CloudSun, Wallet, Activity, Bot, ArrowRight, Sparkles, MapPin,
  Calendar, ThermometerSun, MessageSquare, Compass, TrendingUp, ShieldCheck,
} from "lucide-react";
import { trip, agents, notifications, itinerary, automationLog } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · AtlasAI" }] }),
  component: Dashboard,
});

function Dashboard() {
  const budgetPct = Math.round((trip.budgetSpent / trip.budgetTotal) * 100);
  const running = agents.filter(a => a.status === "running").length;
  const done = agents.filter(a => a.status === "completed").length;

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        {/* Hero row */}
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="relative overflow-hidden border-0 shadow-glow lg:col-span-2">
            <div className="absolute inset-0 gradient-brand" />
            <div className="absolute inset-0 map-grid opacity-20" />
            <CardContent className="relative p-8 text-primary-foreground">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80">
                <MapPin className="h-3.5 w-3.5" /> Upcoming Trip
              </div>
              <div className="mt-3 flex flex-wrap items-end gap-6">
                <div>
                  <div className="font-display text-5xl">{trip.destination}</div>
                  <div className="mt-1 text-sm opacity-80">{trip.origin} → Aug 14 – 21 · {trip.days} days</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs uppercase opacity-80">Countdown</div>
                  <div className="font-display text-5xl">{trip.countdownDays}<span className="text-lg opacity-80"> days</span></div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link to="/itinerary"><Button size="sm" className="rounded-full bg-white/95 text-primary hover:bg-white">View itinerary <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Button></Link>
                <Link to="/chat"><Button size="sm" variant="outline" className="rounded-full border-white/40 bg-transparent text-primary-foreground hover:bg-white/10"><MessageSquare className="mr-1.5 h-3.5 w-3.5" /> Chat with Atlas</Button></Link>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" /> Travel Health Score
              </div>
              <div className="mt-4 flex items-end gap-4">
                <div className="font-display text-7xl text-gradient">{trip.healthScore}</div>
                <div className="pb-3 text-sm text-emerald-foreground"><TrendingUp className="mr-1 inline h-4 w-4 text-emerald" /> +5 this week</div>
              </div>
              <Progress value={trip.healthScore} className="mt-3" />
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground">
                <div><div className="font-semibold text-foreground">92</div>Budget</div>
                <div><div className="font-semibold text-foreground">78</div>Weather</div>
                <div><div className="font-semibold text-foreground">95</div>Safety</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Metric row */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={<CloudSun className="h-5 w-5" />} label="Kyoto weather" value={`${trip.weather.temp}°`} sub={trip.weather.condition} tone="sky" />
          <Stat icon={<Wallet className="h-5 w-5" />} label="Budget remaining" value={`${trip.currency}${(trip.budgetTotal - trip.budgetSpent).toLocaleString()}`} sub={`${budgetPct}% used`} tone="emerald" />
          <Stat icon={<Bot className="h-5 w-5" />} label="Agents live" value={`${running}`} sub={`${done} completed · 1 waiting`} tone="primary" />
          <Stat icon={<Activity className="h-5 w-5" />} label="Today's activities" value="4" sub="Next: Nishiki at 15:00" tone="sunset" />
        </div>

        {/* Body columns */}
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Today */}
          <Card className="shadow-soft lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> Today's schedule</CardTitle>
              <Badge variant="secondary" className="rounded-full">Day 1 · {itinerary[0].date}</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {itinerary[0].items.map((it) => (
                <div key={it.time + it.label} className="flex items-center gap-4 rounded-xl border bg-card/60 p-3">
                  <div className="w-14 text-sm font-mono text-muted-foreground">{it.time}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{it.label}</div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">{it.type}</div>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-emerald" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI updates + Quick actions */}
          <div className="space-y-5">
            <Card className="shadow-soft">
              <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Recent AI updates</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {notifications.slice(0, 4).map((n, i) => (
                  <div key={i} className="flex gap-3 text-sm">
                    <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.tone === "warn" ? "bg-sunset" : n.tone === "success" ? "bg-emerald" : "bg-primary"}`} />
                    <div className="flex-1">
                      <div>{n.text}</div>
                      <div className="text-xs text-muted-foreground">{n.time}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader><CardTitle>Quick actions</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-2">
                <QA to="/chat" icon={<MessageSquare className="h-4 w-4" />} label="Ask Atlas" />
                <QA to="/planner" icon={<Compass className="h-4 w-4" />} label="New trip" />
                <QA to="/budget" icon={<Wallet className="h-4 w-4" />} label="Log expense" />
                <QA to="/packing" icon={<ThermometerSun className="h-4 w-4" />} label="Packing" />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Automation chain */}
        <Card className="mt-5 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot className="h-4 w-4 text-primary" /> Agents took initiative</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {automationLog.map((a, i) => (
              <div key={i} className="rounded-2xl border bg-secondary/30 p-4">
                <div className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">{a.at}</div>
                <div className="flex flex-wrap items-center gap-2">
                  {a.chain.map((step, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <div className="rounded-full border bg-card px-3 py-1.5 text-xs">{step}</div>
                      {si < a.chain.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Stat({ icon, label, value, sub, tone }: { icon: React.ReactNode; label: string; value: string; sub: string; tone: "sky" | "emerald" | "primary" | "sunset" }) {
  const toneMap = {
    sky: "bg-sky/15 text-sky-foreground",
    emerald: "bg-emerald/15 text-emerald-foreground",
    primary: "bg-primary/10 text-primary",
    sunset: "bg-sunset/15 text-sunset",
  };
  return (
    <Card className="shadow-soft">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className={`grid h-10 w-10 place-items-center rounded-xl ${toneMap[tone]}`}>{icon}</div>
          <Plane className="h-3 w-3 text-muted-foreground/40" />
        </div>
        <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="mt-1 font-display text-3xl">{value}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </CardContent>
    </Card>
  );
}

function QA({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link to={to as never} className="group flex items-center gap-2 rounded-xl border bg-card p-3 text-sm transition hover:border-primary/40 hover:bg-primary/5">
      <div className="text-primary">{icon}</div>
      <span className="flex-1">{label}</span>
      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition group-hover:translate-x-0.5" />
    </Link>
  );
}
