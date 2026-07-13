import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { emergency } from "@/lib/mock-data";
import { LifeBuoy, Phone, Hospital, MapPin, Languages, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/emergency")({
  head: () => ({ meta: [{ title: "Emergency · AtlasAI" }] }),
  component: Emergency,
});

function Emergency() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="rounded-full bg-destructive/10 text-destructive"><ShieldAlert className="mr-1.5 h-3 w-3" /> Safety Center</Badge>
            <h1 className="mt-3 font-display text-5xl">Emergency</h1>
            <p className="mt-2 text-muted-foreground flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {emergency.location} · location shared with Safety Agent</p>
          </div>
          <Button size="lg" className="rounded-full bg-destructive text-destructive-foreground shadow-glow hover:bg-destructive/90"><LifeBuoy className="mr-2 h-5 w-5" /> Request help now</Button>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="flex items-center gap-2"><Phone className="h-4 w-4 text-destructive" /> Emergency contacts</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {emergency.contacts.map((c) => (
                <a key={c.number} href={`tel:${c.number}`} className="flex items-center gap-3 rounded-xl border p-3 transition hover:border-primary/40 hover:bg-primary/5">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-destructive/10 text-destructive"><Phone className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.number}</div>
                  </div>
                  <Badge variant="secondary" className="rounded-full">Call</Badge>
                </a>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader><CardTitle className="flex items-center gap-2"><Hospital className="h-4 w-4 text-primary" /> Nearby hospitals</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {emergency.hospitals.map((h) => (
                <div key={h.name} className="flex items-center gap-3 rounded-xl border p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald-foreground"><Hospital className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{h.name}</div>
                    <div className="text-xs text-muted-foreground">{h.km} km · open 24h</div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full">Route</Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-soft lg:col-span-2">
            <CardHeader><CardTitle className="flex items-center gap-2"><Languages className="h-4 w-4 text-primary" /> Emergency phrases · Japanese</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {emergency.phrases.map((p) => (
                <div key={p.en} className="rounded-xl border bg-secondary/40 p-4">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">English</div>
                  <div className="mt-1 font-medium">{p.en}</div>
                  <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Japanese</div>
                  <div className="mt-1 font-display text-lg">{p.ja}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
