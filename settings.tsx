import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Settings as SettingsIcon, Bell, CreditCard, Bot, Globe, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · AtlasAI" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl p-6 lg:p-8">
        <Badge variant="secondary" className="rounded-full"><SettingsIcon className="mr-1.5 h-3 w-3" /> Preferences</Badge>
        <h1 className="mt-3 font-display text-5xl">Settings</h1>

        <Card className="mt-8 shadow-soft">
          <CardContent className="flex items-center gap-4 p-6">
            <Avatar className="h-16 w-16 ring-4 ring-primary/20"><AvatarFallback className="gradient-brand text-primary-foreground text-xl">AR</AvatarFallback></Avatar>
            <div className="flex-1">
              <div className="font-display text-2xl">Arjun Ramesh</div>
              <div className="text-sm text-muted-foreground">arjun@atlas.ai · Chennai, India</div>
            </div>
            <Button variant="outline" className="rounded-full">Edit profile</Button>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-5">
          <Section title="Agent behavior" icon={<Bot className="h-4 w-4 text-primary" />}>
            <Toggle label="Let agents act without confirmation" desc="Small changes (< ₹500 impact) apply automatically." defaultOn />
            <Toggle label="Voice output" desc="Read updates aloud." defaultOn />
            <Toggle label="Proactive re-planning" desc="Adapt itinerary on weather / closures / delays." defaultOn />
          </Section>

          <Section title="Notifications" icon={<Bell className="h-4 w-4 text-primary" />}>
            <Toggle label="Push notifications" defaultOn />
            <Toggle label="Email summaries" />
            <Toggle label="Emergency alerts" defaultOn />
          </Section>

          <Section title="Regions & currency" icon={<Globe className="h-4 w-4 text-primary" />}>
            <Row label="Default currency" value="INR (₹)" />
            <Row label="Language" value="English" />
            <Row label="Units" value="Metric" />
          </Section>

          <Section title="Billing" icon={<CreditCard className="h-4 w-4 text-primary" />}>
            <Row label="Plan" value="AtlasAI Pro · ₹499 / mo" />
            <Row label="Next billing" value="Sep 12, 2026" />
          </Section>

          <Section title="Security" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
            <Toggle label="Two-factor authentication" defaultOn />
            <Toggle label="Trusted devices only" />
          </Section>
        </div>
      </div>
    </AppShell>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="shadow-soft">
      <CardHeader><CardTitle className="flex items-center gap-2 text-base">{icon} {title}</CardTitle></CardHeader>
      <CardContent className="divide-y">{children}</CardContent>
    </Card>
  );
}

function Toggle({ label, desc, defaultOn }: { label: string; desc?: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
      <div className="flex-1">
        <div className="font-medium">{label}</div>
        {desc && <div className="text-xs text-muted-foreground">{desc}</div>}
      </div>
      <Switch defaultChecked={defaultOn} />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
