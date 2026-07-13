import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { itinerary } from "@/lib/mock-data";
import { MapPin, Sparkles, RefreshCw, Cloud, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/itinerary")({
  head: () => ({ meta: [{ title: "Itinerary · AtlasAI" }] }),
  component: Itinerary,
});

const typeColor: Record<string, string> = {
  transport: "bg-sky/15 text-sky-foreground",
  hotel: "bg-emerald/15 text-emerald-foreground",
  food: "bg-sunset/15 text-sunset",
  activity: "bg-primary/10 text-primary",
};

function Itinerary() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="rounded-full">Live · auto-adapting</Badge>
            <h1 className="mt-3 font-display text-5xl">Kyoto Timeline</h1>
            <p className="mt-2 text-muted-foreground">Aug 14 – 21 · 7 days · one traveler · ₹80,000</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><Sparkles className="h-3 w-3 text-primary" /> Latest update</div>
            <div className="mt-1 text-sm">Weather Agent moved 2 activities. Budget unchanged.</div>
          </div>
        </div>

        <div className="relative mt-10 pl-8">
          <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-emerald/40 to-sunset/40" />
          {itinerary.map((d) => (
            <div key={d.day} className="relative mb-10">
              <div className="absolute -left-[22px] top-1 h-4 w-4 rounded-full gradient-brand ring-4 ring-background shadow-glow" />
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Day {d.day} · {d.date}</div>
                  <h2 className="font-display text-3xl">{d.title}</h2>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Cloud className="h-4 w-4" /> {d.weather}
                </div>
              </div>

              {d.updated && (
                <div className="mb-3 flex items-center gap-2 rounded-xl border border-sunset/30 bg-sunset/10 p-3 text-sm">
                  <RefreshCw className="h-4 w-4 text-sunset" />
                  <div>
                    <span className="font-medium">Rain expected.</span> AtlasAI replaced outdoor stops with covered picks. Budget unchanged.
                  </div>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-2">
                {d.items.map((it) => (
                  <Card key={it.time + it.label} className={`shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow ${it.changed ? "ring-1 ring-sunset/40" : ""}`}>
                    <CardContent className="flex items-start gap-3 p-4">
                      <div className="w-14 shrink-0 text-sm font-mono text-muted-foreground">{it.time}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{it.label}</div>
                        <div className="mt-1 flex items-center gap-2">
                          <Badge variant="secondary" className={`rounded-full text-[10px] ${typeColor[it.type]}`}>{it.type}</Badge>
                          {it.changed && <Badge className="rounded-full border-0 bg-sunset/20 text-sunset text-[10px]">rebooked</Badge>}
                        </div>
                      </div>
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              <button className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                View map for day {d.day} <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
