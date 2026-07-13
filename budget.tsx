import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { budgetBreakdown, dailySpend, trip } from "@/lib/mock-data";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { Sparkles, TrendingDown, Wallet } from "lucide-react";

export const Route = createFileRoute("/budget")({
  head: () => ({ meta: [{ title: "Budget · AtlasAI" }] }),
  component: Budget,
});

const COLORS = ["oklch(0.65 0.16 235)", "oklch(0.68 0.15 165)", "oklch(0.75 0.16 55)", "oklch(0.6 0.18 300)", "oklch(0.7 0.17 20)", "oklch(0.55 0.05 240)"];

function Budget() {
  const total = trip.budgetTotal;
  const spent = trip.budgetSpent;
  const remaining = total - spent;
  const pct = Math.round((spent / total) * 100);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        <div>
          <Badge variant="secondary" className="rounded-full">Budget · Kyoto trip</Badge>
          <h1 className="mt-3 font-display text-5xl">₹{remaining.toLocaleString()} <span className="text-2xl text-muted-foreground">remaining</span></h1>
          <p className="mt-2 text-muted-foreground">Spent ₹{spent.toLocaleString()} of ₹{total.toLocaleString()} · {pct}% used</p>
          <Progress value={pct} className="mt-3 max-w-xl" />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <Card className="shadow-soft lg:col-span-2">
            <CardHeader><CardTitle className="flex items-center gap-2"><Wallet className="h-4 w-4 text-primary" /> Category breakdown</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={budgetBreakdown} dataKey="spent" nameKey="category" innerRadius={55} outerRadius={95} paddingAngle={2}>
                        {budgetBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3">
                  {budgetBreakdown.map((b, i) => {
                    const p = Math.round((b.spent / b.budget) * 100);
                    return (
                      <div key={b.category}>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-sm" style={{ background: COLORS[i] }} />
                            <span className="font-medium">{b.category}</span>
                          </div>
                          <span className="text-muted-foreground">₹{b.spent.toLocaleString()} / ₹{b.budget.toLocaleString()}</span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-secondary">
                          <div className="h-full rounded-full" style={{ width: `${Math.min(p, 100)}%`, background: COLORS[i] }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Agent suggestions</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Suggestion tone="emerald" title="Switch to a 7-day JR Pass" body="Save ₹4,320 vs individual tickets across your Kyoto→Tokyo legs." />
              <Suggestion tone="sky" title="Move Day 4 dinner to Musashi Sushi" body="Same rating, ₹1,200 less than current pick." />
              <Suggestion tone="sunset" title="Shopping cushion low" body="You've earmarked ₹5k. Realistic average in Kyoto is ₹8k. Reallocate from Activities buffer?" />
            </CardContent>
          </Card>
        </div>

        <Card className="mt-5 shadow-soft">
          <CardHeader><CardTitle>Daily spend</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySpend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]} fill="oklch(0.65 0.16 235)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Suggestion({ tone, title, body }: { tone: "emerald" | "sky" | "sunset"; title: string; body: string }) {
  const map = {
    emerald: "border-emerald/30 bg-emerald/10",
    sky: "border-sky/30 bg-sky/10",
    sunset: "border-sunset/30 bg-sunset/10",
  };
  return (
    <div className={`rounded-xl border p-3 ${map[tone]}`}>
      <div className="flex items-center gap-1.5 font-medium"><TrendingDown className="h-3.5 w-3.5" /> {title}</div>
      <div className="mt-1 text-xs text-muted-foreground">{body}</div>
    </div>
  );
}
