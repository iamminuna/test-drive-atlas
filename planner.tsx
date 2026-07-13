import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, MapPin, Calendar, Users, Wallet, Compass } from "lucide-react";

export const Route = createFileRoute("/planner")({
  head: () => ({ meta: [{ title: "Trip Planner · AtlasAI" }] }),
  component: Planner,
});

const styles = ["Luxury", "Budget", "Adventure", "Family", "Solo"];
const interests = ["Photography", "Street food", "Anime", "Museums", "Hiking", "Nightlife", "Nature", "Architecture"];
const diets = ["No preference", "Vegetarian", "Vegan", "Halal", "Gluten-free"];

function Planner() {
  const [style, setStyle] = useState("Solo");
  const [picked, setPicked] = useState<string[]>(["Photography", "Street food", "Anime"]);
  const [diet, setDiet] = useState("Vegetarian");
  const [generated, setGenerated] = useState(false);

  function toggle(x: string) {
    setPicked((p) => p.includes(x) ? p.filter(i => i !== x) : [...p, x]);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl p-6 lg:p-8">
        <Badge variant="secondary" className="rounded-full"><Compass className="mr-1.5 h-3 w-3" /> Trip planner</Badge>
        <h1 className="mt-3 font-display text-5xl">Design your next trip.</h1>
        <p className="mt-2 text-muted-foreground">The Chief of Staff will dispatch every agent as soon as you hit generate.</p>

        <Card className="mt-8 shadow-soft">
          <CardContent className="p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Destination" icon={<MapPin className="h-4 w-4" />}><Input defaultValue="Kyoto, Japan" className="pl-10" /></Field>
              <Field label="Travelers" icon={<Users className="h-4 w-4" />}><Input type="number" defaultValue={1} className="pl-10" /></Field>
              <Field label="Start date" icon={<Calendar className="h-4 w-4" />}><Input type="date" defaultValue="2026-08-14" className="pl-10" /></Field>
              <Field label="End date" icon={<Calendar className="h-4 w-4" />}><Input type="date" defaultValue="2026-08-21" className="pl-10" /></Field>
              <Field label="Budget" icon={<Wallet className="h-4 w-4" />}><Input defaultValue="₹80,000" className="pl-10" /></Field>
              <Field label="Dietary preferences">
                <select value={diet} onChange={(e) => setDiet(e.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                  {diets.map(d => <option key={d}>{d}</option>)}
                </select>
              </Field>
            </div>

            <div className="mt-6">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Travel style</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {styles.map((s) => (
                  <button key={s} onClick={() => setStyle(s)} className={`rounded-full border px-4 py-2 text-sm transition ${
                    style === s ? "gradient-brand border-transparent text-primary-foreground shadow-glow" : "hover:bg-secondary"
                  }`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Interests</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <button key={i} onClick={() => toggle(i)} className={`rounded-full border px-4 py-2 text-sm transition ${
                    picked.includes(i) ? "border-primary/40 bg-primary/10 text-primary" : "hover:bg-secondary"
                  }`}>{i}</button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-secondary/40 p-4">
              <div className="text-sm text-muted-foreground">
                <Sparkles className="mr-1 inline h-4 w-4 text-primary" /> 10 agents will start working the moment you generate.
              </div>
              <Button onClick={() => setGenerated(true)} size="lg" className="rounded-full gradient-brand text-primary-foreground shadow-glow">
                Generate trip plan
              </Button>
            </div>
          </CardContent>
        </Card>

        {generated && (
          <Card className="mt-6 shadow-glow animate-fade-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Draft plan ready</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Row label="Estimated cost" value="₹74,800 of ₹80,000" tone="emerald" />
              <Row label="Flights" value="IndiGo 6E-1043 · CJB → KIX · ₹22,400" />
              <Row label="Hotels" value="Nol Kyoto Sanjo (4n) + Nine Hours Shinjuku (3n)" />
              <Row label="Restaurants" value="14 picks · veg-friendly · street + fine" />
              <Row label="Activities" value="Fushimi Inari, Bamboo Grove, Toei Studio Park + 9 more" />
              <Row label="Transport" value="ICOCA card + JR 7-day pass" />
              <Row label="Packing" value="Auto-generated · 32 items" />
              <div className="pt-2 flex gap-2">
                <Link to="/itinerary"><Button className="rounded-full gradient-brand text-primary-foreground">Open itinerary</Button></Link>
                <Link to="/chat"><Button variant="outline" className="rounded-full">Refine with Atlas</Button></Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">{label}</Label>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
        {children}
      </div>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: "emerald" }) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-card/60 p-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-medium ${tone === "emerald" ? "text-emerald-foreground" : ""}`}>{value}</span>
    </div>
  );
}
