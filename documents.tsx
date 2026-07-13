import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { documents } from "@/lib/mock-data";
import { FileText, CheckCircle2, Upload, Download } from "lucide-react";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Documents · AtlasAI" }] }),
  component: Docs,
});

function Docs() {
  return (
    <AppShell>
      <div className="mx-auto max-w-5xl p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="rounded-full">Secure vault</Badge>
            <h1 className="mt-3 font-display text-5xl">Documents</h1>
            <p className="mt-2 text-muted-foreground">Everything the Safety Agent needs to keep you moving.</p>
          </div>
          <Button className="rounded-full gradient-brand text-primary-foreground shadow-glow"><Upload className="mr-1.5 h-4 w-4" /> Upload</Button>
        </div>

        <Card className="mt-8 shadow-soft">
          <CardHeader><CardTitle>All documents</CardTitle></CardHeader>
          <CardContent className="divide-y">
            {documents.map((d) => (
              <div key={d.name} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><FileText className="h-5 w-5" /></div>
                <div className="flex-1">
                  <div className="font-medium">{d.name}</div>
                  <div className="text-xs text-muted-foreground">Expires {d.expires} · {d.type}</div>
                </div>
                <Badge variant="secondary" className="rounded-full bg-emerald/15 text-emerald-foreground"><CheckCircle2 className="mr-1 h-3 w-3" /> {d.status}</Badge>
                <Button variant="ghost" size="sm" className="rounded-full"><Download className="h-4 w-4" /></Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
