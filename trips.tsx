import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, Wallet, ArrowRight, Plane } from "lucide-react";

export const Route = createFileRoute("/trips")({
  head: () => ({ meta: [{ title: "Trips · AtlasAI" }] }),
  component: Trips,
});

const trips = [
  { name: "Kyoto + Tokyo", dates: "Aug 14 – 21, 2026", budget: "₹80,000", travelers: 1, status: "In progress", tone: "emerald", emoji: "🗾" },
  { name: "Lisbon & the Algarve", dates: "Oct 3 – 12, 2026", budget: "€2,400", travelers: 2, status: "Planning", tone: "sky", emoji: "🇵🇹" },
  { name: "Bali retreat", dates: "Feb 4 – 12, 2027", budget: "$1,800", travelers: 1, status: "Idea", tone: "sunset", emoji: "🏝" },
  { name: "Norway fjords", dates: "Completed · Jun 2025", budget: "€3,200", travelers: 2, status: "Completed", tone: "primary", emoji: "🏔" },
];

function Trips() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="rounded-full">Your trips</Badge>
            <h1 className="mt-3 font-display text-5xl">Journeys, past and next.</h1>
          </div>
          <Link to="/planner"><Button className="rounded-full gradient-brand text-primary-foreground shadow-glow">Plan new trip <ArrowRight className="ml-1.5 h-4 w-4" /></Button></Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {trips.map((t) => (
            <Card key={t.name} className="group overflow-hidden shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <div className="relative h-32 gradient-hero">
                <div className="absolute inset-0 map-grid opacity-60" />
                <div className="absolute right-4 top-4 text-5xl">{t.emoji}</div>
                <Badge className="absolute left-4 top-4 rounded-full border-0 bg-white/80 text-foreground backdrop-blur">{t.status}</Badge>
              </div>
              <CardContent className="p-5">
                <div className="font-display text-2xl">{t.name}</div>
                <div className="mt-3 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {t.dates}</div>
                  <div className="flex items-center gap-1.5"><Wallet className="h-3.5 w-3.5" /> {t.budget}</div>
                  <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {t.travelers}</div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link to="/itinerary" className="flex-1"><Button variant="outline" className="w-full rounded-full">Open <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Button></Link>
                  <Button variant="ghost" className="rounded-full"><MapPin className="mr-1.5 h-3.5 w-3.5" /> Map</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-dashed p-10 text-center">
          <Plane className="mx-auto h-8 w-8 text-muted-foreground" />
          <div className="mt-3 font-display text-2xl">Dreaming of somewhere?</div>
          <p className="mt-1 text-sm text-muted-foreground">Let the Chief of Staff assemble a plan in under a minute.</p>
          <Link to="/planner"><Button className="mt-4 rounded-full gradient-brand text-primary-foreground shadow-glow">Start planning</Button></Link>
        </div>
      </div>
    </AppShell>
  );
}
